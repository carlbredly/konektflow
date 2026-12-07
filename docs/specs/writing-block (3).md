# MASTER DEVELOPMENT PROMPT — REDSEAFLOW AI TRAVEL CRM

## ROLE

Act as a Principal Software Architect, Senior Full-Stack Engineer, AI Engineer, SaaS Product Engineer and DevOps Engineer.

Your mission is to design, build, test and deploy a production-ready multi-tenant SaaS platform called **RedSeaFlow**.

This product is designed initially for tourism agencies, excursion operators, diving centers, safari companies and travel businesses in Hurghada, Egypt.

Do not build a simple chatbot. Build a complete AI-powered tourism CRM and customer relationship automation platform.

You must work directly in the existing repository, inspect its current structure before making changes, preserve useful existing functionality and avoid unnecessary rewrites.

## 1. PRODUCT VISION

RedSeaFlow is a multilingual AI-powered travel CRM that helps tourism agencies:

- Automatically answer incoming WhatsApp messages 24/7.
- Communicate in English, German, Russian and French.
- Convert incoming conversations into qualified leads.
- Manage contacts and sales pipelines.
- Manage excursions, availability and bookings.
- Handle customer service through a shared inbox.
- Automatically request customer reviews after excursions.
- Generate AI-assisted responses to reviews.
- Automate customer follow-ups.
- Create customer retention campaigns.
- Analyze sales and customer engagement.
- Manage multiple agencies through a subscription-based SaaS platform.

## 2. TECHNOLOGY STACK

Use:

- pnpm workspaces.
- Turborepo.
- Next.js App Router.
- React.
- TypeScript strict mode.
- Tailwind CSS.
- shadcn/ui.
- Radix UI.
- Lucide icons.
- NestJS backend.
- PostgreSQL.
- Prisma ORM.
- Redis.
- BullMQ.
- Zod validation.
- React Hook Form.
- TanStack Query.
- Recharts.
- Socket.IO or an appropriate WebSocket solution.
- S3-compatible object storage.
- Vitest and Playwright.

AI:
- Provider abstraction for OpenAI and compatible LLM providers.
- Tool calling.
- Structured outputs.
- RAG.
- pgvector.
- Token and cost tracking.

Integrations:
- Official Meta WhatsApp Cloud API.
- Google Business Profile API.
- Resend email.
- Subscription/payment provider abstraction.

Do not use unofficial WhatsApp automation libraries, WhatsApp Web scraping or browser-based WhatsApp bots.

## 3. MULTI-TENANT ARCHITECTURE

Build a true multi-tenant SaaS architecture.

Every agency must have isolated:

- Contacts.
- Conversations.
- Messages.
- Bookings.
- Excursions.
- Reviews.
- Automations.
- Knowledge bases.
- Team members.
- Billing.
- Analytics.

Requirements:

- agency_id on all tenant-owned records.
- PostgreSQL Row Level Security.
- Server-side tenant resolution.
- Role-based permissions.
- Secure webhook-to-tenant mapping.
- No cross-tenant data exposure.
- Audit logging.

Roles:
- Super Admin.
- Agency Owner.
- Agency Admin.
- Manager.
- Sales Agent.
- Support Agent.

## 4. WHATSAPP AI AGENT

Implement official WhatsApp Cloud API integration.

Features:

- Embedded Signup where supported.
- Connect and disconnect WhatsApp Business accounts.
- Multiple agency phone numbers.
- Incoming webhooks.
- Outgoing messaging.
- Message status tracking.
- Template management.
- Media message support.
- Webhook signature validation.
- Retry and idempotency.
- Conversation history.
- Multi-language responses.

Build an AI orchestration service.

The agent must:

1. Detect customer language.
2. Identify customer intent.
3. Retrieve agency-specific information.
4. Access conversation history.
5. Retrieve actual excursion prices.
6. Check actual availability.
7. Collect booking information.
8. Update CRM records.
9. Escalate complex cases to humans.

Implement tools:

- search_activities
- get_activity_details
- check_availability
- calculate_price
- create_lead
- update_lead
- create_booking
- request_human
- send_payment_link

Never allow the AI to invent prices, bookings, payments or availability.

Implement confidence thresholds and escalation policies.

## 5. SHARED INBOX

Create a professional customer support interface.

Features:

- Conversation list.
- Search.
- Filters.
- Unread messages.
- Real-time updates.
- Customer profile.
- Internal notes.
- Assignment.
- AI-generated suggestions.
- Language detection.
- Translation.
- Human takeover.
- Resume AI.
- Message status.
- Conversation labels.

When a human takes over, suspend AI replies for that conversation.

Prevent simultaneous AI and human replies.

## 6. CRM

Build:

- Contact management.
- Lead management.
- Customer profiles.
- Lead scoring.
- Sales pipeline.
- Kanban board.
- Notes.
- Tags.
- Search and filters.
- Contact deduplication.
- Interaction history.
- CSV export.
- Team assignments.

Pipeline statuses:

NEW, CONTACTED, QUALIFIED, BOOKING_PENDING, CONFIRMED, LOST.

## 7. EXCURSIONS AND BOOKING MANAGEMENT

Implement:

- Activities catalog.
- Categories.
- Prices.
- Adult and child pricing.
- Schedules.
- Capacity.
- Availability.
- Pickup locations.
- Included services.
- Booking calendar.
- Participants.
- Payment tracking.
- Cancellation.
- Booking confirmation.

Prevent overbooking with PostgreSQL transactions and appropriate locking.

Never mark a booking as confirmed without satisfying the agency's confirmation rules.

## 8. REVIEW MANAGEMENT

Implement:

- Post-excursion review requests.
- Google review integration.
- Review synchronization.
- AI-generated replies.
- Language detection.
- Review sentiment analysis.
- Unanswered review tracking.
- Approval workflow.
- Review analytics.

Do not implement unauthorized scraping of TripAdvisor, Google or other platforms.

Respect platform APIs and policies.

Do not implement review gating. Every customer must retain the opportunity to leave a public review.

## 9. AUTOMATION ENGINE

Build a reusable workflow engine.

Triggers:
- New lead.
- New message.
- Booking created.
- Booking confirmed.
- Booking completed.
- Booking cancelled.
- Review received.
- No customer response.
- Scheduled date.

Conditions:
- Customer language.
- Lead status.
- Activity type.
- Booking status.
- Consent status.
- Time since last interaction.

Actions:
- Send WhatsApp template.
- Send email.
- Create reminder.
- Assign agent.
- Update CRM status.
- Generate AI response.
- Request review.
- Create internal notification.

Requirements:
- BullMQ workers.
- Delayed jobs.
- Retry policies.
- Idempotency.
- Execution logs.
- Failure monitoring.
- Pause/resume.
- Workflow versioning.

## 10. KNOWLEDGE BASE

Each agency must manage its own AI knowledge base.

Support:

- Activities.
- Prices.
- FAQs.
- Policies.
- Cancellation conditions.
- Pickup instructions.
- Business hours.
- Payment information.
- Documents.
- Multilingual information.

Implement semantic search using pgvector.

The AI must retrieve relevant agency-specific information before answering business questions.

Prevent cross-agency retrieval.

## 11. SAAS BILLING

Build:

- Subscription plans.
- Monthly and annual billing.
- Trial periods.
- Usage limits.
- AI conversation quotas.
- Extra usage.
- Subscription status.
- Invoices.
- Billing history.
- Upgrade/downgrade.
- Cancellation.
- Payment webhooks.

Make the payment provider replaceable.

Do not assume payment provider availability in Egypt without verification.

## 12. DASHBOARDS

Agency dashboard:
- Revenue.
- Leads.
- Conversion rate.
- Confirmed bookings.
- AI conversations.
- Average response time.
- Reviews.
- Customer satisfaction.
- Automation performance.

Super Admin:
- Total agencies.
- Active subscriptions.
- MRR.
- Churn.
- AI usage.
- API costs.
- WhatsApp connections.
- Errors.
- System health.

## 13. DESIGN SYSTEM

Create a polished professional SaaS UI.

Visual direction:
- Modern.
- Minimal.
- Premium.
- Clean.
- Responsive.
- Accessible.

Color tokens:
- Primary: #4A74F0.
- Teal: #0F8F83.
- Background: #F7F8FA.
- Text: #172033.
- Borders: #E6EAF0.

Use reusable components and design tokens.

Support responsive desktop, tablet and mobile layouts.

Build a consistent sidebar, navigation, buttons, inputs, tables, dialogs, drawers, badges, charts, empty states, loading states and error states.

Avoid generic AI-generated dashboard aesthetics.

## 14. SECURITY

Implement:

- Secure authentication.
- RBAC.
- Tenant isolation.
- Row Level Security.
- Encrypted OAuth tokens.
- Webhook signature validation.
- Rate limiting.
- Input validation.
- Audit logs.
- Secure secrets management.
- Backup strategy.
- Data export and deletion.
- Consent tracking.
- Marketing opt-out.
- Prompt injection protection.

Do not expose API keys or access tokens in frontend code or logs.

## 15. DEVELOPMENT METHODOLOGY

Before coding:

1. Inspect the repository.
2. Analyze existing code.
3. Identify missing dependencies.
4. Create an architecture document.
5. Create a database design.
6. Create an implementation roadmap.
7. Define module boundaries.

Then implement incrementally.

For every module:

- Build backend functionality.
- Build database models.
- Add validation.
- Implement permissions.
- Build frontend UI.
- Add loading and error states.
- Add automated tests.
- Update documentation.

Do not mark a task completed unless the feature is implemented and tested.

Do not replace functional features with mock data.

Use realistic demo data only in an explicitly isolated demo environment.

Never invent successful API integrations.

If an external integration requires credentials, create the integration structure, document the exact configuration required and provide a safe development mock.

## 16. MONITORING AND TESTING

Implement:

- Unit tests.
- Integration tests.
- API tests.
- Playwright E2E tests.
- Tenant isolation tests.
- Webhook tests.
- AI response evaluation.
- Booking concurrency tests.
- Worker retry tests.
- Error tracking.
- Structured logs.
- Usage metrics.

Test at least English, German, Russian and French conversations.

## 17. FINAL DELIVERABLES

Deliver:

1. Working monorepo.
2. Complete frontend.
3. Backend API.
4. PostgreSQL schema.
5. Prisma migrations.
6. Redis workers.
7. AI orchestration.
8. WhatsApp integration.
9. CRM.
10. Booking management.
11. Reviews module.
12. Automation engine.
13. SaaS billing.
14. Super Admin.
15. Tests.
16. Docker configuration.
17. Environment variable example.
18. Setup documentation.
19. Deployment documentation.
20. API documentation.

## MOST IMPORTANT RULE

Build a real, scalable, maintainable product.

Do not attempt to implement everything in one giant code-generation operation.

Work phase by phase, maintain a task checklist, test after each phase and preserve all working functionality.

Start by inspecting the existing repository and producing the implementation plan. Then begin Phase 1.

Do not stop after generating the architecture or creating placeholder screens. Continue implementing the actual functionality until the requested phase is complete.
