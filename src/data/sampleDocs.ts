import type { SampleDocument } from '../types';

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: 'sample-tech-proposal',
    title: 'Cloud Infrastructure & AI Platform Upgrade Proposal',
    description: 'Technical project proposal detailing cloud architecture migration, AI model deployment, cost estimates, and risk analysis.',
    category: 'Technical & Business',
    type: 'pdf',
    size: 24500,
    content: `EXECUTIVE PROJECT PROPOSAL: CLOUD INFRASTRUCTURE & AI PLATFORM UPGRADE
Date: August 2026
Prepared By: Engineering Systems Architecture Team

1. EXECUTIVE OVERVIEW
This proposal outlines the strategic initiative to modernize the company's enterprise cloud infrastructure and integrate scalable Artificial Intelligence capabilities. The current legacy server infrastructure is experiencing 14% higher latency during peak traffic hours, and operational maintenance costs have increased by 28% year-over-year. Upgrading to a cloud-native Kubernetes architecture with auto-scaling inference nodes will reduce operational expenditure by 35% while delivering 99.99% system availability.

2. KEY OBJECTIVES & STRATEGIC GOALS
• Implement automated container orchestration using Kubernetes across multi-region clusters.
• Deploy serverless GPU inference clusters for high-throughput LLM document processing.
• Establish Zero-Trust Security Architecture with automated compliance auditing and end-to-end encryption.
• Target a 40% reduction in database response latency and 50% faster deployment pipelines.

3. FINANCIAL BUDGET & ROI ESTIMATES
The overall budget required for the migration is estimated at $450,000 spread over a 6-month deployment timeline. 
- Infrastructure Provisioning & GPU Hardware: $220,000
- Security Audit & Compliance Certification: $85,000
- Engineering Staff Training & Migration Operations: $145,000

Financial projections indicate a complete payback period of 14 months, generating an estimated annual cost savings of $210,000 starting in Year 2.

4. RISK ANALYSIS & MITIGATION PLAN
• Risk A (Data Migration Downtime): Mitigated by maintaining parallel dual-write database sync during cutover window.
• Risk B (Vendor Lock-in): Mitigated by utilizing open-source Terraform infrastructure-as-code scripts and multi-cloud abstraction layers.
• Risk C (Security Vulnerabilities): Mitigated by mandatory third-party penetration testing and continuous vulnerability scanning.

5. RECOMMENDED NEXT STEPS & ACTION ITEMS
- Executive Committee approval of budget allocation by September 15, 2026.
- Finalize cloud provider SLA contracts and security compliance protocols.
- Begin Phase 1 staging environment deployment with engineering team.`
  },
  {
    id: 'sample-medical-report',
    title: 'Clinical Research Study: Cardiovascular Health & Fitness',
    description: 'Medical research document summarizing clinical trial outcomes, patient metrics, treatment efficacy, and dietary recommendations.',
    category: 'Healthcare & Science',
    type: 'pdf',
    size: 18200,
    content: `CLINICAL TRIAL FINAL REPORT: EFFICACY OF AEROBIC INTERVENTIONS IN CARDIOVASCULAR WELLNESS
Study Protocol ID: CLIN-2026-CV88
Principal Investigator: Dr. Marcus Vance, MD, PhD

ABSTRACT & KEY TAKEAWAYS
A 24-week randomized controlled trial was conducted with 320 adult participants (ages 40-65) to evaluate the impact of structured moderate-intensity aerobic exercise combined with dietary polyphenol supplementation on arterial stiffness and blood pressure. Results showed a statistically significant reduction in systolic blood pressure (-8.4 mmHg, p < 0.001) and an 11.2% improvement in VO2 max capacity in the intervention group compared to the control group.

1. PATIENT DEMOGRAPHICS & METHODOLOGY
Participants were randomly assigned to two cohorts: Group A (Intervention: 150 minutes/week exercise + 500mg daily polyphenol extract) and Group B (Control: standard lifestyle guidance). Baseline clinical parameters including fasting blood glucose, lipid panels, resting heart rate, and high-sensitivity C-reactive protein (hs-CRP) were measured at Week 0, Week 12, and Week 24.

2. STATISTICAL OUTCOMES & CLINICAL METRICS
- Primary Endpoint (Systolic Blood Pressure): Group A demonstrated a mean reduction from 138.2 mmHg to 129.8 mmHg.
- Secondary Endpoint (hs-CRP Inflammatory Marker): Group A experienced a 22.5% decrease in baseline inflammation.
- Participant Adherence: High compliance was maintained, with 94% of participants completing all 24 weeks of protocol evaluations.

3. SAFETY & ADVERSE EVENTS
No severe adverse events related to the study intervention were reported. Minor muscle soreness was noted in 6% of Group A subjects during initial weeks, resolving spontaneously.

4. CLINICAL RECOMMENDATIONS & NEXT STEPS
- Recommend incorporating 150+ minutes of aerobic activity into standard preventative cardiology guidelines.
- Initiate Phase III multi-center follow-up trial to assess 5-year long-term cardiovascular outcome durability.
- Encourage dietary supplementation of natural polyphenol antioxidants as an adjuvant wellness regimen.`
  },
  {
    id: 'sample-scanned-invoice',
    title: 'Scanned Purchase Order & Receipt (OCR Target)',
    description: 'Simulated scanned paper document with printed text, order table, terms, and numerical data for OCR validation.',
    category: 'Financial & Invoice',
    type: 'image',
    size: 12400,
    content: `COMMERCIAL PURCHASE ORDER & SHIPMENT RECEIPT
Order Reference: PO-2026-88901
Vendor: Apex Logistics & Supply Corp
Date: August 20, 2026

SHIP TO:
Global Tech Enterprises
Building 4, Technology Park West
Attention: Procurement Department

ITEMIZED ORDER SUMMARY:
Item #1: Enterprise Fiber Optic Routers - Model X500
Quantity: 12 Units @ $1,850.00 per unit = $22,200.00
Item #2: High-Density Server Rack Enclosures (42U)
Quantity: 4 Units @ $1,400.00 per unit = $5,600.00
Item #3: Shielded Cat6A Patch Cables (50m bundle)
Quantity: 25 Packs @ $120.00 per pack = $3,000.00

SUBTOTAL: $30,800.00
TAX (8.5%): $2,618.00
SHIPPING & HANDLING: $950.00
TOTAL AMOUNT DUE: $34,368.00

PAYMENT TERMS & INSTRUCTIONS:
• Payment is due within 30 days of invoice receipt (Net 30).
• Late payments are subject to a 1.5% monthly service charge.
• All shipments have been inspected for physical damage prior to dispatch.
• For billing inquiries, contact accounting@apexlogistics.com.`
  }
];
