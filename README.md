# Product Intelligence

A Next.js prototype for bringing product analytics, customer feedback, and roadmap planning into one workspace.

The project focuses on information architecture and frontend engineering: typed data models, reusable dashboard components, prioritization workflows, and clear transitions from raw feedback to product decisions.

> This is a portfolio prototype. Its metrics and customer records are simulated; the repository does not claim production usage or measured business impact.

## Product areas

### Analytics

- KPI and trend views for product health
- Adoption, retention, funnel, and experiment visualizations
- Segment and time-range exploration
- Reusable chart and summary-card components

### Feedback

- Central feedback workspace
- Sentiment and category views
- RICE and MoSCoW prioritization
- Persona and request context for product decisions

### Roadmap

- Quarterly planning views
- Feature status and milestone tracking
- Progress and dependency visibility
- Shared workflow for product and engineering review

## Engineering approach

- Next.js App Router with TypeScript
- Component-driven UI built with Tailwind CSS and shadcn/ui
- Runtime validation with Zod
- Recharts-based data visualization
- Mock API routes and generated data kept separate from presentation components
- Shared hooks, types, and utilities to reduce duplication across dashboards

## Stack

| Area | Technology |
|---|---|
| Framework | Next.js 14, React |
| Language | TypeScript |
| UI | Tailwind CSS, shadcn/ui |
| Charts | Recharts |
| Validation | Zod |
| Forms | React Hook Form |
| Deployment | Vercel-ready configuration |

## Repository layout

~~~text
app/          # Routes, dashboards, and mock API endpoints
components/   # Shared UI and feature components
hooks/        # Reusable client hooks
lib/          # Types, utilities, validation, and mock data
public/       # Static assets
~~~

## Run locally

~~~bash
git clone https://github.com/sd2389/product-intelligence.git
cd product-intelligence
npm install
npm run dev
~~~

Open [http://localhost:3000](http://localhost:3000).

## What this project demonstrates

- Translating product questions into navigable information architecture
- Building typed, reusable React components for data-heavy interfaces
- Keeping simulated data explicit instead of presenting prototype metrics as real outcomes
- Connecting feedback prioritization to roadmap decisions in one workflow

## Author

Built by [Smit Desai](https://github.com/sd2389). See more work on my [portfolio](https://smitdesai.vercel.app/) or [LinkedIn](https://www.linkedin.com/in/smssmit/).
