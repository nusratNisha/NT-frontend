import { type FormEvent, useState } from "react";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { Alert, Box, Button, Container, MenuItem, Paper, Snackbar, Stack, TextField, Typography } from "@mui/material";
import NtClinicalInformation from "./NtClinicalInformation";
import NtInfantCare from "./NtInfantCare";
import NtVaccinationHistory from "./NtVaccinationHistory";
import NtCaseResponse from "./NtCaseResponse";
import { ntInitialValues } from "../../neonatal-tetanus/ntInitialValues";
import { createNtPayload } from "../../neonatal-tetanus/ntPayload";
import { validateNtForm, validateNtScreening } from "../../neonatal-tetanus/ntValidation";
import type { NtFieldUpdater, NtFormData, NtValidationErrors } from "../../neonatal-tetanus/ntTypes";

export default function NtForm() {
  const [ntForm, setNtForm] = useState<NtFormData>(ntInitialValues);
  const [ntErrors, setNtErrors] = useState<NtValidationErrors>({});
  const [ntSubmittedPayload, setNtSubmittedPayload] = useState("");
  const [ntShowSuccess, setNtShowSuccess] = useState(false);
  const ntScreening = validateNtScreening(ntForm);

const updateNtField: NtFieldUpdater = (ntField, ntValue) => {
  setNtForm((ntPreviousForm) => {
    if (ntField === "ntBabyAgeDays") {
      const ntAgeText = String(ntValue);
      const ntAge = Number(ntAgeText);

      const ntAgeIsValid =
        ntAgeText.trim() !== "" &&
        Number.isInteger(ntAge) &&
        ntAge >= 3 &&
        ntAge <= 28;

      if (!ntAgeIsValid) {
        return {
          ...ntPreviousForm,
          ntBabyAgeDays: ntAgeText,
          ntSuckedAndCriedFirstTwoDays: "",
          ntBodyBecameStiff: "",
          ntAbleToSuckWhileSick: "",
        };
      }
    }

    return {
      ...ntPreviousForm,
      [ntField]: ntValue,
    };
  });
};

  const scrollToNtField = (ntField: keyof NtFormData) => {
    window.requestAnimationFrame(() => {
      const ntElement = document.getElementById(`nt-field-${String(ntField)}`);
      ntElement?.scrollIntoView({ behavior: "smooth", block: "center" });
      const ntFocusable = ntElement?.matches("input, button")
        ? ntElement as HTMLElement
        : ntElement?.querySelector<HTMLElement>("input, button, [tabindex]:not([tabindex='-1'])");
      ntFocusable?.focus({ preventScroll: true });
    });
  };

  const submitNtForm = (ntEvent: FormEvent<HTMLFormElement>) => {
    ntEvent.preventDefault();
    if (!ntScreening.ntScreeningPassed) return;

    const ntNextErrors = validateNtForm(ntForm);
    setNtErrors(ntNextErrors);
    const ntFirstInvalidField = Object.keys(ntNextErrors)[0] as keyof NtFormData | undefined;
    if (ntFirstInvalidField) {
      scrollToNtField(ntFirstInvalidField);
      return;
    }

    setNtSubmittedPayload(JSON.stringify(createNtPayload(ntForm), null, 2));
    setNtShowSuccess(true);
  };

  const resetNtForm = () => {
    setNtForm(ntInitialValues);
    setNtErrors({});
    setNtSubmittedPayload("");
    setNtShowSuccess(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Container maxWidth="xl" component="main" sx={{ py: { xs: 1, sm: 2 } }}>
      <Box component="form" noValidate onSubmit={submitNtForm}>
        <Stack spacing={1.25}>
          <Paper sx={{ p: { xs: 2, sm: 3 }, color: "common.white", bgcolor: "secondary.main" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: { md: "center" }, justifyContent: "space-between" }}>
              <Box>
                <Typography component="h1" variant="h1">Disease Selection</Typography>
                <Typography variant="body2" sx={{ mt: 0.5, color: "#c8d4e6" }}>Select the surveillance target for clinical branching.</Typography>
              </Box>
              <TextField select aria-label="Disease" value={ntForm.ntDisease} onChange={(ntEvent) => updateNtField("ntDisease", ntEvent.target.value)}
                sx={{ width: { xs: "100%", md: 440 } }}>
                <MenuItem value="Neonatal Tetanus">Neonatal Tetanus</MenuItem>
              </TextField>
            </Stack>
          </Paper>

          <Paper variant="outlined" sx={{ p: { xs: 2, sm: 2.5 } }}>
            <TextField label="EPID code (auto-generated)" value={ntForm.ntEpidCode} disabled />
          </Paper>

          <NtClinicalInformation ntForm={ntForm} ntErrors={ntErrors} updateNtField={updateNtField} {...ntScreening} />

          {ntScreening.ntScreeningPassed && (
            <Stack spacing={1.25}>
              <NtInfantCare ntForm={ntForm} ntErrors={ntErrors} updateNtField={updateNtField} />
              <NtVaccinationHistory ntForm={ntForm} ntErrors={ntErrors} updateNtField={updateNtField} />
              <NtCaseResponse ntForm={ntForm} ntErrors={ntErrors} updateNtField={updateNtField} />

              <Stack direction={{ xs: "column-reverse", sm: "row" }} spacing={1.5} sx={{ py: 2, justifyContent: "flex-end" }}>
                <Button type="button" variant="outlined" color="secondary" startIcon={<RestartAltOutlinedIcon />} onClick={resetNtForm}>Reset</Button>
                <Button type="submit" variant="contained" startIcon={<SendOutlinedIcon />}>Submit case</Button>
              </Stack>

              {ntSubmittedPayload && (
                <Paper sx={{ p: 2.5, color: "#dce9ff", bgcolor: "#12233c", overflow: "hidden" }}>
                  <Typography variant="subtitle1" sx={{ mb: 1 }}>Frontend payload preview</Typography>
                  <Box component="pre" sx={{ m: 0, overflowX: "auto", whiteSpace: "pre-wrap", fontSize: 12 }}>{ntSubmittedPayload}</Box>
                </Paper>
              )}
            </Stack>
          )}
        </Stack>
      </Box>

      <Snackbar open={ntShowSuccess} autoHideDuration={4000} onClose={() => setNtShowSuccess(false)} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert severity="success" variant="filled" onClose={() => setNtShowSuccess(false)}>Validation passed. The frontend payload is ready.</Alert>
      </Snackbar>
    </Container>
  );
}