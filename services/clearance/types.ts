export interface ClearanceDto {
  trackingNo: string; // UNIBEN/AUG/2026/ILS8OW
  personnelNo: string; // REG/SSA/PD/430/S
  designation: string; // Programmer II (ur fada!)
  salaryStructure: string; // CONTISS 07 Step 02 (Consolidated)
  status?: ClearanceStatusEnum; // owner:user
  //
  offerLetterDoc: string;
  offerLetterCcDoc?: string;
  offerLetterHealthServicesForm?: ClearanceAuditTrail;
  memorandumHealthServicesForm?: ClearanceAuditTrail;
  medicalExamForm?: ClearanceAuditTrail;
  bioDataForm?: ClearanceAuditTrail;
  attestationForm?: ClearanceAuditTrail;
  universityHandbookForm?: ClearanceAuditTrail;
  registryHandbookForm?: ClearanceAuditTrail;
  //
  medicalExamReceipt?: string; // 32,550
  labTestRequestForms?: ClearanceLabRequestForms;
  visionScreenForm?: ClearanceAuditTrail; // 1,050
}

interface ClearanceAuditTrail {
  code?: string; // FORM EF 1-4
  title?: string; // Medical Examination Form
  blank: string;
  filled?: string;
  officialUse?: string;
  status?: ClearanceStatusEnum; // owner:admin
  remarks?: string;
}

interface ClearanceLabRequestForms {
  urineStool?: string; // Urinalysis x Stool
  blood?: string;
  mantoux?: string; // Tuberculosis TB, Heat
  mantouxResult?: string;
  visualAcuity?: string; // Optometry Clinic, 3 meters to wall, 6m meters from Mirror
  visualAcuityResult?: string;
  xray?: string; // Pink Card -> Benin Radiological Service, Opp. Muyi Line, 10k
  xrayResult?: string;
  xrayScanFilm?: string;
}

enum ClearanceStatusEnum {
  PENDING = "Pending",
  CLEARED = "Cleared",
}
