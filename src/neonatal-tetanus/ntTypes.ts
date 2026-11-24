export type NtYesNo = "yes" | "no" | "";
export type NtTriAnswer = NtYesNo | "unknown";

export interface NtFormData {
  ntDisease: string;
  ntEpidCode: string;
  ntBabyAgeDays: string;
  ntTetanusOnsetDate: string; 
  ntSuckedAndCriedFirstTwoDays: NtYesNo;
  ntBodyBecameStiff: NtYesNo;
  ntAbleToSuckWhileSick: NtYesNo;
  ntConvulsionsAfterStiffness: NtYesNo;
  ntFeverWhenStiff: NtYesNo;
  ntBabyDied: NtYesNo;
  ntDateOfDeath: string;
  ntBirthPlace: string;
  ntBirthPlaceOther: string;
  ntCordCutBy: string;
  ntCordCutByOther: string;
  ntCordCutWith: string;
  ntCordCutWithOther: string;
  ntDeliveryKitUsed: NtTriAnswer;
  ntSeenAtHealthFacility: NtTriAnswer;
  ntFacilityName: string;
  ntVisitDate: string;
  ntMedicalRecordNumber: string;
  ntVaccinationHistoryAvailable: boolean;
  ntDosesByHistory: string;
  ntDosesByCard: string;
  ntLastDoseDateByHistory: string;
  ntLastDoseDateByCard: string;
  ntAntenatalVisits: string;
  ntCaseResponseAvailable: boolean;
  ntAdditionalCases: NtYesNo;
  ntAdditionalCasesCount: string;
  ntMotherVaccinatedAfterDetection: NtYesNo;
  ntMotherNotVaccinatedReason: string;
}

export type NtFieldUpdater = <K extends keyof NtFormData>(
  field: K,
  value: NtFormData[K],
) => void;

export type NtValidationErrors = Partial<Record<keyof NtFormData, string>>;