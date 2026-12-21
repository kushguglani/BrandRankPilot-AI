By the end of Chunk 2, we should have a clear specification answering:
1. What data does BrandRankPilot AI need?
2. Where will we collect it from?
3. Which sources provide official APIs?
4. Which data should our own platform collect?
5. Which third-party providers are worth integrating?
6. What happens when a source is unavailable?
7. What will each integration cost and what are its limitations?


Section	Topic	Status
2.1	Google Search Console Integration	Frozen
2.2	Google Analytics 4 Integration	Frozen
2.3	PageSpeed Insights and CrUX	Frozen
2.4	AI Platform Integrations	Frozen
2.5	First-party Data Collection	Frozen
2.6	Third-party Data Providers and Integration Strategy	Frozen


Section	Diagram coverage
2.1 GSC	OAuth integration flow, GSC data collection pipeline, URL Inspection workflow
2.2 GA4	OAuth and property selection flow, event mapping workflow, GA4 data pipeline
2.3 PSI and CrUX	Lab vs field data architecture, URL testing workflow, performance data pipeline
2.4 AI Integrations	Four-provider integration architecture, GEO prompt execution flow, response classification and citation pipeline
2.5 First-party collection	Crawler architecture, crawl lifecycle, page observation and evidence collection
2.6 Third-party and strategy	Provider integration architecture, source prioritisation matrix, complete data-source architecture

The diagrams are embedded in their respective specifications: [Google Search Console](2.1-Google_Search_Console_Integration.md), [Google Analytics 4](2.2-Google_Analytics_4_Integration.md), [PageSpeed Insights and CrUX](2.3-PageSpeed_Insights_and_CrUX.md), [AI Platform Integrations](2.4-AI_Platform_Integrations.md), [First-party Data Collection](2.5-First_Party_Data_Collection.md), and [Third-party Data Providers and Integration Strategy](2.6-Third_Party_Data_Providers_and_Integration_Strategy.md).