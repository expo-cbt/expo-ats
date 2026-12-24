export interface ScoresheetDto {
  name: string; // UNIBEN/AUG/2026/ICT
  description?: string;
}

export interface ScoresheetCriteriaDto {
  scoresheetId: string;
  criteria: string; // Completed national service | Knowledge of OOP
  description?: string;
  checklist?: boolean; // Yes/no or 0-9
}

export interface ScoresheetEvalDto {
  identity: string; // userId, trackingNo, name, email, tel
  criteriaId: string;
  score: number; // 0-9, Yes/no
  remarks?: string; // impressive response
}
