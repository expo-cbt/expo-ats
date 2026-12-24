import {
  AgeBracketEnum,
  GenderEnum,
  ReligionEnum,
  StaffTypeEnum,
  StateEnum,
} from "../common/types";
import { JobTitleEnum } from "../jobs/types";

export interface AnalyticsDto {
  totalApplicants?: number;
  totalShortlisted?: number;
  totalAppointed?: number;
  totalAppointed_memberOfProfessionalBody?: number;
  totalOnboarded?: number;
  //
  sexClusterAppointed?: Record<GenderEnum, number>;
  ageClusterAppointed?: Partial<Record<AgeBracketEnum, number>>;
  stateOfOriginClusterAppointed?: Partial<Record<StateEnum, number>>;
  religionClusterAppointed?: Partial<Record<ReligionEnum, number>>;
  qualificationClusterAppointed?: Partial<Record<string, number>>;
  staffTypeClusterAppointed?: Record<StaffTypeEnum, number>;
  cadreClusterAppointed?: Partial<Record<JobTitleEnum, number>>;
}

export const mockAnalyticsJobData: AnalyticsDto = {
  cadreClusterAppointed: {
    "Principal Programmer II": 1,
    "Administrative Assistant": 0,
  },
};
