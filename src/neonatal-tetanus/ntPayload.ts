import type { NtFormData } from "./ntTypes";

export function createNtPayload(ntForm: NtFormData) {
  const ntTotalDoses = Number(ntForm.ntDosesByHistory || 0) + Number(ntForm.ntDosesByCard || 0);

  return {
    ntDisease: ntForm.ntDisease,
    ntEpidCode: ntForm.ntEpidCode,
    ntClinicalInformation: {
      ntBabyAgeDays: Number(ntForm.ntBabyAgeDays),
      ntTetanusOnsetDate: ntForm.ntTetanusOnsetDate,
      ntSuckedAndCriedFirstTwoDays: ntForm.ntSuckedAndCriedFirstTwoDays,
      ntBodyBecameStiff: ntForm.ntBodyBecameStiff,
      ntAbleToSuckWhileSick: ntForm.ntAbleToSuckWhileSick,
      ntConvulsionsAfterStiffness: ntForm.ntConvulsionsAfterStiffness,
      ntFeverWhenStiff: ntForm.ntFeverWhenStiff,
      ntBabyDied: ntForm.ntBabyDied,
      ntDateOfDeath: ntForm.ntBabyDied === "yes" ? ntForm.ntDateOfDeath : null,
    },
    ntInfantCare: {
      ntBirthPlace: ntForm.ntBirthPlace,
      ntBirthPlaceOther: ntForm.ntBirthPlace === "Other" ? ntForm.ntBirthPlaceOther : null,
      ntCordCutBy: ntForm.ntCordCutBy,
      ntCordCutByOther: ntForm.ntCordCutBy === "Other" ? ntForm.ntCordCutByOther : null,
      ntCordCutWith: ntForm.ntCordCutWith,
      ntCordCutWithOther: ntForm.ntCordCutWith === "Other" ? ntForm.ntCordCutWithOther : null,
      ntDeliveryKitUsed: ntForm.ntDeliveryKitUsed,
      ntSeenAtHealthFacility: ntForm.ntSeenAtHealthFacility,
      ntFacilityDetails: ntForm.ntSeenAtHealthFacility === "yes" ? {
        ntFacilityName: ntForm.ntFacilityName,
        ntVisitDate: ntForm.ntVisitDate,
        ntMedicalRecordNumber: ntForm.ntMedicalRecordNumber,
      } : null,
    },
    ntMothersVaccinationHistory: ntForm.ntVaccinationHistoryAvailable ? {
      ntDosesByHistory: Number(ntForm.ntDosesByHistory || 0),
      ntDosesByCard: Number(ntForm.ntDosesByCard || 0),
      ntActualTotalDoses: ntTotalDoses,
      ntLastDoseDateByHistory: ntForm.ntLastDoseDateByHistory || null,
      ntLastDoseDateByCard: ntForm.ntLastDoseDateByCard || null,
      ntAntenatalVisits: ntForm.ntAntenatalVisits,
    } : null,
    ntCaseResponse: ntForm.ntCaseResponseAvailable ? {
      ntAdditionalCases: ntForm.ntAdditionalCases,
      ntAdditionalCasesCount: ntForm.ntAdditionalCases === "yes"
        ? Number(ntForm.ntAdditionalCasesCount || 0) : null,
      ntMotherVaccinatedAfterDetection: ntForm.ntMotherVaccinatedAfterDetection,
      ntMotherNotVaccinatedReason: ntForm.ntMotherVaccinatedAfterDetection === "no"
        ? ntForm.ntMotherNotVaccinatedReason : null,
    } : null,
  };
}