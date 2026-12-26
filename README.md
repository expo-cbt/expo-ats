![Icon](./public/old/icon.png)

# ExpoATS - Applicant Tracking System

**Tenant:** University of Benin (UNIBEN)

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-007ACC.svg)
![Go](https://img.shields.io/badge/Go-1.27.x-00ADD8.svg)
![React](https://img.shields.io/badge/React-19.x-61DAFB.svg)
![Next](https://img.shields.io/badge/Next-16.x-black.svg)
![PostgreSQL](https://img.shields.io/badge/Postgres-18.x-316192.svg)

![Next](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

## Setup

```sh
git clone https://github.com/expo-cbt/expo-ats.git
cd expo-ats

npm install
npm run dev
```

## [Go/golang API Routes Setup](./lib/golang/README.md)

## Documentation

An HRIS/HRMS suite with an integrated ATS (Applicant Tracking System), often called a full-cycle or end-to-end HR platform (e.g., BambooHR, Workday, Zoho People with Zoho Recruit).

### HRIS

Human Resource Information System, which stores and manages core employee data and HR records.

### HRMS

Human Resource Management System, which includes HRIS features plus payroll, time and attendance, performance, and talent management.

### ATS

- **Job posting**: publish vacancies to career pages and multiple job boards at once
- **Resume parsing**: auto-extract and store candidate data from CVs
- **Candidate database**: searchable talent pool with tags and filters
- **Application tracking**: move candidates through pipeline stages (applied, screened, interviewed, offered, hired)
- **Screening and ranking**: keyword matching, scoring, and knockout questions
- **Interview scheduling**: calendar integration and automated invites
- **Communication tools**: email/SMS templates and automated status updates
- **Collaboration**: shared notes, ratings, and hiring team feedback
- **Reporting and analytics**: time-to-hire, source effectiveness, and pipeline metrics
- **Compliance**: Equal Employment Opportunity (EEO) tracking, audit trails, and data privacy controls
- **Onboarding handoff**: pass hired candidates' data into the HRIS/HRMS

## System Analysis

- Advert placement
- Job application portal and slip 🎉
- Aptitude test email and slip 🎉
- CBT screening (Valid ID, Attendance)
- Interview email 🎉
- Competency interview (Attendance, Portfolio, Scoresheet)
- Senate interview (Document Verification, Scoresheet)
- Appointment sms 🎉
- Appointment letter and forms
  - Attestation of non-previous federal gov employment and non-enrolment on IPPIS/GIFMIS
- Clearance
  - Offer of appointment personal copy
  - Offer of appointment carbon-copy: #5
    - Vice Chancellor
    - Registrar
    - Bursar
    - Dir. Health Services Dept ☑️
    - Dir. Internal Audit Dept ☑️
    - Dir. CRPU/ICTU ☑️
    - Dir. Salaries & Wages ☑️
    - Head Records & Statistics ☑️
  - Offer of appointment + medical cert of employment #2
  - Medical examination form #6
  - Memorandum as to the terms of appointment #2
  - Personal data form #4 x2
  - University hand book: Motto, Philosophy, Vision, Mission, Core Values
  - Registry hand book: Vision, Mission, Core Values

### Vague

```sh
- ID card
- Payroll details
- Upgrade application
```

## System Design

- Micro-copy, transparency, SECURITY, privacy, password-protected actions
- Progress reports/bar, timelines (recruitment.efcc.gov.ng)
- Progressive auto-filled forms, wizards (Save & Continue)
- File manager ✨
  - Acknowledgement Slips
    - Application,
    - Aptitude,
    - Interview,
    - Appointment
  - CV + Download template ✨
  - Application Letter + Download template ✨
  - Reference Letters #3 + Download template ✨
  - Passport
  - Valid ID (NIN, PVC, DL)
  - Birth cert
  - Age declaration
  - Local govt cert
  - Utility Bill
  - Marriage cert
  - Change of name cert
  - Children birth certs
  - NYSC/Exemption letter
  - Qualifications: PhD, MSc, BSc, OND/HND/PGD, WAEC, FSLC,
  - Professional Certs
  - Professional Bodies
  - Community Services
- FAQs + Search ✨
  - CONTISS/Step
  - Years of exp
  - Salary range
  - Dress code
  - Timing
  - Requirements and locations
  - Payments
- Mock Aptitude Test ✨
- Document Verification Link ✨
- Documentation ✨
  - Fees
  - Clearance
  - Directions + Landmarks (Precious project, COMPASS&trade;) ✨
- Analytics (batchId) 🟢
  - Job: adverts, applied, cadre, shortlisted, accepted, onboarded
  - Applicant: gender, age bracket, origin, staff type, qualif, years of exp, bodies,
- APIs.go (rateLimited) 🟢
  - Enums (Faculty, Dept)
  - Analytics (totaled, clustered)
  - Vacancies/Job batch (filterBy StaffType)
  - Employment status #hasApiKey
  - Salary Structure (StaffType, Level, Step)
- AI/ML, OCR, RAG, NL2QL (Chatbot OZ&trade;, #AskEfosa) 🟢
- MCP Server 🟢
- Data Warehouse (cleaned, structured, BI) 🟢
- Proctored Virtual Aptitude Test (ExpoCBT&trade;) 💡
- Delete My Record (NCDC) 🔴
- Report Scam ✨
- Submit Ticket ✨

## Glossary

- **FERPA:** Family Educational Rights and Privacy Act
- **CONADISS:** Consolidated Academic Staff Salary Structure
- **CONUASS:** Consolidated University Academic Staff Salary Structure
- **CONTISS:** Consolidated Tertiary Institutions Salary Structure
- **IPPIS:** Integrated Personnel & Payroll Information System
- **GIFMIS:** Government Integrated Financial Management Information System

## Resources

- https://recruitment.efcc.gov.ng/
- https://nextjs.org/docs/app/api-reference/file-conventions/route-go
