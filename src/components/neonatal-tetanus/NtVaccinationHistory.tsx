import VaccinesOutlinedIcon from "@mui/icons-material/VaccinesOutlined";
import {
  Box,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import NtSectionHeading from "../common/NtSectionHeading";
import NtToggle from "../common/NtToggle";
import { ntDoseOptions } from "../../neonatal-tetanus/ntOptions";
import type {
  NtFieldUpdater,
  NtFormData,
  NtValidationErrors,
} from "../../neonatal-tetanus/ntTypes";

interface NtVaccinationHistoryProps {
  ntForm: NtFormData;
  ntErrors: NtValidationErrors;
  updateNtField: NtFieldUpdater;
}

const ntVaccinationFieldSx = {
  "& .MuiOutlinedInput-root": {
    height: 36,
    borderRadius: "3px",
  },

  "& .MuiInputLabel-root": {
    color: "#687a93",
    fontSize: "12px !important",
    fontWeight: "700 !important",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "primary.main",
  },

  "& .MuiInputBase-input": {
    height: "auto",
    padding: "8px 12px",
    fontSize: "12px !important",
    fontWeight: 600,
  },

  "& .MuiSelect-select": {
    minHeight: "unset !important",
    padding: "8px 34px 8px 12px !important",
    fontSize: "12px !important",
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
  },

  "& .MuiFormHelperText-root": {
    mt: 0.25,
    ml: 0,
    fontSize: 10,
  },
} as const;

export default function NtVaccinationHistory({
  ntForm,
  ntErrors,
  updateNtField,
}: NtVaccinationHistoryProps) {
  const ntTotalDoses =
    Number(ntForm.ntDosesByHistory || 0) +
    Number(ntForm.ntDosesByCard || 0);

  const updateNtAvailability = (
    ntChecked: boolean,
  ) => {
    updateNtField(
      "ntVaccinationHistoryAvailable",
      ntChecked,
    );

    if (!ntChecked) {
      updateNtField("ntDosesByHistory", "");
      updateNtField("ntDosesByCard", "");
      updateNtField(
        "ntLastDoseDateByHistory",
        "",
      );
      updateNtField(
        "ntLastDoseDateByCard",
        "",
      );
      updateNtField("ntAntenatalVisits", "");
    }
  };

  return (
    <Stack spacing={1}>
      <NtSectionHeading
        icon={<VaccinesOutlinedIcon />}
        title="Mother's Vaccination History"
        action={
          <NtToggle
            label="Vaccination history available?"
            checked={
              ntForm.ntVaccinationHistoryAvailable
            }
            onChange={updateNtAvailability}
          />
        }
      />

      {ntForm.ntVaccinationHistoryAvailable && (
        <Paper
          variant="outlined"
          sx={{ p: { xs: 2, sm: 3 } }}
        >
          <Typography
            sx={{
              mb: 1.5,
              color: "text.primary",
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            Valid TT/Td doses received
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(3, minmax(0, 1fr))",
              },
              columnGap: 1.5,
              rowGap: 1.5,
              alignItems: "start",
            }}
          >
            <TextField
              id="nt-field-ntDosesByHistory"
              select
              size="small"
              label="Number of doses by history"
              required
              value={ntForm.ntDosesByHistory}
              error={Boolean(
                ntErrors.ntDosesByHistory,
              )}
              helperText={
                ntErrors.ntDosesByHistory ||
                undefined
              }
              sx={ntVaccinationFieldSx}
              onChange={(ntEvent) =>
                updateNtField(
                  "ntDosesByHistory",
                  ntEvent.target.value,
                )
              }
            >
              {ntDoseOptions.map((ntDose) => (
                <MenuItem
                  key={ntDose}
                  value={ntDose}
                  sx={{ fontSize: 12 }}
                >
                  {ntDose}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              id="nt-field-ntDosesByCard"
              select
              size="small"
              label="Number of doses by card"
              required
              value={ntForm.ntDosesByCard}
              error={Boolean(
                ntErrors.ntDosesByCard,
              )}
              helperText={
                ntErrors.ntDosesByCard ||
                undefined
              }
              sx={ntVaccinationFieldSx}
              onChange={(ntEvent) =>
                updateNtField(
                  "ntDosesByCard",
                  ntEvent.target.value,
                )
              }
            >
              {ntDoseOptions.map((ntDose) => (
                <MenuItem
                  key={ntDose}
                  value={ntDose}
                  sx={{ fontSize: 12 }}
                >
                  {ntDose}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              size="small"
              label="Actual total number of doses"
              value={ntTotalDoses}
              disabled
              helperText="Calculated automatically"
              sx={ntVaccinationFieldSx}
            />

            <TextField
              size="small"
              label="Last valid dose date by history"
              type="date"
              value={
                ntForm.ntLastDoseDateByHistory
              }
              sx={ntVaccinationFieldSx}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
              onChange={(ntEvent) =>
                updateNtField(
                  "ntLastDoseDateByHistory",
                  ntEvent.target.value,
                )
              }
            />

            <TextField
              size="small"
              label="Last valid dose date by card"
              type="date"
              value={ntForm.ntLastDoseDateByCard}
              sx={ntVaccinationFieldSx}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
              onChange={(ntEvent) =>
                updateNtField(
                  "ntLastDoseDateByCard",
                  ntEvent.target.value,
                )
              }
            />

            <TextField
              id="nt-field-ntAntenatalVisits"
              select
              size="small"
              label="Antenatal checkup visits"
              required
              value={ntForm.ntAntenatalVisits}
              error={Boolean(
                ntErrors.ntAntenatalVisits,
              )}
              helperText={
                ntErrors.ntAntenatalVisits ||
                "During pregnancy"
              }
              sx={ntVaccinationFieldSx}
              onChange={(ntEvent) =>
                updateNtField(
                  "ntAntenatalVisits",
                  ntEvent.target.value,
                )
              }
            >
              {ntDoseOptions.map((ntNumber) => (
                <MenuItem
                  key={ntNumber}
                  value={ntNumber}
                  sx={{ fontSize: 12 }}
                >
                  {ntNumber}
                </MenuItem>
              ))}

              <MenuItem
                value="10+"
                sx={{ fontSize: 12 }}
              >
                10+
              </MenuItem>
            </TextField>
          </Box>
        </Paper>
      )}
    </Stack>
  );
}