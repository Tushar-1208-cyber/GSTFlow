# GSTFlow — Smart GST Registration & Tracking Platform

> **Your GST Registration, From Order to Done.**  
> Built as a take-home assignment for the **Product Engineer Intern** position at **eSahayak (Real Craft Tech Pvt. Ltd.)**.

---

## 1. Project Overview

**GSTFlow** is a full-stack interactive web prototype that reimagines how Indian founders, small businesses, and e-commerce sellers complete **GST Registration**—a regulated compliance service that requires review and filing by a qualified professional (Chartered Accountant or licensed GST Practitioner).

Instead of leaving customers in the dark after payment, GSTFlow designs the complete end-to-end journey from service discovery to registration completion, with a **real-time, interactive order tracking experience**, a **shared LocalStorage-backed Professional Workspace**, and a **4-week Business Performance Analytics Dashboard**.

---

## 2. Problem Statement

In traditional compliance and tax-filing services, customers experience high post-order anxiety:
- After paying, they rarely know **what is happening right now** or **who is handling their file**.
- When a document is missing or unclear, delays compound because customers are unaware that **action is required** from them.
- Unclear timelines lead to repeated support tickets and drop-offs before filing.

---

## 3. Solution

GSTFlow solves this with four connected surfaces:
1. **Guided Onboarding (`/apply`)**: A 5-step registration flow with upfront document requirements, input validation, local file selection, and an instant order reference.
2. **Transparent Waiting Experience (`/track/[orderId]`)**: A 7-stage vertical timeline showing status badges, timestamps, what happened, what happens next, empathetic waiting messages, inline document uploads, and an **Interactive Demo Mode** to preview all 6 customer states.
3. **Professional Workspace (`/professional`)**: A back-office operations view where a CA/GSTP verifies or flags documents, assigns a professional, advances stages, updates turnaround estimates, and posts customer-visible notes—syncing immediately to the customer's tracking page via LocalStorage.
4. **4-Week Success Analytics (`/analytics`)**: KPI cards and weekly trend charts tracking the three core metrics that validate service viability within 4 weeks.

---

## 4. Target Users

- **Primary Customers**: Sole Proprietorships, Partnership Firms, LLPs, One Person Companies (OPCs), and Private Limited Companies in India registering for regular GST.
- **Service Professionals**: Chartered Accountants (CAs) and licensed GST Practitioners (GSTPs) who verify KYC/business documents and prepare/submit GST REG-01 filings.
- **Product & Operations Leads**: Evaluating funnel conversion, document readiness, and turnaround speed.

---

## 5. Complete Customer Journey

`Visitor` → `Service Discovery (/)` → `Registration Form (/apply)` → `Document Upload` → `Order Confirmation` → `Professional Review (/professional)` → `Application Submission (ARN)` → `Completion & Sample Certificate (/track/[orderId])`

### 7 Application Stages
1. **Order Placed** — Order reference generated and fee recorded.
2. **Documents Pending** — Shows received vs. missing documents with inline upload.
3. **Document Verification** — Compliance team checks PAN, Aadhaar, address, photo, and bank proof.
4. **Professional Assigned** — Displays assigned CA/GSTP name, role, qualification, and assignment timestamp.
5. **Application Preparation** — Professional prepares GST REG-01 and HSN/SAC details.
6. **Application Submitted** — Displays submission status and Acknowledgement Reference Number (ARN).
7. **Registration Completed** — Shows completion confirmation and a clearly marked illustrative sample certificate download.

---

## 6. Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI & Language**: React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Charts**: Recharts
- **Persistence**: Browser `localStorage` (zero external APIs, databases, or paid keys required)

---

## 7. Features

- **Landing Page (`/`)**: Hero, service benefits, 7-stage "How It Works", configurable illustrative pricing (₹1,499 default), 5-document checklist, FAQ accordion.
- **Multi-Step Application (`/apply`)**: Validated Business & Applicant forms, local file upload simulation (PDF/JPG/PNG, max 5 MB), Auto-fill Demo Data button, Order Review, and Confirmation redirect.
- **Customer Dashboard (`/dashboard`)**: Active application summary, progress percentage, estimated completion date, recent notifications, and order history switcher.
- **Interactive Tracking (`/track/[orderId]`)**: 7-stage vertical timeline, 6-state Interactive Demo Mode switcher (`Waiting for documents`, `Documents under review`, `Professional assigned`, `Application submitted`, `Completed`, `Action required`), inline missing/flagged document upload, professional notes, notification history, and sample certificate download.
- **Professional Workspace (`/professional`)**: Incoming order queue, document verify/flag controls, CA assignment, stage progression, turnaround editor, configurable service fee, and customer-visible notes.
- **Analytics Dashboard (`/analytics`)**: Recharts visualizations and KPI cards for the 3 core 4-week metrics (clearly labelled as illustrative demo data).
- **Prepopulated Demo Orders**: `GST-2027-001` through `GST-2027-005` across all stages, plus a **Reset Demo** button in the navbar.

---

## 8. Setup & Demo Instructions

### Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:
```bash
npm run build
npm start
```

### Demo Instructions

1. **Explore the Landing Page (`/`)**: Review the CA-assisted value proposition, 7-stage process, configurable ₹1,499 illustrative fee, and 5-document checklist.
2. **Test Customer Registration (`/apply`)**: Click **Auto-fill Demo Data** and **Attach 4/5 Demo Docs** (or select real PDF/JPG/PNG files under 5 MB) to walk through the 5-step flow and generate a new Order ID.
3. **Test Interactive Order Tracking (`/track/GST-2027-001`)**: Use the **Interactive Demo Mode** bar at the top to switch between all 6 states (*Waiting for Documents*, *Documents Under Review*, *Professional Assigned*, *Application Submitted*, *Completed*, *Action Required*). Upload missing/flagged documents inline, send a locally persisted support message, and download the illustrative sample certificate in the *Completed* state.
4. **Test Professional Workspace (`/professional`)**: Select any order, verify or flag documents (missing documents cannot be verified), assign a qualified CA/GSTP, advance valid stages, add customer-visible notes, or configure the service fee—then open the tracking page to see updates immediately.
5. **Reset Anytime**: Click **Reset Demo** in the top navigation bar to restore the 5 initial sample orders in `localStorage`.

---

## 9. Architecture Overview

```text
src/
├── app/
│   ├── layout.tsx              # Root layout with GSTFlowProvider, Navbar, Footer
│   ├── globals.css             # Tailwind CSS v4 & light fintech theme tokens
│   ├── page.tsx                # Landing page (/)
│   ├── apply/page.tsx          # 5-step registration journey (/apply)
│   ├── dashboard/page.tsx      # Customer dashboard (/dashboard)
│   ├── track/[orderId]/page.tsx# Interactive order tracking (/track/[orderId])
│   ├── professional/page.tsx   # Professional workspace (/professional)
│   └── analytics/page.tsx      # 4-week analytics dashboard (/analytics)
├── components/
│   ├── Navbar.tsx              # Responsive header, notifications badge, Reset Demo
│   ├── Footer.tsx              # Footer with prototype disclaimer
│   └── StatusBadge.tsx         # Stage badges, currency & timestamp formatters
├── context/
│   └── GSTFlowContext.tsx      # Shared state & cross-tab LocalStorage sync
├── lib/
│   ├── constants.ts            # 7 stages, 5 required docs, CA pool, defaults
│   ├── demo-data.ts            # 5 prepopulated orders, 6 demo states, analytics
│   ├── storage.ts              # LocalStorage read/write/reset helpers
│   └── validation.ts           # Shared file type (PDF/JPG/PNG) & 5 MB validation
└── types/
    └── gst.ts                  # TypeScript interfaces for orders, docs, notes
```

---

## 10. Three Business Success Metrics (With Formulas)

1. **Order Conversion Rate**
   $$\text{Order Conversion Rate} = \left(\frac{\text{Total Orders Placed}}{\text{Unique Visitors}}\right) \times 100$$
2. **Document Completion Rate**
   $$\text{Document Completion Rate} = \left(\frac{\text{Orders with all required documents submitted}}{\text{Total orders}}\right) \times 100$$
3. **Average Turnaround Time**
   $$\text{Average Turnaround Time} = \frac{\text{Total time taken to complete completed orders}}{\text{Number of completed orders}}$$

### Why These Three Metrics Matter During the First Four Weeks
During the first 4 weeks of launching an assisted compliance product, vanity metrics (like raw page views) do not prove the service works. These three metrics directly test the three biggest risks:
- **Order Conversion Rate** proves whether customers understand the value proposition and trust the pricing & CA-assisted model enough to pay.
- **Document Completion Rate** catches post-payment friction—if customers pay but fail to upload all 5 KYC/address documents, orders stall and support costs spike.
- **Average Turnaround Time** validates operational execution—confirming that document verification, CA handoff, and filing actually complete within a predictable window.

---

## 11. Assumptions and Limitations

- **Prototype Persistence**: All data is stored in browser `localStorage`; clearing browser data or switching devices resets state.
- **No Real Filing / Payment**: Document uploads are validated locally in the browser and never transmitted to external servers. Payment confirmation and ARN/GSTIN generation are simulated.
- **Illustrative Analytics & Pricing**: All analytics figures, turnaround windows (5–8 business days), and sample certificates are illustrative demo data. No government approval or fixed portal timeline is guaranteed.

---

## 12. Future Improvements

- Backend API with PostgreSQL/Supabase and signed S3/GCS document storage.
- Automated OCR pre-validation for PAN, Aadhaar, and utility bill dates before CA review.
- WhatsApp / Email / SMS webhook notifications when stages advance or documents are flagged.
- Role-based authentication for customers, CAs, and operations admins.

---

## 13. AI Development Transcript

A complete, chronological record of the AI-assisted engineering process—including architecture decisions, QA audit findings, React hydration debugging, ZIP packaging, and build verification—is available in:

- [docs/AI_DEVELOPMENT_TRANSCRIPT.md](docs/AI_DEVELOPMENT_TRANSCRIPT.md) ([View on GitHub](https://github.com/Tushar-1208-cyber/GSTFlow/blob/main/docs/AI_DEVELOPMENT_TRANSCRIPT.md))
