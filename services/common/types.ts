export interface BaseEntity {
  id: string; // guid
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
  //
  createdBy?: string;
  updatedBy?: string;
  deletedBy?: string;
}

export interface AuditLogEntity {
  id: string;
  who: string; // "SYSTEM" | "<userId>",
  what: Exclude<ActionEnum, ActionEnum.READ>;
  narration?: string;
  where: string;
  recordId: string;
  snapshots: { before: string | null; after: string | null };
  when: string;
}

export enum GenderEnum {}
export enum MaritalStatusEnum {}
export enum StateEnum {}
export enum CountryEnum {}
export enum BankEnum {}

export enum AgeBracketEnum {
  BELOW_18 = "Below 18",
  BTW_18_34 = "18 - 34",
  BTW_35_54 = "35 - 54",
  BTW_55_64 = "55 - 64",
  ABOVE_64 = "Above 64",
}

export enum ReligionEnum {
  CHRISTIANITY = "Christianity",
  ISLAM = "Islam",
  TRADITIONAL_AFRICAN = "Traditional/African",
  OTHER = "Other",
}

export interface AddressDto {
  street: string;
  city?: string;
  state?: StateEnum;
  country?: CountryEnum;
  latitude?: number;
  longitude?: number;
}

export interface BankDetailsDto {
  name: BankEnum;
  accountName: string;
  accountNo: string;
  accountType?: BankAccountTypeEnum;
  routingNo?: string; // 058-152094
  address?: string;
}

export enum ActionEnum {
  CREATE = "CREATE",
  READ = "READ",
  UPDATE = "UPDATE",
  DELETE = "DELETE",
}

export enum BankAccountTypeEnum {
  SAVINGS = "Savings",
  CURRENT = "Current",
  DOMICILIARY = "Domiciliary",
  FIXED_DEPOSIT = "Fixed Deposit",
}

export enum StaffTypeEnum {
  ACADEMIC = "Academic",
  NON_ACADEMIC = "Non-academic",
  SENIOR_NON_ACADEMIC = "Senior Non-academic",
  JUNIOR = "Junior",
}

export enum FacultyEnum {
  CRPU_ICTU = "CRPU/ICTU",
  REGISTRY = "Registry",
}

export enum DepartmentEnum {
  CRPU_ICTU = "CRPU/ICTU",
  REGISTRY = "Registry",
}

// CONTISS 1-15
export enum ContissEnum {
  CONTISS_13 = "CONTISS 13",
  CONTISS_11 = "CONTISS 11",
  CONTISS_09 = "CONTISS 09",
  CONTISS_07 = "CONTISS 07",
  CONTISS_06 = "CONTISS 06",
  CONTISS_03 = "CONTISS 03",
}
