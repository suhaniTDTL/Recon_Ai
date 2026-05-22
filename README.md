# Agentic AI-Based Collection to Bank Statement Reconciliation UI

Complete React + Node.js UI starter source for a bank/NBFC collection-to-bank-statement reconciliation platform.

## Included
- React/Vite executive dashboard
- Role-based UX: CXO, Finance, Collections, Recon Operator, Auditor, Admin
- Exception Workbench
- Agentic AI Studio
- Audit & Compliance views
- Node/Express mock APIs
- Responsive design system

## Run Locally
```bash
npm run install:all
npm run dev
```
Frontend: http://localhost:5173
Backend: http://localhost:5000

## API Endpoints
- GET `/api/health`
- GET `/api/kpis`
- GET `/api/exceptions`
- POST `/api/reconcile/run`
- POST `/api/exceptions/:id/resolve`

## Production Next Steps
1. Connect APIs to LMS, bank statement feeds, payment gateways, NACH/ECS, UPI, field collection apps.
2. Add authentication, RBAC, MFA, and audit logging.
3. Add case detail drawers and approval workflow.
4. Integrate AI/ML matching confidence service.
5. Implement report export and immutable compliance archive.
