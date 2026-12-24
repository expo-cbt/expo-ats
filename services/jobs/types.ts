import { ContissEnum, DepartmentEnum, StaffTypeEnum } from "../common/types";

export interface JobDto {
  type: StaffTypeEnum;
  title: JobTitleEnum;
  grade: ContissEnum;
  department?: DepartmentEnum;
  requirements: string; // richtext
}

export interface JobBatchDto {
  name: string; // UNIBEN/AUG/2026
  description?: string;
  jobIds: string[];
}

export enum JobTitleEnum {
  Chief_Programmer = "Chief Programmer",
  Principal_Programmer_II = "Principal Programmer II",
  Senior_Programmer = "Senior Programmer",
  //
  Administrative_Assistant = "Administrative Assistant",
  Higher_Executive_Officer = "Higher Executive Officer",
  Executive_Officer = "Executive Officer",
  Confidential_Secretary_I = "Confidential Secretary I",
  Confidential_Secretary_II = "Confidential Secretary II",
  Senior_Portal = "Senior Portal",
  Office_Assistant_III = "Office Assistant III",
}

export const mockJobsData: JobDto[] = [
  {
    type: StaffTypeEnum.SENIOR_NON_ACADEMIC,
    title: JobTitleEnum.Principal_Programmer_II,
    grade: ContissEnum.CONTISS_11,
    department: DepartmentEnum.CRPU_ICTU,
    requirements: `<ul>
      <li>Degree in Computer Science or Informatics not below Second Class (Lower Division)</li>
      <li>NYSC certificate or exemption letter</li>
      <li>Minimum of 6 years post-qualification, cognate experience in programming</li>
    </ul>`,
  },
  {
    type: StaffTypeEnum.SENIOR_NON_ACADEMIC,
    title: JobTitleEnum.Administrative_Assistant,
    grade: ContissEnum.CONTISS_07,
    department: DepartmentEnum.REGISTRY,
    requirements: `<ul>
      <li>Degree in Social Sciences, Education, Law, or Humanities (non-science courses) not below Second Class (Lower Division)</li>
      <li>NYSC certificate or exemption letter</li>
      <li>Must be computer literate</li>
    </ul>`,
  },
];
