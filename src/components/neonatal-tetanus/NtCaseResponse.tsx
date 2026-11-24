import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import { Box, Paper, Stack, TextField } from "@mui/material";
import NtQuestionCard from "../common/NtQuestionCard";
import NtSectionHeading from "../common/NtSectionHeading";
import NtToggle from "../common/NtToggle";
import NtYesNoButtons from "../common/NtYesNoButtons";
import type {
  NtFieldUpdater,
  NtFormData,
  NtValidationErrors,
} from "../../neonatal-tetanus/ntTypes";

interface NtCaseResponseProps {
  ntForm: NtFormData;
  ntErrors: NtValidationErrors;
  updateNtField: NtFieldUpdater;
}

const ntCaseResponseFieldSx = {
  width: "100%",

  "& .MuiInputLabel-root": {
    fontSize: 12,
    fontWeight: 600,
    color: "#687b98",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "primary.main",
  },

  "& .MuiOutlinedInput-root": {
    minHeight: 40,
    borderRadius: "4px",
    bgcolor: "white",

    "& input": {
      height: 40,
      boxSizing: "border-box",
      padding: "0 12px",
      fontSize: 12,
      fontWeight: 500,
      color: "#19345f",
    },

    "& textarea": {
      padding: "10px 12px",
      fontSize: 12,
      fontWeight: 500,
      lineHeight: 1.4,
      color: "#19345f",
    },
  },

  "& .MuiFormHelperText-root": {
    minHeight: 14,
    marginTop: "3px",
    marginLeft: 0,
    fontSize: 10,
    lineHeight: 1.2,
  },
};

export default function NtCaseResponse({
  ntForm,
  ntErrors,
  updateNtField,
}: NtCaseResponseProps) {
  const updateNtAvailability = (ntChecked: boolean) => {
    updateNtField("ntCaseResponseAvailable", ntChecked);

    if (!ntChecked) {
      updateNtField("ntAdditionalCases", "");
      updateNtField("ntAdditionalCasesCount", "");
      updateNtField("ntMotherVaccinatedAfterDetection", "");
      updateNtField("ntMotherNotVaccinatedReason", "");
    }
  };

  return (
    <Stack spacing={1}>
      <NtSectionHeading
        icon={<FactCheckOutlinedIcon />}
        title="Case Response"
        action={
          <NtToggle
            label="Response available?"
            checked={ntForm.ntCaseResponseAvailable}
            onChange={updateNtAvailability}
          />
        }
      />

      {ntForm.ntCaseResponseAvailable && (
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 2, sm: 3 },
            borderRadius: "4px",
          }}
        >
          <Stack spacing={1.75}>
            <NtQuestionCard
              label="Additional NT cases (alive or dead) identified in the past 6 months?"
              required
              ntFieldId="nt-field-ntAdditionalCases"
              error={ntErrors.ntAdditionalCases}
            >
              <NtYesNoButtons
                value={ntForm.ntAdditionalCases}
                onChange={(ntValue) => {
                  updateNtField("ntAdditionalCases", ntValue);

                  if (ntValue !== "yes") {
                    updateNtField("ntAdditionalCasesCount", "");
                  }
                }}
              />
            </NtQuestionCard>

            {ntForm.ntAdditionalCases === "yes" && (
              <Box
                sx={{
                  width: {
                    xs: "100%",
                    sm: "50%",
                  },
                }}
              >
                <TextField
                  id="nt-field-ntAdditionalCasesCount"
                  label="How many additional cases?"
                  type="number"
                  required
                  fullWidth
                  value={ntForm.ntAdditionalCasesCount}
                  error={Boolean(ntErrors.ntAdditionalCasesCount)}
                  helperText={ntErrors.ntAdditionalCasesCount ?? " "}
                  slotProps={{
                    htmlInput: {
                      min: 1,
                      step: 1,
                    },
                  }}
                  sx={ntCaseResponseFieldSx}
                  onChange={(ntEvent) =>
                    updateNtField(
                      "ntAdditionalCasesCount",
                      ntEvent.target.value,
                    )
                  }
                />
              </Box>
            )}

            <NtQuestionCard
              label="Was the mother given TT/Td vaccine after detection of NT in her baby?"
              required
              ntFieldId="nt-field-ntMotherVaccinatedAfterDetection"
              error={ntErrors.ntMotherVaccinatedAfterDetection}
            >
              <NtYesNoButtons
                value={ntForm.ntMotherVaccinatedAfterDetection}
                onChange={(ntValue) => {
                  updateNtField(
                    "ntMotherVaccinatedAfterDetection",
                    ntValue,
                  );

                  if (ntValue !== "no") {
                    updateNtField("ntMotherNotVaccinatedReason", "");
                  }
                }}
              />
            </NtQuestionCard>

            {ntForm.ntMotherVaccinatedAfterDetection === "no" && (
              <TextField
                id="nt-field-ntMotherNotVaccinatedReason"
                label="Why was the mother not vaccinated?"
                required
                multiline
                minRows={2}
                fullWidth
                value={ntForm.ntMotherNotVaccinatedReason}
                error={Boolean(ntErrors.ntMotherNotVaccinatedReason)}
                helperText={ntErrors.ntMotherNotVaccinatedReason ?? " "}
                sx={ntCaseResponseFieldSx}
                onChange={(ntEvent) =>
                  updateNtField(
                    "ntMotherNotVaccinatedReason",
                    ntEvent.target.value,
                  )
                }
              />
            )}
          </Stack>
        </Paper>
      )}
    </Stack>
  );
}