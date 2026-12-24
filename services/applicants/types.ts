import {
  AddressDto,
  MaritalStatusEnum,
  StateEnum,
  CountryEnum,
  ReligionEnum,
  BankDetailsDto,
} from "../common/types";
import { JobTitleEnum } from "../jobs/types";

export interface ApplicantDto {
  passport: string;
  surname: string;
  firstName: string;
  middleName?: string;
  gender: string;
  dateOfBirth: string;
  yearOfBirth: number; // auto
  placeOfBirth: StateEnum;
  height?: number; // 5.7ft or 169cm
  weight?: number; // 90-110kg
  genotype?: number; // AS
  bloodGroup?: number; // AB+
  religion?: ReligionEnum;
  maritalStatus: MaritalStatusEnum;
  telephone: string;
  telephoneAlt?: string;
  emailAddress: string;
  permanentAddress: AddressDto;
  contactAddress: AddressDto;
  nationality: CountryEnum;
  stateOfOrigin: StateEnum;
  lgaOfOrigin: string;
  numberOfChildren?: number;
  agesOfChildren?: number[];
  institutionsAttended: ApplicantTitleWithDates[];
  academicQualifications: ApplicantTitleWithDates[];
  workExperience?: ApplicantWorkExperience[];
  professionalBodies?: ApplicantTitleWithDates[];
  professionalQualifications?: ApplicantTitleWithDates[]; // with awarding bodies
  publications?: ApplicantPublication[];
  communityServices?: ApplicantTitleWithDates[];
  extracurricularActivities?: string; // richtext
  referees: ApplicantReferees[];
  bankDetails?: BankDetailsDto;
  status: ApplicantStatusEnum;
  //
  cadre: JobTitleEnum;
  trackingNo?: string; // UNIBEN/AUG/2026/ILS8OW
}

export interface ApplicantDeleteRequestDto {
  applicantId: string;
  reason: string;
  snapshot?: string; // cold storage url
  approvedAt?: string;
  approvedBy?: string;
}

// split table, POST, DELETE only, READ on-demand via SQL only
export interface ApplicantDirectEntryDto {
  applicantId: string;
  notes?: string;
  createdAt: string;
  createdBy: string;
  deletedAt?: string;
  deletedBy?: string;
}

interface ApplicantTitleWithDates {
  title: string;
  description?: string;
  startDate: string;
  endDate?: string;
}

interface ApplicantQualification {
  type: string;
  institution: string;
  degree: string;
  discipline: string;
  specialization?: string;
  grade: string;
  year: string;
}

interface ApplicantWorkExperience {
  jobTitle: string;
  company: string;
  location?: string;
  website?: string;
  duties: string; // richtext
  startDate: string;
  endDate?: string;
}

interface ApplicantPublication {
  title: string;
  authors?: string;
  publisher: string;
  url: string;
  year: string;
}

interface ApplicantReferees {
  name: string;
  description: string;
  contactInfo: string;
}

enum ApplicantStatusEnum {
  APPLIED = "Applied",
  SHORTLISTED = "Shortlisted", // auto
  EXAMINED = "Examined", // aptitude test
  VERIFIED = "Verified", // document verification
  INTERVIEWED = "Interviewed", // competency test
  APPOINTED = "Appointed",
  CLEARED = "Cleared", // medical clearance
  ONBOARDED = "Onboarded", // resumed
}
