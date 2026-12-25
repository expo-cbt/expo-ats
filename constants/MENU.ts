import { PATH } from "./PATH"

export type MenuType = { path: string; label: string }

export const MENU = {
  primary: [
    { path: PATH.home, label: "Home" },
    { path: PATH.nil, label: "Vacancies" },
    { path: PATH.nil, label: "How to Apply" },
    { path: PATH.nil, label: "CBT Screening" },
    { path: PATH.nil, label: "My Credentials" },
    { path: PATH.nil, label: "FAQs" },
  ],
  secondary: [],
}

export const MENU_FOOTER = {
  primary: [
    { path: PATH.nil, label: "Document Verification" },
    { path: PATH.nil, label: "Health Services" },
    { path: PATH.nil, label: "CONUASS 2024" },
    { path: PATH.nil, label: "CONTISS 2024" },
    { path: PATH.nil, label: "Ask Efosa AI ✨" },
    { path: PATH.nil, label: "Report Fraud or Scam" },
  ],
  secondary: [
    { path: PATH.nil, label: "Analytics" },
    { path: PATH.apiDocs, label: "API Docs" },
    { path: PATH.nil, label: "MCP Server" },
    { path: PATH.nil, label: "Codebase" },
    { path: PATH.nil, label: "Data Privacy" },
    { path: PATH.nil, label: "FERPA Compliance" },
  ],
}
