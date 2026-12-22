import { after } from "node:test";
import { test } from "node:test";
import assert from "node:assert/strict";
import { createPrismaClient } from "../src/client.js";
import { withClerkIdentityContext, withOrganizationBootstrapContext, withTenantContext } from "../src/tenant-transaction.js";
import { newId } from "../src/ids.js";

const enabled = process.env.RLS_TESTS_ENABLED === "true";
const appUrl = process.env.DATABASE_URL;
const migrationUrl = process.env.MIGRATION_DATABASE_URL;
const workerUrl = process.env.WORKER_DATABASE_URL;

if (enabled && (!appUrl || !migrationUrl || !workerUrl)) {
  throw new Error("RLS_TESTS_ENABLED=true requires DATABASE_URL, MIGRATION_DATABASE_URL and WORKER_DATABASE_URL.");
}

const app = enabled ? createPrismaClient({ connectionString: appUrl, maxConnections: 1 }) : undefined;
const worker = enabled ? createPrismaClient({ connectionString: workerUrl, maxConnections: 1 }) : undefined;
const migrator = enabled ? createPrismaClient({ connectionString: migrationUrl, maxConnections: 1 }) : undefined;

after(async () => {
  await app?.$disconnect();
  await worker?.$disconnect();
  await migrator?.$disconnect();
});

test("PostgreSQL RLS isolates organisations and clears transaction-local context", { skip: !enabled }, async () => {
  if (!app || !worker || !migrator) return;

  const userAId = newId();
  const userBId = newId();
  const userCId = newId();
  const organizationAId = newId();
  const organizationBId = newId();
  const organizationCId = newId();
  const workspaceAId = newId();
  const workspaceBId = newId();
  const brandAId = newId();
  const brandBId = newId();
  const membershipAId = newId();
  const membershipBId = newId();
  const membershipCId = newId();
  const workspaceCId = newId();
  const brandA2Id = newId();
  const domainAId = newId();
  const slugSuffix = newId().slice(0, 8);
  const clerkSubjectA = `user_test_a_${slugSuffix}`;
  const clerkSubjectB = `user_test_b_${slugSuffix}`;
  const clerkSubjectC = `user_test_c_${slugSuffix}`;

  try {
    await migrator.user.createMany({
      data: [
        { id: userAId, clerkUserId: clerkSubjectA, email: `a-${slugSuffix}@example.test`, status: "active" },
        { id: userBId, clerkUserId: clerkSubjectB, email: `b-${slugSuffix}@example.test`, status: "active" },
      ],
    });

    // First-time internal user provisioning is allowed only when the verified Clerk
    // subject and proposed internal UUID are not already linked to different records.
    const provisionedUser = await withClerkIdentityContext(
      app,
      clerkSubjectC,
      (tx) => tx.user.create({ data: { id: userCId, clerkUserId: clerkSubjectC, status: "active" } }),
      userCId,
    );
    assert.equal(provisionedUser.id, userCId);
    await assert.rejects(
      withClerkIdentityContext(app, clerkSubjectA, async (tx) => tx.user.findUnique({ where: { id: userBId } }), userBId),
      /different Clerk identity/,
    );

    await migrator.organization.createMany({
      data: [
        { id: organizationAId, name: `Tenant A ${slugSuffix}`, slug: `tenant-a-${slugSuffix}`, createdByUserId: userAId },
        { id: organizationBId, name: `Tenant B ${slugSuffix}`, slug: `tenant-b-${slugSuffix}`, createdByUserId: userBId },
      ],
    });

    await migrator.organizationMembership.createMany({
      data: [
        { id: membershipAId, organizationId: organizationAId, userId: userAId, status: "active", joinedAt: new Date() },
        { id: membershipBId, organizationId: organizationBId, userId: userBId, status: "active", joinedAt: new Date() },
      ],
    });

    // First-organisation onboarding is a narrow bootstrap transaction. It creates
    // the tenant root, initial active membership and default workspace atomically.
    const bootstrapped = await withOrganizationBootstrapContext(
      app,
      { organizationId: organizationCId, userId: userAId },
      async (tx) => {
        const organization = await tx.organization.create({
          data: {
            id: organizationCId,
            name: `Bootstrap Tenant ${slugSuffix}`,
            slug: `bootstrap-${slugSuffix}`,
            createdByUserId: userAId,
          },
        });
        const membership = await tx.organizationMembership.create({
          data: {
            id: membershipCId,
            organizationId: organizationCId,
            userId: userAId,
            status: "active",
            joinedAt: new Date(),
          },
        });
        const workspace = await tx.workspace.create({
          data: {
            id: workspaceCId,
            organizationId: organizationCId,
            name: "Default",
            slug: "default",
            isDefault: true,
          },
        });
        const ownerRole = await tx.role.findUnique({ where: { key: "owner" }, select: { id: true } });
        if (!ownerRole) throw new Error("Run the idempotent catalogue seed before the RLS integration test.");
        const ownerGrant = await tx.membershipRole.create({
          data: {
            organizationId: organizationCId,
            membershipId: membership.id,
            roleId: ownerRole.id,
            grantedByUserId: userAId,
          },
        });
        return { organization, membership, workspace, ownerGrant };
      },
    );
    assert.equal(bootstrapped.organization.id, organizationCId);
    assert.equal(bootstrapped.membership.userId, userAId);
    assert.equal(bootstrapped.workspace.organizationId, organizationCId);
    assert.equal(bootstrapped.ownerGrant.membershipId, membershipCId);

    const bootstrapTenantAccess = await withTenantContext(
      app,
      { organizationId: organizationCId, userId: userAId },
      (tx) => tx.workspace.findMany(),
    );
    assert.deepEqual(bootstrapTenantAccess.map((workspace) => workspace.id), [workspaceCId]);

    await migrator.workspace.createMany({
      data: [
        { id: workspaceAId, organizationId: organizationAId, name: "Default", slug: "default", isDefault: true },
        { id: workspaceBId, organizationId: organizationBId, name: "Default", slug: "default", isDefault: true },
      ],
    });

    await migrator.brand.createMany({
      data: [
        { id: brandAId, organizationId: organizationAId, workspaceId: workspaceAId, name: "Brand A", slug: "brand-a", createdByUserId: userAId, status: "active" },
        { id: brandBId, organizationId: organizationBId, workspaceId: workspaceBId, name: "Brand B", slug: "brand-b", createdByUserId: userBId, status: "active" },
      ],
    });

    // Clerk identity context resolves only the internal user mapped to the verified subject.
    const identityRows = await withClerkIdentityContext(app, clerkSubjectA, async (tx) =>
      tx.user.findMany({ orderBy: { id: "asc" } }),
    );
    assert.deepEqual(identityRows.map((user) => user.id), [userAId]);

    // Tenant A sees its own brand but cannot see Tenant B even when querying by B's known UUID.
    const tenantAResults = await withTenantContext(app, { organizationId: organizationAId, userId: userAId }, async (tx) => {
      const allVisible = await tx.brand.findMany({ orderBy: { name: "asc" } });
      const otherTenant = await tx.brand.findUnique({ where: { id: brandBId } });
      return { allVisible, otherTenant };
    });
    assert.deepEqual(tenantAResults.allVisible.map((brand) => brand.id), [brandAId]);
    assert.equal(tenantAResults.otherTenant, null);

    // The standard tenant wrapper itself rejects a user who is not an active member,
    // even if the caller supplies a valid organisation UUID.
    await assert.rejects(
      withTenantContext(app, { organizationId: organizationAId, userId: userBId }, async (tx) =>
        tx.brand.findMany(),
      ),
      /active membership/,
    );

    // A missing tenant context must not expose tenant rows, including after a previous transaction.
    const withoutContext = await app.brand.findMany({ where: { id: { in: [brandAId, brandBId] } } });
    assert.equal(withoutContext.length, 0);

    // Sequential tenant switches use one pooled connection; transaction-local GUCs must not leak.
    const tenantBResults = await withTenantContext(app, { organizationId: organizationBId, userId: userBId }, async (tx) =>
      tx.brand.findMany({ where: { id: { in: [brandAId, brandBId] } } }),
    );
    assert.deepEqual(tenantBResults.map((brand) => brand.id), [brandBId]);

    // The independent worker role is also RLS-scoped and must validate an active
    // tenant member before it accesses that tenant's resources.
    const workerResults = await withTenantContext(
      worker,
      { organizationId: organizationAId, userId: userAId },
      (tx) => tx.brand.findMany({ orderBy: { name: "asc" } }),
    );
    assert.deepEqual(workerResults.map((brand) => brand.id), [brandAId]);

    // A single normalized domain cannot be assigned to two brands in one organization.
    await migrator.brand.create({
      data: {
        id: brandA2Id,
        organizationId: organizationAId,
        workspaceId: workspaceAId,
        name: "Brand A2",
        slug: `brand-a2-${slugSuffix}`,
        createdByUserId: userAId,
        status: "active",
      },
    });
    await migrator.brandDomain.create({
      data: {
        id: domainAId,
        organizationId: organizationAId,
        brandId: brandAId,
        domain: `example-${slugSuffix}.test`,
        isPrimary: true,
        verificationStatus: "verified",
        status: "active",
      },
    });
    await assert.rejects(
      migrator.brandDomain.create({
        data: {
          id: newId(),
          organizationId: organizationAId,
          brandId: brandA2Id,
          domain: `example-${slugSuffix}.test`,
          status: "active",
        },
      }),
    );

    // RLS rejects an insert attempting to write a different organization ID.
    await assert.rejects(
      withTenantContext(app, { organizationId: organizationAId, userId: userAId }, async (tx) =>
        tx.brand.create({
          data: {
            id: newId(),
            organizationId: organizationBId,
            workspaceId: workspaceBId,
            name: "Forged cross-tenant brand",
            slug: `forged-${slugSuffix}`,
            createdByUserId: userAId,
          },
        }),
      ),
    );

    // An actor must be a member of the same tenant, even if the row tenant key is valid.
    await assert.rejects(
      withTenantContext(app, { organizationId: organizationAId, userId: userAId }, async (tx) =>
        tx.brand.create({
          data: {
            id: newId(),
            organizationId: organizationAId,
            workspaceId: workspaceAId,
            name: "Cross-tenant actor attribution",
            slug: `bad-actor-${slugSuffix}`,
            createdByUserId: userBId,
            status: "active",
          },
        }),
      ),
    );

    // App runtime credentials must not own tenant tables or have elevated PostgreSQL role attributes.
    const roleState = await withTenantContext(app, { organizationId: organizationAId, userId: userAId }, async (tx) =>
      tx.$queryRaw<Array<{ role_name: string; rolsuper: boolean; rolbypassrls: boolean; owns_brand_table: boolean }>>`
        SELECT current_user AS role_name,
               r.rolsuper,
               r.rolbypassrls,
               EXISTS (
                 SELECT 1 FROM pg_tables t
                 WHERE t.schemaname = 'public' AND t.tablename = 'brands' AND t.tableowner = current_user
               ) AS owns_brand_table
        FROM pg_roles r
        WHERE r.rolname = current_user
      `,
    );
    assert.equal(roleState[0]?.role_name, "brp_app");
    assert.equal(roleState[0]?.rolsuper, false);
    assert.equal(roleState[0]?.rolbypassrls, false);
    assert.equal(roleState[0]?.owns_brand_table, false);

    const workerRoleState = await withTenantContext(worker, { organizationId: organizationAId, userId: userAId }, async (tx) =>
      tx.$queryRaw<Array<{ role_name: string; rolsuper: boolean; rolbypassrls: boolean; owns_brand_table: boolean }>>`
        SELECT current_user AS role_name,
               r.rolsuper,
               r.rolbypassrls,
               EXISTS (
                 SELECT 1 FROM pg_tables t
                 WHERE t.schemaname = 'public' AND t.tablename = 'brands' AND t.tableowner = current_user
               ) AS owns_brand_table
        FROM pg_roles r
        WHERE r.rolname = current_user
      `,
    );
    assert.equal(workerRoleState[0]?.role_name, "brp_worker");
    assert.equal(workerRoleState[0]?.rolsuper, false);
    assert.equal(workerRoleState[0]?.rolbypassrls, false);
    assert.equal(workerRoleState[0]?.owns_brand_table, false);

    // The database itself rejects cross-tenant parent/child associations, even for a privileged fixture client.
    await assert.rejects(
      migrator.brand.create({
        data: {
          id: newId(),
          organizationId: organizationAId,
          workspaceId: workspaceBId,
          name: "Cross-tenant FK test",
          slug: `bad-fk-${slugSuffix}`,
          createdByUserId: userAId,
        },
      }),
    );
  } finally {
    // Fixtures are synthetic and uniquely named. Delete in dependency order through the migration-only role.
    await migrator.brandDomain.deleteMany({ where: { organizationId: { in: [organizationAId, organizationBId] } } });
    await migrator.brand.deleteMany({ where: { organizationId: { in: [organizationAId, organizationBId] } } });
    await migrator.workspace.deleteMany({ where: { organizationId: { in: [organizationAId, organizationBId, organizationCId] } } });
    await migrator.membershipRole.deleteMany({ where: { organizationId: { in: [organizationAId, organizationBId, organizationCId] } } });
    await migrator.organizationMembership.deleteMany({ where: { organizationId: { in: [organizationAId, organizationBId, organizationCId] } } });
    await migrator.organization.deleteMany({ where: { id: { in: [organizationAId, organizationBId, organizationCId] } } });
    await migrator.user.deleteMany({ where: { id: { in: [userAId, userBId, userCId] } } });
  }
});
