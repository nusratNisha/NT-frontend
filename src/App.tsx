import { type FormEvent, type ReactNode, useState } from "react";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import VaccinesOutlinedIcon from "@mui/icons-material/VaccinesOutlined";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  CssBaseline,
  FormControl,
  FormHelperText,
  FormLabel,
  InputAdornment,
  MenuItem,
  Paper,
  Snackbar,
  Stack,
  Switch,
  TextField,
  ThemeProvider,
  Typography,
  createTheme,
} from "@mui/material";

type Answer = "" | "yes" | "no";
type AnswerWithUnknown = Answer | "unknown";

interface FormData {
  ntDisease: string;
  ntEpidCode: string;
  ntBabyAgeDays: string;
  ntTetanusOnsetDate: string;
  ntSuckedAndCriedFirstTwoDays: Answer;
  ntBodyBecameStiff: Answer;
  ntAbleToSuckWhileSick: Answer;
  ntConvulsionsAfterStiffness: Answer;
  ntFeverWhenStiff: Answer;
  ntBabyDied: Answer;
  ntDateOfDeath: string;
  ntBirthPlace: string;
  ntBirthPlaceOther: string;
  ntCordCutBy: string;
  ntCordCutByOther: string;
  ntCordCutWith: string;
  ntCordCutWithOther: string;
  ntDeliveryKitUsed: AnswerWithUnknown;
  ntSeenAtHealthFacility: AnswerWithUnknown;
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
  ntAdditionalCases: Answer;
  ntAdditionalCasesCount: string;
  ntMotherVaccinatedAfterDetection: Answer;
  ntMotherNotVaccinatedReason: string;
}

type Field = keyof FormData;
type Errors = Partial<Record<Field, string>>;

const initial: FormData = {
  ntDisease: "Neonatal Tetanus",
  ntEpidCode: "NT-BAN-49-55-26-001",
  ntBabyAgeDays: "",
  ntTetanusOnsetDate: "",
  ntSuckedAndCriedFirstTwoDays: "",
  ntBodyBecameStiff: "",
  ntAbleToSuckWhileSick: "",
  ntConvulsionsAfterStiffness: "",
  ntFeverWhenStiff: "",
  ntBabyDied: "",
  ntDateOfDeath: "",
  ntBirthPlace: "",
  ntBirthPlaceOther: "",
  ntCordCutBy: "",
  ntCordCutByOther: "",
  ntCordCutWith: "",
  ntCordCutWithOther: "",
  ntDeliveryKitUsed: "",
  ntSeenAtHealthFacility: "",
  ntFacilityName: "",
  ntVisitDate: "",
  ntMedicalRecordNumber: "",
  ntVaccinationHistoryAvailable: false,
  ntDosesByHistory: "",
  ntDosesByCard: "",
  ntLastDoseDateByHistory: "",
  ntLastDoseDateByCard: "",
  ntAntenatalVisits: "",
  ntCaseResponseAvailable: false,
  ntAdditionalCases: "",
  ntAdditionalCasesCount: "",
  ntMotherVaccinatedAfterDetection: "",
  ntMotherNotVaccinatedReason: "",
};

const theme = createTheme({
  palette: {
    primary: { main: "#1769e0" },
    secondary: { main: "#1d385f" },
    background: { default: "#f4f7fb", paper: "#fff" },
    text: { primary: "#172f59", secondary: "#687a93" },
    divider: "#c9d5e8",
    error: { main: "#e73545" },
  },
  typography: {
    fontFamily: "Inter, system-ui, sans-serif",
  },
  components: {
    MuiTextField: {
      defaultProps: { fullWidth: true, size: "small" },
    },
  },
});

const fieldSx = {
  minWidth: 0,
  "& .MuiOutlinedInput-root": {
    minHeight: 40,
    bgcolor: "#fff",
    borderRadius: "3px",
  },
  "& .MuiInputLabel-root": {
    fontSize: 12,
    fontWeight: 700,
    color: "#172f59",
  },
  "& .MuiInputBase-input": {
    fontSize: 12,
    fontWeight: 600,
  },
  "& .MuiFormHelperText-root": {
    ml: 0,
    fontSize: 11,
  },
  "& .MuiInputLabel-asterisk": {
    color: "error.main",
  },
} as const;

const screeningFieldSx = {
  ...fieldSx,
  "& .MuiOutlinedInput-root": {
    ...fieldSx["& .MuiOutlinedInput-root"],
    height: 60,
  },
} as const;

const gridTwo = {
  display: "grid",
  gridTemplateColumns: {
    xs: "1fr",
    md: "repeat(2, minmax(0, 1fr))",
  },
  gap: 2,
  alignItems: "start",
} as const;

const gridThree = {
  ...gridTwo,
  gridTemplateColumns: {
    xs: "1fr",
    md: "repeat(2, minmax(0, 1fr))",
    lg: "repeat(3, minmax(0, 1fr))",
  },
} as const;

const doses = Array.from({ length: 10 }, (_, index) => String(index));

function validate(form: FormData): Errors {
  const errors: Errors = {};

  const required = (field: Field) => {
    if (
      typeof form[field] === "string" &&
      !form[field].trim()
    ) {
      errors[field] = "This field is required.";
    }
  };

  required("ntTetanusOnsetDate");
  required("ntBabyDied");

  if (form.ntBabyDied === "yes") {
    required("ntDateOfDeath");
  }

  for (const field of [
    "ntBirthPlace",
    "ntCordCutBy",
    "ntCordCutWith",
    "ntDeliveryKitUsed",
    "ntSeenAtHealthFacility",
  ] as const) {
    required(field);
  }

  if (form.ntBirthPlace === "Other") {
    required("ntBirthPlaceOther");
  }

  if (form.ntCordCutBy === "Other") {
    required("ntCordCutByOther");
  }

  if (form.ntCordCutWith === "Other") {
    required("ntCordCutWithOther");
  }

  if (form.ntSeenAtHealthFacility === "yes") {
    required("ntFacilityName");
    required("ntVisitDate");
  }

  if (form.ntVaccinationHistoryAvailable) {
    required("ntDosesByHistory");
    required("ntDosesByCard");
    required("ntAntenatalVisits");

    if (
      form.ntDosesByHistory === "0" &&
      form.ntDosesByCard === "0"
    ) {
      errors.ntDosesByCard =
        "Both dose fields cannot be 0. Enter at least one dose.";
    }
  }

  if (form.ntCaseResponseAvailable) {
    required("ntAdditionalCases");

    if (form.ntAdditionalCases === "yes") {
      required("ntAdditionalCasesCount");

      const count = Number(form.ntAdditionalCasesCount);

      if (
        form.ntAdditionalCasesCount &&
        (!Number.isInteger(count) || count < 1)
      ) {
        errors.ntAdditionalCasesCount =
          "Enter a whole number greater than 0.";
      }
    }

    required("ntMotherVaccinatedAfterDetection");

    if (form.ntMotherVaccinatedAfterDetection === "no") {
      required("ntMotherNotVaccinatedReason");
    }
  }

  return errors;
}

function Heading({
  title,
  icon,
  mandatory,
  action,
}: {
  title: string;
  icon: ReactNode;
  mandatory?: boolean;
  action?: ReactNode;
}) {
  return (
    <Paper
      variant="outlined"
      square
      sx={{ px: 2.5, py: 1.25, minHeight: 64 }}
    >
      <Stack
        direction="row"
        spacing={1.5}
        sx={{ alignItems: "center", flexWrap: "wrap" }}
      >
        <Avatar
          variant="rounded"
          sx={{
            bgcolor: "#e9eef5",
            color: "secondary.main",
          }}
        >
          {icon}
        </Avatar>

        <Typography
          component="h2"
          sx={{ flex: 1, fontWeight: 800, fontSize: 20 }}
        >
          {title}
        </Typography>

        {mandatory && (
          <Chip
            label="* Mandatory field"
            size="small"
            sx={{
              color: "error.main",
              bgcolor: "#feecef",
            }}
          />
        )}

        {action}
      </Stack>
    </Paper>
  );
}

function SectionTitle({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Typography
      sx={{
        mb: 2,
        pb: 1,
        borderBottom: 1,
        borderColor: "divider",
        fontWeight: 800,
      }}
    >
      {children}
    </Typography>
  );
}

function Question({
  id,
  label,
  value,
  onChange,
  required,
  unknown,
  error,
}: {
  id: Field;
  label: string;
  value: AnswerWithUnknown;
  onChange: (value: AnswerWithUnknown) => void;
  required?: boolean;
  unknown?: boolean;
  error?: string;
}) {
  const options = unknown
    ? (["yes", "no", "unknown"] as const)
    : (["yes", "no"] as const);

  return (
    <Box sx={{ minWidth: 0 }}>
      <FormControl
        id={`nt-field-${id}`}
        component="fieldset"
        error={Boolean(error)}
        sx={{
          width: "100%",
          minHeight: 58,
          px: 1.25,
          py: 0.75,
          border: 1,
          borderColor: error
            ? "error.main"
            : "divider",
          borderRadius: "3px",
          justifyContent: "center",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          sx={{
            alignItems: {
              xs: "stretch",
              sm: "center",
            },
            justifyContent: "space-between",
          }}
        >
          <FormLabel
            component="legend"
            required={required}
            sx={{
              fontSize: 12,
              fontWeight: 800,
              lineHeight: 1.35,
              "& .MuiFormLabel-asterisk": {
                color: "error.main",
              },
            }}
          >
            {label}
          </FormLabel>

          <Stack
            direction="row"
            spacing={0.75}
            sx={{ flexShrink: 0 }}
          >
            {options.map((option) => {
              const selected = value === option;
              const inactive =
                value !== "" && !selected;

              return (
                <Button
                  key={option}
                  type="button"
                  variant="outlined"
                  aria-pressed={selected}
                  onClick={() => onChange(option)}
                  sx={{
                    minWidth:
                      option === "unknown" ? 68 : 46,
                    height: 28,
                    px: 1,
                    fontSize: 11,
                    borderRadius: "3px",
                    bgcolor: "#fff",
                    color: selected
                      ? "primary.main"
                      : inactive
                        ? "#a8b3c5"
                        : "secondary.main",
                    borderColor: selected
                      ? "primary.main"
                      : inactive
                        ? "#d9e0eb"
                        : "#9dbbff",
                  }}
                >
                  {option[0].toUpperCase() +
                    option.slice(1)}
                </Button>
              );
            })}
          </Stack>
        </Stack>
      </FormControl>

      {error && (
        <FormHelperText error sx={{ ml: 0.5 }}>
          {error}
        </FormHelperText>
      )}
    </Box>
  );
}

function AppForm() {
  const [form, setForm] =
    useState<FormData>(initial);
  const [submitted, setSubmitted] =
    useState(false);
  const [payload, setPayload] = useState("");
  const [success, setSuccess] = useState(false);

  const age = Number(form.ntBabyAgeDays);
  const ageEntered =
    form.ntBabyAgeDays !== "";

  const ageValid =
    ageEntered &&
    Number.isInteger(age) &&
    age >= 3 &&
    age <= 28;

  const answersComplete = Boolean(
    form.ntSuckedAndCriedFirstTwoDays &&
      form.ntBodyBecameStiff &&
      form.ntAbleToSuckWhileSick,
  );

  const dateMissing =
    ageValid &&
    answersComplete &&
    !form.ntTetanusOnsetDate;

  const screeningComplete =
    ageEntered &&
    answersComplete &&
    Boolean(form.ntTetanusOnsetDate);

  const screeningPassed =
    screeningComplete &&
    ageValid &&
    form.ntSuckedAndCriedFirstTwoDays ===
      "yes" &&
    form.ntBodyBecameStiff === "yes" &&
    form.ntAbleToSuckWhileSick === "no";

  const errors = submitted
    ? validate(form)
    : {};

  function update<K extends Field>(
    field: K,
    value: FormData[K],
  ) {
    setForm((previous) => {
      const next = {
        ...previous,
        [field]: value,
      } as FormData;

      if (field === "ntBabyAgeDays") {
        const nextAge = Number(value);

        if (
          !String(value) ||
          !Number.isInteger(nextAge) ||
          nextAge < 3 ||
          nextAge > 28
        ) {
          next.ntSuckedAndCriedFirstTwoDays =
            "";
          next.ntBodyBecameStiff = "";
          next.ntAbleToSuckWhileSick = "";
        }
      }

      if (
        field === "ntBabyDied" &&
        value !== "yes"
      ) {
        next.ntDateOfDeath = "";
      }

      if (
        field === "ntBirthPlace" &&
        value !== "Other"
      ) {
        next.ntBirthPlaceOther = "";
      }

      if (
        field === "ntCordCutBy" &&
        value !== "Other"
      ) {
        next.ntCordCutByOther = "";
      }

      if (
        field === "ntCordCutWith" &&
        value !== "Other"
      ) {
        next.ntCordCutWithOther = "";
      }

      if (
        field === "ntSeenAtHealthFacility" &&
        value !== "yes"
      ) {
        next.ntFacilityName = "";
        next.ntVisitDate = "";
        next.ntMedicalRecordNumber = "";
      }

      if (
        field ===
          "ntVaccinationHistoryAvailable" &&
        value === false
      ) {
        next.ntDosesByHistory = "";
        next.ntDosesByCard = "";
        next.ntLastDoseDateByHistory = "";
        next.ntLastDoseDateByCard = "";
        next.ntAntenatalVisits = "";
      }

      if (
        field === "ntCaseResponseAvailable" &&
        value === false
      ) {
        next.ntAdditionalCases = "";
        next.ntAdditionalCasesCount = "";
        next.ntMotherVaccinatedAfterDetection =
          "";
        next.ntMotherNotVaccinatedReason =
          "";
      }

      if (
        field === "ntAdditionalCases" &&
        value !== "yes"
      ) {
        next.ntAdditionalCasesCount = "";
      }

      if (
        field ===
          "ntMotherVaccinatedAfterDetection" &&
        value !== "no"
      ) {
        next.ntMotherNotVaccinatedReason =
          "";
      }

      return next;
    });

    setPayload("");
  }

  function scrollTo(field: Field) {
    requestAnimationFrame(() => {
      const element =
        document.getElementById(
          `nt-field-${field}`,
        );

      element?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      (
        element?.querySelector(
          "input, textarea, button",
        ) as HTMLElement | null
      )?.focus({ preventScroll: true });
    });
  }

  function submit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!screeningPassed) return;

    setSubmitted(true);

    const firstError = Object.keys(
      validate(form),
    )[0] as Field | undefined;

    if (firstError) {
      scrollTo(firstError);
      return;
    }

    setPayload(
      JSON.stringify(
        {
          ntDisease: form.ntDisease,
          ntEpidCode: form.ntEpidCode,
          ntClinicalInformation: {
            ntBabyAgeDays: age,
            ntTetanusOnsetDate:
              form.ntTetanusOnsetDate,
            ntSuckedAndCriedFirstTwoDays:
              form.ntSuckedAndCriedFirstTwoDays,
            ntBodyBecameStiff:
              form.ntBodyBecameStiff,
            ntAbleToSuckWhileSick:
              form.ntAbleToSuckWhileSick,
            ntConvulsionsAfterStiffness:
              form.ntConvulsionsAfterStiffness,
            ntFeverWhenStiff:
              form.ntFeverWhenStiff,
            ntBabyDied: form.ntBabyDied,
            ntDateOfDeath:
              form.ntBabyDied === "yes"
                ? form.ntDateOfDeath
                : null,
          },
          ntInfantCare: {
            ntBirthPlace: form.ntBirthPlace,
            ntBirthPlaceOther:
              form.ntBirthPlace === "Other"
                ? form.ntBirthPlaceOther
                : null,
            ntCordCutBy: form.ntCordCutBy,
            ntCordCutByOther:
              form.ntCordCutBy === "Other"
                ? form.ntCordCutByOther
                : null,
            ntCordCutWith:
              form.ntCordCutWith,
            ntCordCutWithOther:
              form.ntCordCutWith === "Other"
                ? form.ntCordCutWithOther
                : null,
            ntDeliveryKitUsed:
              form.ntDeliveryKitUsed,
            ntSeenAtHealthFacility:
              form.ntSeenAtHealthFacility,
            ntFacilityDetails:
              form.ntSeenAtHealthFacility ===
              "yes"
                ? {
                    ntFacilityName:
                      form.ntFacilityName,
                    ntVisitDate:
                      form.ntVisitDate,
                    ntMedicalRecordNumber:
                      form.ntMedicalRecordNumber,
                  }
                : null,
          },
          ntMothersVaccinationHistory:
            form.ntVaccinationHistoryAvailable
              ? {
                  ntDosesByHistory: Number(
                    form.ntDosesByHistory,
                  ),
                  ntDosesByCard: Number(
                    form.ntDosesByCard,
                  ),
                  ntActualTotalDoses:
                    Number(
                      form.ntDosesByHistory,
                    ) +
                    Number(
                      form.ntDosesByCard,
                    ),
                  ntLastDoseDateByHistory:
                    form.ntLastDoseDateByHistory ||
                    null,
                  ntLastDoseDateByCard:
                    form.ntLastDoseDateByCard ||
                    null,
                  ntAntenatalVisits:
                    form.ntAntenatalVisits,
                }
              : null,
          ntCaseResponse:
            form.ntCaseResponseAvailable
              ? {
                  ntAdditionalCases:
                    form.ntAdditionalCases,
                  ntAdditionalCasesCount:
                    form.ntAdditionalCases ===
                    "yes"
                      ? Number(
                          form.ntAdditionalCasesCount,
                        )
                      : null,
                  ntMotherVaccinatedAfterDetection:
                    form.ntMotherVaccinatedAfterDetection,
                  ntMotherNotVaccinatedReason:
                    form.ntMotherVaccinatedAfterDetection ===
                    "no"
                      ? form.ntMotherNotVaccinatedReason
                      : null,
                }
              : null,
        },
        null,
        2,
      ),
    );

    setSuccess(true);
  }

  function text(
    field: Field,
    label: string,
    options?: {
      required?: boolean;
      type?: string;
      multiline?: boolean;
    },
  ) {
    return (
      <TextField
        key={field}
        id={`nt-field-${field}`}
        label={label}
        value={String(form[field])}
        required={options?.required}
        type={options?.type}
        multiline={options?.multiline}
        minRows={
          options?.multiline ? 2 : undefined
        }
        error={Boolean(errors[field])}
        helperText={errors[field]}
        sx={fieldSx}
        slotProps={
          options?.type === "date"
            ? {
                inputLabel: {
                  shrink: true,
                },
              }
            : undefined
        }
        onChange={(event) =>
          update(field, event.target.value)
        }
      />
    );
  }

  function select(
    field: Field,
    label: string,
    values: string[],
    other?: Field,
  ) {
    return (
      <Box key={field} sx={{ minWidth: 0 }}>
        <TextField
          id={`nt-field-${field}`}
          select
          label={label}
          required
          value={String(form[field])}
          error={Boolean(errors[field])}
          helperText={errors[field]}
          sx={fieldSx}
          onChange={(event) =>
            update(field, event.target.value)
          }
        >
          <MenuItem value="" disabled>
            Select an option
          </MenuItem>

          {values.map((value) => (
            <MenuItem
              key={value}
              value={value}
            >
              {value}
            </MenuItem>
          ))}
        </TextField>

        {other &&
          form[field] === "Other" && (
            <Box sx={{ mt: 1 }}>
              {text(
                other,
                "Please specify",
                { required: true },
              )}
            </Box>
          )}
      </Box>
    );
  }

  function question(
    field: Field,
    label: string,
    required = false,
    unknown = false,
  ) {
    return (
      <Question
        key={field}
        id={field}
        label={label}
        value={
          form[field] as AnswerWithUnknown
        }
        required={required}
        unknown={unknown}
        error={errors[field]}
        onChange={(value) =>
          update(field, value)
        }
      />
    );
  }

  function toggle(
    field:
      | "ntVaccinationHistoryAvailable"
      | "ntCaseResponseAvailable",
    label: string,
  ) {
    return (
      <Stack
        direction="row"
        spacing={0.5}
        sx={{
          alignItems: "center",
          px: 1,
          bgcolor: "#dceaff",
          borderRadius: "10px",
        }}
      >
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          {label}
        </Typography>

        <Switch
          checked={form[field]}
          onChange={(event) =>
            update(
              field,
              event.target.checked,
            )
          }
        />
      </Stack>
    );
  }

  return (
    <Container
      maxWidth="xl"
      component="main"
      sx={{ py: 2 }}
    >
      <Box
        component="form"
        noValidate
        onSubmit={submit}
      >
        <Stack spacing={1.25}>
          <Paper
            sx={{
              p: 3,
              bgcolor: "secondary.main",
              color: "#fff",
            }}
          >
            <Stack
              direction={{
                xs: "column",
                md: "row",
              }}
              spacing={2}
              sx={{
                justifyContent:
                  "space-between",
                alignItems: {
                  md: "center",
                },
              }}
            >
              <Box>
                <Typography
                  component="h1"
                  sx={{
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  Disease Selection
                </Typography>

                <Typography
                  sx={{ fontSize: 13 }}
                >
                  Select the surveillance
                  target for clinical
                  branching.
                </Typography>
              </Box>

              <TextField
                select
                aria-label="Disease"
                value={form.ntDisease}
                sx={{
                  ...fieldSx,
                  width: {
                    xs: "100%",
                    md: 440,
                  },
                }}
                onChange={(event) =>
                  update(
                    "ntDisease",
                    event.target.value,
                  )
                }
              >
                <MenuItem value="Neonatal Tetanus">
                  Neonatal Tetanus
                </MenuItem>
              </TextField>
            </Stack>
          </Paper>

          <Paper
            variant="outlined"
            sx={{ p: 2 }}
          >
            <TextField
              label="EPID code (auto-generated)"
              value={form.ntEpidCode}
              disabled
              sx={{
                ...fieldSx,
                maxWidth: 440,
              }}
            />
          </Paper>

          <Heading
            title="Clinical Information"
            icon={
              <AssignmentOutlinedIcon />
            }
            mandatory
          />

          <Paper
            variant="outlined"
            sx={{
              p: { xs: 2, sm: 3 },
            }}
          >
            <SectionTitle>
              Case Definition
            </SectionTitle>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  lg: "repeat(6, minmax(0, 1fr))",
                },
                gap: 2,
                alignItems: "start",
              }}
            >
              <Box
                sx={{
                  minWidth: 0,
                  gridColumn: {
                    lg: "span 2",
                  },
                }}
              >
                <TextField
                  id="nt-field-ntBabyAgeDays"
                  label="1. Baby's age when he/she became sick"
                  required
                  value={
                    form.ntBabyAgeDays
                  }
                  error={
                    ageEntered &&
                    !ageValid
                  }
                  helperText={
                    ageEntered &&
                    !ageValid
                      ? "Age must be between 3 and 28 days."
                      : undefined
                  }
                  sx={
                    screeningFieldSx
                  }
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                    htmlInput: {
                      inputMode:
                        "numeric",
                      maxLength: 2,
                    },
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          DAYS
                        </InputAdornment>
                      ),
                    },
                  }}
                  onChange={(
                    event,
                  ) =>
                    update(
                      "ntBabyAgeDays",
                      event.target.value
                        .replace(
                          /\D/g,
                          "",
                        )
                        .slice(0, 2),
                    )
                  }
                />
              </Box>

              <Box
                sx={{
                  minWidth: 0,
                  gridColumn: {
                    lg: "span 2",
                  },
                }}
              >
                <TextField
                  id="nt-field-ntTetanusOnsetDate"
                  label="Date of tetanus onset"
                  type="date"
                  required
                  value={
                    form.ntTetanusOnsetDate
                  }
                  error={
                    dateMissing ||
                    Boolean(
                      errors.ntTetanusOnsetDate,
                    )
                  }
                  helperText={
                    errors.ntTetanusOnsetDate ??
                    (dateMissing
                      ? "This field is required."
                      : undefined)
                  }
                  sx={
                    screeningFieldSx
                  }
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                  onChange={(
                    event,
                  ) =>
                    update(
                      "ntTetanusOnsetDate",
                      event.target.value,
                    )
                  }
                />
              </Box>

              <Box
                sx={{
                  gridColumn: {
                    lg: "span 2",
                  },
                }}
              >
                {question(
                  "ntSuckedAndCriedFirstTwoDays",
                  "2. Able to suck milk and cry during first 2 days of life?",
                  true,
                )}
              </Box>

              <Box
                sx={{
                  gridColumn: {
                    lg: "span 3",
                  },
                }}
              >
                {question(
                  "ntBodyBecameStiff",
                  "3. Did the baby's entire body become stiff when sick?",
                  true,
                )}
              </Box>

              <Box
                sx={{
                  gridColumn: {
                    lg: "span 3",
                  },
                }}
              >
                {question(
                  "ntAbleToSuckWhileSick",
                  "4. Was the baby able to suck milk while sick?",
                  true,
                )}
              </Box>
            </Box>

            {!screeningPassed && (
              <Alert
                severity={
                  screeningComplete
                    ? "error"
                    : "info"
                }
                sx={{ mt: 2 }}
              >
                {screeningComplete
                  ? "The clinical case definition is not met. No more information is required."
                  : "Enter an age from 3–28 days, the date of tetanus onset, and answers to all three screening questions to continue."}
              </Alert>
            )}

            {screeningPassed && (
              <Box sx={{ mt: 3 }}>
                <SectionTitle>
                  Clinical Details
                </SectionTitle>

                <Box sx={gridTwo}>
                  {question(
                    "ntConvulsionsAfterStiffness",
                    "Did the baby have convulsions after becoming stiff?",
                  )}

                  {question(
                    "ntFeverWhenStiff",
                    "Did the baby have fever when stiff?",
                  )}

                  {question(
                    "ntBabyDied",
                    "Did the baby die?",
                    true,
                  )}

                  {form.ntBabyDied ===
                    "yes" &&
                    text(
                      "ntDateOfDeath",
                      "Date of death",
                      {
                        required: true,
                        type: "date",
                      },
                    )}
                </Box>
              </Box>
            )}
          </Paper>

          {screeningPassed && (
            <>
              <Heading
                title="Infant Care"
                icon={
                  <HomeOutlinedIcon />
                }
                mandatory
              />

              <Paper
                variant="outlined"
                sx={{
                  p: {
                    xs: 2,
                    sm: 3,
                  },
                }}
              >
                <Box
                  sx={gridThree}
                >
                  {select(
                    "ntBirthPlace",
                    "Where was the baby born?",
                    [
                      "Hospital/clinic",
                      "Home",
                      "Other",
                    ],
                    "ntBirthPlaceOther",
                  )}

                  {select(
                    "ntCordCutBy",
                    "Who cut the umbilical cord?",
                    [
                      "Doctor",
                      "Nurse",
                      "FWV",
                      "Dai",
                      "Relative/friend",
                      "Other",
                    ],
                    "ntCordCutByOther",
                  )}

                  {select(
                    "ntCordCutWith",
                    "What was used to cut the cord?",
                    [
                      "Wood",
                      "Shaving blade",
                      "Sterile blade",
                      "Other",
                    ],
                    "ntCordCutWithOther",
                  )}
                </Box>

                <Box
                  sx={{ mt: 2.5 }}
                >
                  <SectionTitle>
                    Delivery and facility
                    contact
                  </SectionTitle>
                </Box>

                <Box sx={gridTwo}>
                  {question(
                    "ntDeliveryKitUsed",
                    "Was a delivery kit used to deliver the baby?",
                    true,
                    true,
                  )}

                  {question(
                    "ntSeenAtHealthFacility",
                    "Was the child seen at a health facility?",
                    true,
                    true,
                  )}
                </Box>

                {form.ntSeenAtHealthFacility ===
                  "yes" && (
                  <Paper
                    variant="outlined"
                    sx={{
                      mt: 2,
                      p: 2,
                      bgcolor:
                        "#f3f7ff",
                      borderColor:
                        "primary.light",
                    }}
                  >
                    <Typography
                      sx={{
                        mb: 2,
                        fontWeight:
                          800,
                      }}
                    >
                      Health-facility
                      details
                    </Typography>

                    <Box
                      sx={gridThree}
                    >
                      {text(
                        "ntFacilityName",
                        "Facility name",
                        {
                          required:
                            true,
                        },
                      )}

                      {text(
                        "ntVisitDate",
                        "Date of visit / admission",
                        {
                          required:
                            true,
                          type: "date",
                        },
                      )}

                      {text(
                        "ntMedicalRecordNumber",
                        "Medical record #",
                      )}
                    </Box>
                  </Paper>
                )}
              </Paper>

              <Heading
                title="Mother's Vaccination History"
                icon={
                  <VaccinesOutlinedIcon />
                }
                action={toggle(
                  "ntVaccinationHistoryAvailable",
                  "Vaccination history available?",
                )}
              />

              {form.ntVaccinationHistoryAvailable && (
                <Paper
                  variant="outlined"
                  sx={{
                    p: {
                      xs: 2,
                      sm: 3,
                    },
                  }}
                >
                  <Typography
                    sx={{
                      mb: 2,
                      fontWeight:
                        800,
                    }}
                  >
                    Valid TT/Td doses
                    received
                  </Typography>

                  <Box
                    sx={gridThree}
                  >
                    {select(
                      "ntDosesByHistory",
                      "Number of doses by history",
                      doses,
                    )}

                    {select(
                      "ntDosesByCard",
                      "Number of doses by card",
                      doses,
                    )}

                    <TextField
                      label="Actual total number of doses"
                      disabled
                      value={
                        Number(
                          form.ntDosesByHistory ||
                            0,
                        ) +
                        Number(
                          form.ntDosesByCard ||
                            0,
                        )
                      }
                      helperText="Calculated automatically"
                      sx={fieldSx}
                    />

                    {text(
                      "ntLastDoseDateByHistory",
                      "Last valid dose date by history",
                      {
                        type: "date",
                      },
                    )}

                    {text(
                      "ntLastDoseDateByCard",
                      "Last valid dose date by card",
                      {
                        type: "date",
                      },
                    )}

                    {select(
                      "ntAntenatalVisits",
                      "Antenatal checkup visits",
                      [
                        ...doses,
                        "10+",
                      ],
                    )}
                  </Box>
                </Paper>
              )}

              <Heading
                title="Case Response"
                icon={
                  <FactCheckOutlinedIcon />
                }
                action={toggle(
                  "ntCaseResponseAvailable",
                  "Response info available?",
                )}
              />

              {form.ntCaseResponseAvailable && (
                <Paper
                  variant="outlined"
                  sx={{
                    p: {
                      xs: 2,
                      sm: 3,
                    },
                  }}
                >
                  <Stack
                    spacing={2}
                  >
                    {question(
                      "ntAdditionalCases",
                      "Additional NT cases (alive or dead) identified in the past 6 months?",
                      true,
                    )}

                    {form.ntAdditionalCases ===
                      "yes" && (
                      <Box
                        sx={{
                          width: {
                            xs: "100%",
                            md: "50%",
                          },
                        }}
                      >
                        <TextField
                          id="nt-field-ntAdditionalCasesCount"
                          label="How many additional cases?"
                          required
                          value={
                            form.ntAdditionalCasesCount
                          }
                          error={Boolean(
                            errors.ntAdditionalCasesCount,
                          )}
                          helperText={
                            errors.ntAdditionalCasesCount
                          }
                          sx={
                            fieldSx
                          }
                          slotProps={{
                            htmlInput:
                              {
                                inputMode:
                                  "numeric",
                                maxLength: 3,
                              },
                          }}
                          onChange={(
                            event,
                          ) =>
                            update(
                              "ntAdditionalCasesCount",
                              event.target.value
                                .replace(
                                  /\D/g,
                                  "",
                                )
                                .slice(
                                  0,
                                  3,
                                ),
                            )
                          }
                        />
                      </Box>
                    )}

                    {question(
                      "ntMotherVaccinatedAfterDetection",
                      "Was the mother given TT/Td vaccine after detection of NT in her baby?",
                      true,
                    )}

                    {form.ntMotherVaccinatedAfterDetection ===
                      "no" &&
                      text(
                        "ntMotherNotVaccinatedReason",
                        "Why was the mother not vaccinated?",
                        {
                          required:
                            true,
                          multiline:
                            true,
                        },
                      )}
                  </Stack>
                </Paper>
              )}

              <Stack
                direction={{
                  xs: "column-reverse",
                  sm: "row",
                }}
                spacing={1.5}
                sx={{
                  py: 2,
                  justifyContent:
                    "flex-end",
                }}
              >
                <Button
                  type="button"
                  variant="outlined"
                  startIcon={
                    <RestartAltOutlinedIcon />
                  }
                  onClick={() => {
                    setForm({
                      ...initial,
                    });
                    setSubmitted(
                      false,
                    );
                    setPayload(
                      "",
                    );
                    setSuccess(
                      false,
                    );
                  }}
                >
                  Reset
                </Button>

                <Button
                  type="submit"
                  variant="contained"
                  startIcon={
                    <SendOutlinedIcon />
                  }
                >
                  Submit case
                </Button>
              </Stack>

              {payload && (
                <Paper
                  sx={{
                    p: 2.5,
                    color:
                      "#dce9ff",
                    bgcolor:
                      "#12233c",
                  }}
                >
                  <Typography
                    sx={{
                      mb: 1,
                      fontWeight:
                        800,
                    }}
                  >
                    Frontend payload
                    preview
                  </Typography>

                  <Box
                    component="pre"
                    sx={{
                      m: 0,
                      overflowX:
                        "auto",
                      whiteSpace:
                        "pre-wrap",
                      fontSize: 12,
                    }}
                  >
                    {payload}
                  </Box>
                </Paper>
              )}
            </>
          )}
        </Stack>
      </Box>

      <Snackbar
        open={success}
        autoHideDuration={4000}
        onClose={() =>
          setSuccess(false)
        }
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() =>
            setSuccess(false)
          }
        >
          Validation passed. The
          frontend payload is ready.
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppForm />
    </ThemeProvider>
  );
}