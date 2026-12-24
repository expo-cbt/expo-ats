export interface DocumentDto {
  trackingId: string;
  //
  passport?: string;
  signature?: string;
  resume?: string;
  coverLetter?: string;
  references?: DocumentLookup[];
  //
  validId?: DocumentValidId;
  birthCert?: string;
  ageDeclaration?: string;
  lgaDeclaration?: string;
  utilityBill?: string;
  marriageCert?: string;
  changeOFNameCert?: string;
  childrenBirthCerts?: string[];
  nyscOrExemption?: string;
  qualifications?: DocumentLookup[]; // PhD, MSc, BSc, OND/HND/PGD, WAEC, FSLC,
  professionalCerts?: DocumentLookup[];
  professionalBodies?: DocumentLookup[];
  communityServices?: DocumentLookup[];
}

export interface DocumentTempDto {
  resume?: string;
  coverLetter?: string;
  referenceLetter: string;
}

interface DocumentLookup {
  name?: string;
  value?: string;
  url?: string;
}

interface DocumentValidId {
  nin?: string;
  tin?: string;
  pvc?: string;
  driversLicense?: string;
  intlPassport?: string;
}
