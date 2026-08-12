# CAIPM Hands-On Agent Workshop — Strategy & Content Design

**Source of truth:** Client request document (`CAIPM.docx`)  
**Workshop format:** 2-day, case-study-driven, hands-on  
**Primary platforms:** Microsoft Copilot Studio · Atlassian Rovo Studio Agents (Jira, Confluence, JSM)

---

## 1. Summary of the Attached Document

### Main learning objectives (derived from the request)

1. Demonstrate practical construction of project AI agents for real PMO / delivery work.
2. Build foundational capability in **requirement capture → structured BRD generation**.
3. Build foundational capability in **project knowledge retrieval** across SharePoint, Teams, meeting notes, and governance documents.
4. Extend into advanced applications: **change impact assessment** and **executive deck generation**.
5. Give the team a hands-on understanding of how these use cases can be built in **Copilot Studio** and **Rovo Studio Agents**.

### Key exercises / use cases in the document

| # | Use case | Intent | Priority |
|---|----------|--------|----------|
| 1 | Project BRD Creation | Capture multi-session transcripts → analyse → generate structured BRD | Core foundation |
| 2 | Project Knowledge Agent | Q&A over SharePoint, Teams, notes, governance docs | Core foundation |
| 3 | Change Impact Assessment | Analyse change requests across scope, timeline, resources, budget | Advanced |
| 4 | Executive Deck Generation | Generate steering / portfolio / update decks; optional template-style recreation | Advanced |

### Skills being developed

- Framing enterprise AI agent use cases around project delivery pain
- Designing agent inputs, knowledge sources, and output formats
- Prompt / instruction patterns for structured artefacts (BRD, impact memo, deck)
- Connecting agents to Microsoft 365 and Atlassian ecosystems
- Validating AI outputs against governance, risk, and stakeholder expectations
- Translating demos into reusable team playbooks

### Intended learner outcomes

By the end of the workshop, learners should be able to:

- Explain when each of the four agent patterns is valuable
- Walk through a build path for BRD and Knowledge agents in Copilot Studio and/or Rovo
- Produce sample outputs (BRD draft, knowledge Q&A, impact assessment, executive slides)
- Identify data, permission, and quality controls required for production use
- Draft an adoption backlog for their own programme or PMO

### Assumptions & gaps

| Item | Status |
|------|--------|
| Explicit learning taxonomy / Bloom levels | Not in document — **Suggested Enhancement** |
| Audience seniority / role mix | Not specified — **Suggested Enhancement**: confirm PMs, BA, PMO, architects |
| Environment readiness (tenant, licences, sample data) | Not specified — **Suggested Enhancement** |
| Assessment / certification link to CAIPM syllabus | Implied by “CAIPM training” — **Suggested Enhancement**: map to CAIPM modules |
| Success metrics / KPI for the client | Not specified — **Suggested Enhancement** |
| Security / compliance constraints | Not specified — **Suggested Enhancement** |
| Preferred primary platform (Copilot vs Rovo first) | Both requested — **Suggested Enhancement**: confirm sequencing |

---

## 2. 2-Day Workshop Design

### Day 1 — Foundations: Capture, Structure, and Know

**Theme:** From fragmented project conversations to trusted knowledge and structured requirements.

**Learning goals**

- Align on the business problem AI agents solve in project delivery
- Practise BRD creation from multi-session transcripts
- Build / configure a Project Knowledge Agent pattern
- Establish evaluation criteria for agent output quality

#### Session-by-session agenda

| Time | Session | Purpose | Activity | Case / group | Output |
|------|---------|---------|----------|--------------|--------|
| 09:00–09:30 | Open & context | Set stakes, success criteria, tooling landscape | Facilitator briefing + learner goals | Industry context share | Personal learning intent |
| 09:30–10:15 | AI agents in the project lifecycle | Map BRD / knowledge / change / decks to delivery stages | Guided mapping exercise | Client project lifecycle | Lifecycle map |
| 10:15–10:30 | Break | | | | |
| 10:30–12:15 | Use Case 1 — BRD Creation | Transcript → requirements → structured BRD | Live demo + paired build lab (Copilot Studio / Rovo) | Multi-meeting transcript pack | BRD draft v1 |
| 12:15–13:00 | Lunch | | | | |
| 13:00–14:30 | Use Case 2 — Knowledge Agent | Retrieval across SharePoint / Teams / Confluence / notes | Demo + lab: connect sources, test Q&A | Project document corpus | Working knowledge agent checklist |
| 14:30–14:45 | Break | | | | |
| 14:45–16:00 | Industry discussion + quality bar | Adapt foundation agents to sector language & controls | Group critique of BRD + Q&A answers | Industry variants | Quality rubric |
| 16:00–16:45 | Reflection & knowledge check | Consolidate Day 1 | Peer debrief + short scenario quiz | — | Day 1 reflection notes |
| 16:45–17:00 | Close | Preview Day 2 advanced apps | Facilitator wrap | — | Overnight challenge brief |

**Case study moments:** Shared “Horizon Programme” project pack (or client-branded pack) with transcripts, SharePoint tree, and governance docs.

**Group exercises:** Lifecycle mapping; BRD peer review; knowledge agent “trap question” challenge.

**Reflection points:** Where does AI accelerate vs. where must humans own decisions? What data quality issues appeared?

**Facilitator notes:** Keep Day 1 deeply hands-on; first two use cases are non-negotiable foundations. Prefer live build over slides. If environments fail, fall back to facilitator-led build with learner decision points.

**Expected outputs:** BRD draft; knowledge agent test log; quality rubric; personal “where I’d use this” note.

**Materials:** Transcript pack, BRD template, sample corpus, lab workbooks, tenant access sheets, evaluation rubrics.

**SME involvement:** Confirm BRD template format; validate realistic requirement language; approve knowledge corpus; clarify SharePoint / Confluence permissions story.

---

### Day 2 — Advanced Application: Assess Impact and Brief Executives

**Theme:** Decision support and executive storytelling with AI agents.

**Learning goals**

- Build change impact assessment flows using existing project context
- Generate executive / steering decks from trackers and reports
- Explore template-referenced deck recreation
- Translate labs into an adoption action plan

#### Session-by-session agenda

| Time | Session | Purpose | Activity | Case / group | Output |
|------|---------|---------|----------|--------------|--------|
| 09:00–09:20 | Day 2 open | Reconnect; review overnight insights | Stand-up share | — | Hotspots list |
| 09:20–11:00 | Use Case 3 — Change Impact | Scope / timeline / resources / budget impact | Demo + lab: change request → assessment memo | Change request pack | Impact assessment |
| 11:00–11:15 | Break | | | | |
| 11:15–13:00 | Use Case 4 — Executive Deck | Steering / portfolio / project updates | Demo + lab: reports → deck; template-style variant | Tracker + prior deck | Deck draft |
| 13:00–13:45 | Lunch | | | | |
| 13:45–15:15 | Industry case simulation | End-to-end mini scenario | Team simulation: BRD insight → knowledge check → change → exec brief | Industry scenario cards | Team presentation |
| 15:15–15:30 | Break | | | | |
| 15:30–16:20 | Feedback & coaching | Elevate quality and risk posture | Facilitator + SME coaching clinic | Team outputs | Feedback notes |
| 16:20–16:50 | Action planning | Convert learning into workplace backlog | Individual + sponsor alignment | — | 30-60-90 action plan |
| 16:50–17:15 | Close & outputs | Confirm artefacts and next steps | Gallery walk + commitments | — | Workshop artefact pack |

**Case study moments:** Industry-specific change + executive narrative; optional client live change request.

**Group exercises:** Impact trade-off debate; deck critique against executive standards; cross-team gallery walk.

**Reflection points:** What would you never automate without human sign-off? Which metrics belong in the deck vs. appendix?

**Facilitator notes:** Push for decision quality, not slide volume. Involve SME for “would this survive a steering committee?” critique.

**Expected outputs:** Impact assessment; executive deck draft; team simulation pack; 30-60-90 plan; optional reinforcement checklist.

**Materials:** Change request forms, project trackers, sample decks, industry cards, action-plan template.

**SME involvement:** Validate impact dimensions; provide real (sanitised) change examples; define executive narrative standards; approve risk/compliance talking points.

---

## 3. Industry-Based Case Study Layer

### Insurance

- **Business context:** Policy admin modernisation; claims transformation; actuarial & ops handoffs.
- **Learner challenge:** Requirements scattered across underwriting workshops; knowledge buried in SharePoint.
- **Sample scenario:** “Claims Fast-Track” programme — BRD from discovery workshops; knowledge agent for claims ops SOPs; impact of regulatory wording change; exec deck for claims cycle-time KPI.
- **Example activity:** Generate BRD section for FNOL journey; ask knowledge agent for exception handling rules.
- **Discussion questions:** How do we prevent hallucinated policy wording? Who owns BRD sign-off?
- **SME inputs:** Claims process SMEs; compliance wording; KPI definitions.
- **Expected output:** Claims BRD excerpt + impact note on regulatory change.

### Healthcare

- **Business context:** EPR / clinical pathway digital programmes; multi-trust governance.
- **Learner challenge:** Clinical safety language; fragmented meeting notes across clinical and IT forums.
- **Sample scenario:** Outpatient booking redesign — knowledge agent over clinical protocols; change impact on clinic capacity; board update deck.
- **Example activity:** Impact assessment for “add triage bot” change against clinical risk.
- **Discussion questions:** What must remain human-reviewed for clinical safety?
- **SME inputs:** Clinical safety officer; IG / privacy; pathway owners.
- **Expected output:** Risk-aware impact assessment + board-ready summary slide.

### Banking

- **Business context:** Core banking / payments / customer onboarding programmes.
- **Learner challenge:** Strict change control; auditability of AI-assisted artefacts.
- **Sample scenario:** Onboarding remediation programme — BRD from discovery; knowledge agent over policy + Jira; change impact for KYC step; portfolio deck.
- **Example activity:** Produce impact assessment with audit trail fields.
- **Discussion questions:** How do we evidence AI-assisted BRD decisions for audit?
- **SME inputs:** Change advisory; risk & compliance; PMO standards.
- **Expected output:** Audit-ready impact memo + steering deck page.

### Financial services (non-bank)

- **Business context:** Wealth, asset management, insurance-linked FS programmes.
- **Learner challenge:** Client-confidential data in knowledge bases; advisor productivity.
- **Sample scenario:** Advisor portal uplift — knowledge agent over product sheets; exec deck for AUM-related programme status.
- **Example activity:** Knowledge Q&A with permission boundaries demo.
- **Discussion questions:** How do we segregate client vs. product knowledge?
- **SME inputs:** Product desk; information security; PMO.
- **Expected output:** Permissioned knowledge test log + status deck.

### Retail

- **Business context:** Omnichannel, supply chain, store systems programmes.
- **Learner challenge:** Fast-moving change; many store / HQ voices in requirements.
- **Sample scenario:** Click-and-collect optimisation — multi-workshop BRD; knowledge agent for store SOPs; peak-season change impact; weekly exec update.
- **Example activity:** Compress five workshop transcripts into BRD backlog themes.
- **Discussion questions:** How do we keep store reality in the BRD, not just HQ intent?
- **SME inputs:** Store ops; supply chain; digital product owner.
- **Expected output:** Themed BRD backlog + peak-change impact brief.

### Public sector

- **Business context:** Citizen services, shared platforms, multi-agency delivery.
- **Learner challenge:** Transparency, accessibility, procurement constraints.
- **Sample scenario:** Citizen portal programme — knowledge agent over policy & service standards; change impact for legislation update; ministerial / steering deck.
- **Example activity:** Generate accessible executive summary from dense tracker.
- **Discussion questions:** What transparency obligations apply to AI-generated artefacts?
- **SME inputs:** Policy leads; accessibility; programme board secretary.
- **Expected output:** Policy-aware impact note + steering pack outline.

---

## 4. Workshop Walkthrough Talk Track

> “We’re proposing a **two-day, hands-on CAIPM agent workshop** built directly from the four use cases your business team prioritised.
>
> **Day 1** locks the foundation: **Project BRD Creation** and the **Project Knowledge Agent**—exactly as you described: multi-session transcript capture into a structured BRD, and an agent that answers project questions across SharePoint, Teams, notes, and governance docs—demonstrated in **Copilot Studio** and **Rovo Studio Agents** where applicable.
>
> **Day 2** moves to the advanced applications you asked for: **Change Impact Assessment** across scope, timeline, resources, and budget, and **Executive Deck Generation**, including the template-referenced deck scenario.
>
> We structure it over two days because these aren’t slide concepts—they’re build-and-critique skills. Learners leave with artefacts: a BRD draft, a knowledge test log, an impact assessment, a deck draft, and a 30–60–90 adoption plan.
>
> Case studies make it relevant: we run a shared programme narrative and then swap industry lenses—insurance, healthcare, banking, FS, retail, public sector—so examples sound like your world.
>
> **Sales should help clarify** audience roles, industry packaging, and whether the primary win is awareness, capability, or a live build path for a named programme.
>
> **SMEs should help validate** BRD templates, realistic corpora, change dimensions, executive narrative standards, and any compliance constraints.
>
> **Clients receive** a workshop blueprint, facilitator guide, participant workbook, case packs, activities, knowledge checks, and action-planning templates—ready to run and reuse.”

---

## 5. Scoping Questions

### A. Sales team

1. What business problem is the client trying to solve with this training?
2. Who is the target audience (roles, seniority, cohort size)?
3. What triggered the need now?
4. Which outcome matters most: awareness, capability, behaviour change, or performance improvement?
5. Which industry / programme context should case studies mirror?
6. Is Copilot Studio, Rovo, or dual-platform the priority sequence?
7. What commercial / procurement constraints affect format (on-site, virtual, hybrid)?
8. Are there named programmes we should use as live case material?

### B. SMEs

1. Which of the four use cases are mandatory vs. nice-to-have in depth?
2. What BRD format / template must agents produce?
3. What real (sanitised) transcripts, trackers, and decks can we use?
4. What common mistakes do project teams make with AI outputs today?
5. What regulatory, risk, process, or compliance constraints apply?
6. What should learners be able to do independently after the workshop?
7. Who owns sign-off for BRD, impact assessments, and executive decks?
8. What knowledge sources are in-bounds vs. out-of-bounds?

### C. Client stakeholders

1. What does success look like 30 / 60 / 90 days after the workshop?
2. Which examples will feel realistic to learners?
3. What environment, licence, and data constraints must we design around?
4. Which business metrics should the workshop influence (cycle time, rework, steering quality)?
5. What post-workshop action is expected from participants and sponsors?
6. How will we measure enablement vs. production deployment ambition?

---

## 6. Workshop Outputs

By the end of Day 2, participants and the client leave with:

- Completed BRD case response (structured draft)
- Knowledge agent Q&A test log and source checklist
- Change impact assessment (scope, timeline, resources, budget)
- Executive / steering deck draft (plus optional template-style variant notes)
- Group simulation artefacts and presentation feedback
- Reflection notes and knowledge-check results
- Role-based application plan (BA / PM / PMO / lead)
- Business application checklist (data, permissions, human-in-the-loop)
- 30–60–90 action plan
- Optional post-workshop reinforcement plan outline

---

## 7. Facilitator Guide Outline

1. **Opening script** — Business problem → four use cases → two-day arc → hands-on norms  
2. **Timing guidance** — Protect lab blocks; compress theory; use breaks for environment support  
3. **Activity instructions** — Demo → guided build → independent challenge → peer critique  
4. **Debrief prompts** — Accuracy, completeness, governance, stakeholder fitness  
5. **Questions to ask learners** — “Would you sign this?”, “What evidence is missing?”, “Who is accountable?”  
6. **Industry examples** — Swap scenario cards without changing core agent patterns  
7. **SME involvement** — Clinics after each major lab; “steering committee” role in Day 2  
8. **Day close scripts** — Artefact checklist; overnight challenge; commitments and next steps  

---

## 8. Participant Experience

Learners engage through short framing, live demos, and extended labs—not lecture. They apply concepts on a shared programme case, then adapt language and constraints to their industry. Group work happens in pairs for builds and teams for the Day 2 simulation. Case studies carry a continuous narrative from requirements to executive briefing. Learning is reinforced via rubrics, trap questions, peer critique, SME coaching, and a closing action plan. Participants leave with practical artefacts they can show sponsors—not just notes.

---

*This strategy document feeds the public microsite content in `src/content/`.*
