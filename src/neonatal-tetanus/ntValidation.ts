import type { NtFormData, NtValidationErrors } from "./ntTypes";

export interface NtScreeningResult {
  ntAgeEntered: boolean;
  ntAgeIsValid: boolean;
  ntScreeningComplete: boolean;
  ntScreeningPassed: boolean;
  ntScreeningFailed: boolean;
}

const ntRequiredMessage = "This field is required.";

export function validateNtForm(ntForm: NtFormData): NtValidationErrors {
  const ntErrors: NtValidationErrors = {};

  const ntRequire = (ntField: keyof NtFormData) => {
    const ntValue = ntForm[ntField];
    if (typeof ntValue === "string" && ntValue.trim() === "") {
      ntErrors[ntField] = ntRequiredMessage;
    }
  };

  ntRequire("ntTetanusOnsetDate");
  ntRequire("ntBabyDied");
  if (ntForm.ntBabyDied === "yes") ntRequire("ntDateOfDeath");

  ntRequire("ntBirthPlace");
  if (ntForm.ntBirthPlace === "Other") ntRequire("ntBirthPlaceOther");
  ntRequire("ntCordCutBy");
  if (ntForm.ntCordCutBy === "Other") ntRequire("ntCordCutByOther");
  ntRequire("ntCordCutWith");
  if (ntForm.ntCordCutWith === "Other") ntRequire("ntCordCutWithOther");
  ntRequire("ntDeliveryKitUsed");
  ntRequire("ntSeenAtHealthFacility");

  if (ntForm.ntSeenAtHealthFacility === "yes") {
    ntRequire("ntFacilityName");
    ntRequire("ntVisitDate");
  }

  if (ntForm.ntVaccinationHistoryAvailable) {
    ntRequire("ntDosesByHistory");
    ntRequire("ntDosesByCard");
    ntRequire("ntAntenatalVisits");
  }

  if (ntForm.ntCaseResponseAvailable) {
    ntRequire("ntAdditionalCases");
    if (ntForm.ntAdditionalCases === "yes") ntRequire("ntAdditionalCasesCount");
    ntRequire("ntMotherVaccinatedAfterDetection");
    if (ntForm.ntMotherVaccinatedAfterDetection === "no") {
      ntRequire("ntMotherNotVaccinatedReason");
    }
  }

  return ntErrors;
}

export function validateNtScreening(ntForm: NtFormData): NtScreeningResult {
  const ntAge = Number(ntForm.ntBabyAgeDays);
  const ntAgeEntered = ntForm.ntBabyAgeDays.trim() !== "";
  const ntAgeIsValid = ntAgeEntered && Number.isInteger(ntAge) && ntAge >= 3 && ntAge <= 28;
  const ntScreeningComplete =
    ntAgeEntered &&
    ntForm.ntSuckedAndCriedFirstTwoDays !== "" &&
    ntForm.ntBodyBecameStiff !== "" &&
    ntForm.ntAbleToSuckWhileSick !== "";
  const ntScreeningPassed =
    ntScreeningComplete &&
    ntAgeIsValid &&
    ntForm.ntSuckedAndCriedFirstTwoDays === "yes" &&
    ntForm.ntBodyBecameStiff === "yes" &&
    ntForm.ntAbleToSuckWhileSick === "no";

  return {
    ntAgeEntered,
    ntAgeIsValid,
    ntScreeningComplete,
    ntScreeningPassed,
    ntScreeningFailed: ntScreeningComplete && !ntScreeningPassed,
  };
}