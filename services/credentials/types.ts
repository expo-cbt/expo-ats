export interface CredentialDto {
  trackingId: string;
  //
  passport?: string;
  signature?: string;
  resume?: string;
  coverLetter?: string;
  references?: CredentialLookup[];
  //
  validId?: CredentialValidId;
  birthCert?: string;
  ageDeclaration?: string;
  lgaDeclaration?: string;
  utilityBill?: string;
  marriageCert?: string;
  changeOFNameCert?: string;
  childrenBirthCerts?: string[];
  nyscOrExemption?: string;
  qualifications?: CredentialLookup[]; // PhD, MSc, BSc, OND/HND/PGD, WAEC, FSLC,
  professionalCerts?: CredentialLookup[];
  professionalBodies?: CredentialLookup[];
  communityServices?: CredentialLookup[];
}

export interface CredentialTempDto {
  resume?: string;
  coverLetter?: string;
  referenceLetter: string;
}

interface CredentialLookup {
  name?: string;
  value?: string;
  url?: string;
}

interface CredentialValidId {
  nin?: string;
  tin?: string;
  pvc?: string;
  driversLicense?: string;
  intlPassport?: string;
}
