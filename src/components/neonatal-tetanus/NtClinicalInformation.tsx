import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import {
  Alert,
  Box,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import NtQuestionCard from "../common/NtQuestionCard";
import NtSectionHeading from "../common/NtSectionHeading";
import NtYesNoButtons from "../common/NtYesNoButtons";
import type {
  NtFieldUpdater,
  NtFormData,
  NtValidationErrors,
} from "../../neonatal-tetanus/ntTypes";
import type { NtScreeningResult } from "../../neonatal-tetanus/ntValidation";

interface NtClinicalInformationProps extends NtScreeningResult {
  ntForm: NtFormData;
  ntErrors: NtValidationErrors;
  updateNtField: NtFieldUpdater;
}

const ntCompactInputSx = {
  "& .MuiOutlinedInput-root": {
    height: 58,
    borderRadius: "3px",
  },
  "& .MuiInputLabel-root": {
    fontSize: 12,
    fontWeight: 800,
    textTransform: "none",
  },
  "& .MuiInputBase-input": {
    fontSize: 12,
    fontWeight: 700,
  },
};

export default function NtClinicalInformation({
  ntForm,
  ntErrors,
  updateNtField,
  ntAgeEntered,
  ntAgeIsValid,
  ntScreeningPassed,
  ntScreeningFailed,
}: NtClinicalInformationProps) {
  return (
    <Stack spacing={1}>
      <NtSectionHeading
        icon={<AssignmentOutlinedIcon />}
        title="Clinical Information"
        mandatory
      />

      <Paper
        variant="outlined"
        sx={{ p: { xs: 2, sm: 3 } }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            pb: 1.5,
            mb: 2,
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          Case Definition
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, minmax(0, 1fr))",
            },
            gap: 2,
            alignItems: "start",
          }}
        >
          <TextField
            id="nt-field-ntBabyAgeDays"
            label="Baby's age when he/she became sick"
            type="text"
            required
            value={ntForm.ntBabyAgeDays}
            error={ntAgeEntered && !ntAgeIsValid}
            helperText={
              ntAgeEntered && !ntAgeIsValid
                ? "Age must be between 3 and 28 days."
                : " "
            }
            sx={ntCompactInputSx}
            slotProps={{
              htmlInput: {
                inputMode: "numeric",
                maxLength: 2,
                pattern: "[0-9]{1,2}",
              },
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <Typography
                      sx={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: "text.secondary",
                      }}
                    >
                      DAYS
                    </Typography>
                  </InputAdornment>
                ),
              },
            }}
            onChange={(ntEvent) => {
              const ntAgeValue = ntEvent.target.value
                .replace(/\D/g, "")
                .slice(0, 2);

              updateNtField(
                "ntBabyAgeDays",
                ntAgeValue,
              );
            }}
          />

          <NtQuestionCard
            label="Able to suck milk and cry during first 2 days of life?"
            required
          >
            <NtYesNoButtons
              value={ntForm.ntSuckedAndCriedFirstTwoDays}
              onChange={(ntValue) =>
                updateNtField(
                  "ntSuckedAndCriedFirstTwoDays",
                  ntValue,
                )
              }
            />
          </NtQuestionCard>

          <NtQuestionCard
            label="Did the baby's entire body become stiff when sick?"
            required
          >
            <NtYesNoButtons
              value={ntForm.ntBodyBecameStiff}
              onChange={(ntValue) =>
                updateNtField(
                  "ntBodyBecameStiff",
                  ntValue,
                )
              }
            />
          </NtQuestionCard>

          <NtQuestionCard
            label="Was the baby able to suck milk while sick?"
            required
          >
            <NtYesNoButtons
              value={ntForm.ntAbleToSuckWhileSick}
              onChange={(ntValue) =>
                updateNtField(
                  "ntAbleToSuckWhileSick",
                  ntValue,
                )
              }
            />
          </NtQuestionCard>
        </Box>

        {!ntScreeningPassed && (
          <Alert
            severity={
              ntScreeningFailed ? "error" : "info"
            }
            sx={{ mt: 2 }}
          >
            {ntScreeningFailed
              ? "The clinical case definition is not met. No more information is required."
              : "Enter an age from 3–28 days and answer all three screening questions to continue."}
          </Alert>
        )}

        {ntScreeningPassed && (
          <Box sx={{ mt: 3 }}>
            <Typography
              variant="subtitle1"
              sx={{
                pb: 1.5,
                mb: 2,
                borderBottom: 1,
                borderColor: "divider",
              }}
            >
              Clinical Details
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  lg: "repeat(3, minmax(0, 1fr))",
                },
                gap: 2,
                alignItems: "start",
              }}
            >
              <TextField
                id="nt-field-ntTetanusOnsetDate"
                label="Date of tetanus onset"
                type="date"
                required
                value={ntForm.ntTetanusOnsetDate}
                error={Boolean(
                  ntErrors.ntTetanusOnsetDate,
                )}
                helperText={
                  ntErrors.ntTetanusOnsetDate ?? " "
                }
                sx={ntCompactInputSx}
                slotProps={{
                  inputLabel: { shrink: true },
                }}
                onChange={(ntEvent) =>
                  updateNtField(
                    "ntTetanusOnsetDate",
                    ntEvent.target.value,
                  )
                }
              />

              <NtQuestionCard label="Convulsions after becoming stiff?">
                <NtYesNoButtons
                  value={
                    ntForm.ntConvulsionsAfterStiffness
                  }
                  onChange={(ntValue) =>
                    updateNtField(
                      "ntConvulsionsAfterStiffness",
                      ntValue,
                    )
                  }
                />
              </NtQuestionCard>

              <NtQuestionCard label="Fever when the baby became stiff?">
                <NtYesNoButtons
                  value={ntForm.ntFeverWhenStiff}
                  onChange={(ntValue) =>
                    updateNtField(
                      "ntFeverWhenStiff",
                      ntValue,
                    )
                  }
                />
              </NtQuestionCard>

              <NtQuestionCard
                label="Did the baby die?"
                required
                ntFieldId="nt-field-ntBabyDied"
                error={ntErrors.ntBabyDied}
              >
                <NtYesNoButtons
                  value={ntForm.ntBabyDied}
                  onChange={(ntValue) => {
                    updateNtField(
                      "ntBabyDied",
                      ntValue,
                    );

                    if (ntValue !== "yes") {
                      updateNtField(
                        "ntDateOfDeath",
                        "",
                      );
                    }
                  }}
                />
              </NtQuestionCard>

              {ntForm.ntBabyDied === "yes" && (
                <TextField
                  id="nt-field-ntDateOfDeath"
                  label="Date of death"
                  type="date"
                  required
                  value={ntForm.ntDateOfDeath}
                  error={Boolean(
                    ntErrors.ntDateOfDeath,
                  )}
                  helperText={
                    ntErrors.ntDateOfDeath ?? " "
                  }
                  sx={ntCompactInputSx}
                  slotProps={{
                    inputLabel: { shrink: true },
                  }}
                  onChange={(ntEvent) =>
                    updateNtField(
                      "ntDateOfDeath",
                      ntEvent.target.value,
                    )
                  }
                />
              )}
            </Box>
          </Box>
        )}
      </Paper>
    </Stack>  
  );
}