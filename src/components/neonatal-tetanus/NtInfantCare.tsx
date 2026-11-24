import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import {
  Box,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import NtQuestionCard from "../common/NtQuestionCard";
import NtSectionHeading from "../common/NtSectionHeading";
import NtTriAnswerButtons from "../common/NtTriAnswerButtons";
import {
  ntBirthPlaceOptions,
  ntCordCutByOptions,
  ntCordCutWithOptions,
} from "../../neonatal-tetanus/ntOptions";
import type {
  NtFieldUpdater,
  NtFormData,
  NtValidationErrors,
} from "../../neonatal-tetanus/ntTypes";

interface NtInfantCareProps {
  ntForm: NtFormData;
  ntErrors: NtValidationErrors;
  updateNtField: NtFieldUpdater;
}

interface NtConditionalSelectProps {
  ntFieldId: keyof NtFormData;
  ntOtherFieldId: keyof NtFormData;
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  otherValue: string;
  otherPlaceholder: string;
  error?: string;
  otherError?: string;
  onChange: (value: string) => void;
  onOtherChange: (value: string) => void;
}

const ntInfantFieldSx = {
  width: "100%",
  minWidth: 0,

  "& .MuiOutlinedInput-root": {
    height: 36,
    borderRadius: "3px",
    bgcolor: "white",
  },

  "& .MuiInputLabel-root": {
    fontSize: "12px !important",
    fontWeight: "700 !important",
    color: "#687a93",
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

function NtConditionalSelect({
  ntFieldId,
  ntOtherFieldId,
  label,
  value,
  options,
  placeholder,
  otherValue,
  otherPlaceholder,
  error,
  otherError,
  onChange,
  onOtherChange,
}: NtConditionalSelectProps) {
  const ntShowOtherField = value === "Other";

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: 1,
        minWidth: 0,
        alignItems: "start",
      }}
    >
      <TextField
        id={`nt-field-${String(ntFieldId)}`}
        select
        size="small"
        fullWidth
        label={label}
        required
        value={value}
        error={Boolean(error)}
        helperText={error || undefined}
        sx={ntInfantFieldSx}
        onChange={(ntEvent) => {
          const ntValue = ntEvent.target.value;

          onChange(ntValue);

          if (ntValue !== "Other") {
            onOtherChange("");
          }
        }}
      >
        <MenuItem value="" disabled sx={{ fontSize: 12 }}>
          {placeholder}
        </MenuItem>

        {options.map((ntOption) => (
          <MenuItem
            key={ntOption}
            value={ntOption}
            sx={{ fontSize: 12 }}
          >
            {ntOption}
          </MenuItem>
        ))}
      </TextField>

      {ntShowOtherField && (
        <TextField
          id={`nt-field-${String(ntOtherFieldId)}`}
          size="small"
          fullWidth
          label="Please specify"
          required
          value={otherValue}
          placeholder={otherPlaceholder}
          error={Boolean(otherError)}
          helperText={otherError || undefined}
          sx={ntInfantFieldSx}
          onChange={(ntEvent) =>
            onOtherChange(ntEvent.target.value)
          }
        />
      )}
    </Box>
  );
}

export default function NtInfantCare({
  ntForm,
  ntErrors,
  updateNtField,
}: NtInfantCareProps) {
  return (
    <Stack spacing={1}>
      <NtSectionHeading
        icon={<HomeOutlinedIcon />}
        title="Infant Care"
        mandatory
      />

      <Paper
        variant="outlined"
        sx={{
          p: { xs: 2, sm: 3 },
          borderRadius: "3px",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(3, minmax(0, 1fr))",
            },
            gap: 1.5,
            alignItems: "start",
          }}
        >
          <NtConditionalSelect
            ntFieldId="ntBirthPlace"
            ntOtherFieldId="ntBirthPlaceOther"
            label="Where was the baby born?"
            value={ntForm.ntBirthPlace}
            options={ntBirthPlaceOptions}
            placeholder="Select place of birth"
            otherValue={ntForm.ntBirthPlaceOther}
            otherPlaceholder="Specify where"
            error={ntErrors.ntBirthPlace}
            otherError={ntErrors.ntBirthPlaceOther}
            onChange={(ntValue) =>
              updateNtField("ntBirthPlace", ntValue)
            }
            onOtherChange={(ntValue) =>
              updateNtField("ntBirthPlaceOther", ntValue)
            }
          />

          <NtConditionalSelect
            ntFieldId="ntCordCutBy"
            ntOtherFieldId="ntCordCutByOther"
            label="Who cut the umbilical cord?"
            value={ntForm.ntCordCutBy}
            options={ntCordCutByOptions}
            placeholder="Select person"
            otherValue={ntForm.ntCordCutByOther}
            otherPlaceholder="Specify person and designation"
            error={ntErrors.ntCordCutBy}
            otherError={ntErrors.ntCordCutByOther}
            onChange={(ntValue) =>
              updateNtField("ntCordCutBy", ntValue)
            }
            onOtherChange={(ntValue) =>
              updateNtField("ntCordCutByOther", ntValue)
            }
          />

          <NtConditionalSelect
            ntFieldId="ntCordCutWith"
            ntOtherFieldId="ntCordCutWithOther"
            label="What was used to cut the cord?"
            value={ntForm.ntCordCutWith}
            options={ntCordCutWithOptions}
            placeholder="Select item"
            otherValue={ntForm.ntCordCutWithOther}
            otherPlaceholder="Specify item"
            error={ntErrors.ntCordCutWith}
            otherError={ntErrors.ntCordCutWithOther}
            onChange={(ntValue) =>
              updateNtField("ntCordCutWith", ntValue)
            }
            onOtherChange={(ntValue) =>
              updateNtField("ntCordCutWithOther", ntValue)
            }
          />
        </Box>

        <Typography
          sx={{
            mt: 2,
            pb: 1,
            mb: 1.5,
            borderBottom: 1,
            borderColor: "divider",
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          Delivery and facility contact
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              lg: "repeat(2, minmax(0, 1fr))",
            },
            gap: 1.5,
          }}
        >
          <NtQuestionCard
            label="Was a delivery kit used to deliver the baby?"
            required
            ntFieldId="nt-field-ntDeliveryKitUsed"
            error={ntErrors.ntDeliveryKitUsed}
          >
            <NtTriAnswerButtons
              value={ntForm.ntDeliveryKitUsed}
              onChange={(ntValue) =>
                updateNtField("ntDeliveryKitUsed", ntValue)
              }
            />
          </NtQuestionCard>

          <NtQuestionCard
            label="Was the child seen at a health facility?"
            required
            ntFieldId="nt-field-ntSeenAtHealthFacility"
            error={ntErrors.ntSeenAtHealthFacility}
          >
            <NtTriAnswerButtons
              value={ntForm.ntSeenAtHealthFacility}
              onChange={(ntValue) => {
                updateNtField(
                  "ntSeenAtHealthFacility",
                  ntValue,
                );

                if (ntValue !== "yes") {
                  updateNtField("ntFacilityName", "");
                  updateNtField("ntVisitDate", "");
                  updateNtField(
                    "ntMedicalRecordNumber",
                    "",
                  );
                }
              }}
            />
          </NtQuestionCard>
        </Box>

        {ntForm.ntSeenAtHealthFacility === "yes" && (
          <Paper
            variant="outlined"
            sx={{
              mt: 1.5,
              p: { xs: 1.5, sm: 2 },
              bgcolor: "#f3f7ff",
              borderColor: "primary.light",
              borderRadius: "3px",
            }}
          >
            <Typography
              color="primary"
              sx={{
                mb: 1.5,
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              Health-facility details
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  md: "repeat(2, minmax(0, 1fr))",
                  lg: "1.25fr 0.8fr 1fr",
                },
                gap: 1.5,
                alignItems: "start",
              }}
            >
              <TextField
                id="nt-field-ntFacilityName"
                size="small"
                fullWidth
                label="Facility name"
                required
                value={ntForm.ntFacilityName}
                error={Boolean(ntErrors.ntFacilityName)}
                helperText={
                  ntErrors.ntFacilityName || undefined
                }
                sx={ntInfantFieldSx}
                onChange={(ntEvent) =>
                  updateNtField(
                    "ntFacilityName",
                    ntEvent.target.value,
                  )
                }
              />

              <TextField
                id="nt-field-ntVisitDate"
                size="small"
                fullWidth
                label="Date of visit / admission"
                type="date"
                required
                value={ntForm.ntVisitDate}
                error={Boolean(ntErrors.ntVisitDate)}
                helperText={ntErrors.ntVisitDate || undefined}
                sx={ntInfantFieldSx}
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
                onChange={(ntEvent) =>
                  updateNtField(
                    "ntVisitDate",
                    ntEvent.target.value,
                  )
                }
              />

              <TextField
                id="nt-field-ntMedicalRecordNumber"
                size="small"
                fullWidth
                label="Medical record #"
                value={ntForm.ntMedicalRecordNumber}
                sx={ntInfantFieldSx}
                onChange={(ntEvent) =>
                  updateNtField(
                    "ntMedicalRecordNumber",
                    ntEvent.target.value,
                  )
                }
              />
            </Box>
          </Paper>
        )}
      </Paper>
    </Stack>
  );
}