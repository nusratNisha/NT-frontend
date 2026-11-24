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

type NtYesNo = "yes" | "no" | "";
type NtTriAnswer = NtYesNo | "unknown";

interface NtFormData {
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

type NtErrors = Partial<Record<keyof NtFormData, string>>;

const ntInitialValues: NtFormData = {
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

const ntDoseOptions = Array.from(
  { length: 10 },
  (_, ntIndex) => String(ntIndex),
);

const ntTheme = createTheme({
  palette: {
    primary: { main: "#1769e0" },
    secondary: { main: "#1d385f" },
    background: { default: "#f4f7fb", paper: "#ffffff" },
    text: { primary: "#172f59", secondary: "#687a93" },
    divider: "#c9d5e8",
    error: { main: "#e73545" },
  },
  typography: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiTextField: {
      defaultProps: { fullWidth: true, size: "small" },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: { borderRadius: 4 },
      },
    },
  },
});

const ntFieldSx = {
  minWidth: 0,
  "& .MuiOutlinedInput-root": {
    minHeight: 40,
    borderRadius: "3px",
    bgcolor: "#fff",
  },
  "& .MuiInputLabel-root": {
    fontSize: 12,
    fontWeight: 700,
    color: "#687a93",
  },
  "& .MuiInputBase-input": {
    fontSize: 12,
    fontWeight: 600,
  },
  "& .MuiSelect-select": {
    fontSize: "12px !important",
    fontWeight: 600,
  },
  "& .MuiFormHelperText-root": {
    ml: 0,
    mt: 0.5,
    fontSize: 11,
    lineHeight: 1.3,
  },
  "& .MuiInputLabel-asterisk": {
    color: "error.main",
  },
} as const;

const ntGridTwoSx = {
  display: "grid",
  gridTemplateColumns: {
    xs: "minmax(0, 1fr)",
    md: "repeat(2, minmax(0, 1fr))",
  },
  gap: 2,
  alignItems: "start",
} as const;

const ntGridThreeSx = {
  display: "grid",
  gridTemplateColumns: {
    xs: "minmax(0, 1fr)",
    md: "repeat(2, minmax(0, 1fr))",
    lg: "repeat(3, minmax(0, 1fr))",
  },
  gap: 2,
  alignItems: "start",
} as const;

function NtHeading({
  ntTitle,
  ntIcon,
  ntMandatory = false,
  ntAction,
}: {
  ntTitle: string;
  ntIcon: ReactNode;
  ntMandatory?: boolean;
  ntAction?: ReactNode;
}) {
  return (
    <Paper
      variant="outlined"
      square
      sx={{
        width: "100%",
        minHeight: 64,
        px: { xs: 2, sm: 2.75 },
        py: 1.25,
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "40px minmax(0, 1fr)",
            sm: "40px minmax(0, 1fr) auto",
          },
          alignItems: "center",
          columnGap: 1.5,
          rowGap: 1,
        }}
      >
        <Avatar
          variant="rounded"
          sx={{
            width: 40,
            height: 40,
            bgcolor: "#e9eef5",
            color: "secondary.main",
          }}
        >
          {ntIcon}
        </Avatar>

        <Typography
          component="h2"
          sx={{
            minWidth: 0,
            fontSize: { xs: 17, sm: 20 },
            fontWeight: 800,
            color: "secondary.main",
          }}
        >
          {ntTitle}
        </Typography>

        {(ntMandatory || ntAction) && (
          <Box
            sx={{
              gridColumn: { xs: "1 / -1", sm: "3" },
              justifySelf: "end",
              display: "flex",
              alignItems: "center",
            }}
          >
            {ntMandatory && (
              <Chip
                label="* Mandatory field"
                size="small"
                sx={{
                  color: "error.main",
                  bgcolor: "#feecef",
                  fontSize: 12,
                }}
              />
            )}
            {ntAction}
          </Box>
        )}
      </Box>
    </Paper>
  );
}

function NtSectionTitle({ ntChildren }: { ntChildren: ReactNode }) {
  return (
    <Typography
      sx={{
        mb: 2,
        pb: 1,
        borderBottom: 1,
        borderColor: "divider",
        fontSize: 15,
        fontWeight: 800,
        color: "secondary.main",
      }}
    >
      {ntChildren}
    </Typography>
  );
}

function NtToggle({
  ntLabel,
  ntChecked,
  ntOnChange,
}: {
  ntLabel: string;
  ntChecked: boolean;
  ntOnChange: (ntChecked: boolean) => void;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 0.75,
        px: 1.25,
        minHeight: 28,
        bgcolor: "#dceaff",
        borderRadius: "10px",
      }}
    >
      <Typography
        sx={{
          fontSize: 11,
          fontWeight: 700,
          color: "text.primary",
          whiteSpace: "nowrap",
        }}
      >
        {ntLabel}
      </Typography>

      <Switch
        checked={ntChecked}
        onChange={(ntEvent) => ntOnChange(ntEvent.target.checked)}
        inputProps={{ "aria-label": ntLabel }}
        sx={{
          width: 34,
          height: 20,
          p: 0,
          "& .MuiSwitch-switchBase": {
            p: "2px",
            "&.Mui-checked": {
              transform: "translateX(14px)",
              color: "#fff",
              "& + .MuiSwitch-track": {
                bgcolor: "#1769e0",
                opacity: 1,
              },
            },
          },
          "& .MuiSwitch-thumb": {
            width: 16,
            height: 16,
            boxShadow: "none",
          },
          "& .MuiSwitch-track": {
            bgcolor: "#9caabd",
            opacity: 1,
            borderRadius: "10px",
          },
        }}
      />
    </Box>
  );
}

function NtAnswerButtons({
  ntValue,
  ntOptions,
  ntOnChange,
}: {
  ntValue: NtTriAnswer;
  ntOptions: readonly NtTriAnswer[];
  ntOnChange: (ntValue: NtTriAnswer) => void;
}) {
  return (
    <Stack
      direction="row"
      spacing={0.75}
      sx={{
        flexShrink: 0,
        width: { xs: "100%", sm: "auto" },
      }}
    >
      {ntOptions.map((ntOption) => {
        const ntSelected = ntValue === ntOption;
        const ntInactive = ntValue !== "" && !ntSelected;

        return (
          <Button
            key={ntOption}
            type="button"
            variant="outlined"
            aria-pressed={ntSelected}
            onClick={() => ntOnChange(ntOption)}
            sx={{
              minWidth: ntOption === "unknown" ? 68 : 46,
              height: 28,
              minHeight: 28,
              px: 1,
              py: 0,
              flex: { xs: 1, sm: "initial" },
              fontSize: 11,
              lineHeight: 1,
              borderRadius: "3px",
              bgcolor: "#fff",
              color: ntSelected
                ? "primary.main"
                : ntInactive
                  ? "#a8b3c5"
                  : "secondary.main",
              borderColor: ntSelected
                ? "primary.main"
                : ntInactive
                  ? "#d9e0eb"
                  : "#9dbbff",
              borderWidth: ntSelected ? 2 : 1,
              "&:hover": {
                bgcolor: "#f7faff",
                color: "primary.main",
                borderColor: "primary.main",
                borderWidth: ntSelected ? 2 : 1,
              },
            }}
          >
            {ntOption === "unknown"
              ? "Unknown"
              : ntOption === "yes"
                ? "Yes"
                : "No"}
          </Button>
        );
      })}
    </Stack>
  );
}

function NtQuestion({
  ntId,
  ntLabel,
  ntValue,
  ntOnChange,
  ntError,
  ntRequired = false,
  ntUnknown = false,
}: {
  ntId: keyof NtFormData;
  ntLabel: string;
  ntValue: NtTriAnswer;
  ntOnChange: (ntValue: NtTriAnswer) => void;
  ntError?: string;
  ntRequired?: boolean;
  ntUnknown?: boolean;
}) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <FormControl
        component="fieldset"
        id={`nt-field-${ntId}`}
        error={Boolean(ntError)}
        sx={{
          width: "100%",
          minHeight: 58,
          px: 1.25,
          py: 0.75,
          border: 1,
          borderColor: ntError ? "error.main" : "divider",
          borderRadius: "3px",
          justifyContent: "center",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          sx={{
            alignItems: { xs: "stretch", sm: "center" },
            justifyContent: "space-between",
          }}
        >
          <FormLabel
            component="legend"
            required={ntRequired}
            sx={{
              color: ntError ? "error.main" : "text.primary",
              fontSize: 12,
              fontWeight: 800,
              lineHeight: 1.35,
              "& .MuiFormLabel-asterisk": { color: "error.main" },
            }}
          >
            {ntLabel}
          </FormLabel>

          <NtAnswerButtons
            ntValue={ntValue}
            ntOptions={
              ntUnknown
                ? (["yes", "no", "unknown"] as const)
                : (["yes", "no"] as const)
            }
            ntOnChange={ntOnChange}
          />
        </Stack>
      </FormControl>

      {ntError && (
        <FormHelperText
          error
          sx={{ ml: 0.5, mt: 0.5, fontSize: 11, lineHeight: 1.3 }}
        >
          {ntError}
        </FormHelperText>
      )}
    </Box>
  );
}

function NtForm() {
  const [ntForm, setNtForm] = useState<NtFormData>(ntInitialValues);
  const [ntSubmitted, setNtSubmitted] = useState(false);
  const [ntPayload, setNtPayload] = useState("");
  const [ntShowSuccess, setNtShowSuccess] = useState(false);

  const ntAge = Number(ntForm.ntBabyAgeDays);
  const ntAgeEntered = ntForm.ntBabyAgeDays !== "";
  const ntAgeValid =
    ntAgeEntered &&
    Number.isInteger(ntAge) &&
    ntAge >= 3 &&
    ntAge <= 28;

  const ntScreeningComplete =
    ntAgeEntered &&
    ntForm.ntSuckedAndCriedFirstTwoDays !== "" &&
    ntForm.ntBodyBecameStiff !== "" &&
    ntForm.ntAbleToSuckWhileSick !== "";

  const ntScreeningPassed =
    ntAgeValid &&
    ntForm.ntSuckedAndCriedFirstTwoDays === "yes" &&
    ntForm.ntBodyBecameStiff === "yes" &&
    ntForm.ntAbleToSuckWhileSick === "no";

  const ntScreeningFailed =
    ntScreeningComplete && !ntScreeningPassed;

  const ntUpdate = <K extends keyof NtFormData>(
    ntField: K,
    ntValue: NtFormData[K],
  ) => {
    setNtForm((ntPrevious) => {
      const ntNext: NtFormData = {
        ...ntPrevious,
        [ntField]: ntValue,
      };

      if (ntField === "ntBabyAgeDays") {
        const ntNextAgeText = String(ntValue);
        const ntNextAge = Number(ntNextAgeText);

        if (
          ntNextAgeText === "" ||
          !Number.isInteger(ntNextAge) ||
          ntNextAge < 3 ||
          ntNextAge > 28
        ) {
          ntNext.ntSuckedAndCriedFirstTwoDays = "";
          ntNext.ntBodyBecameStiff = "";
          ntNext.ntAbleToSuckWhileSick = "";
        }
      }

      if (ntField === "ntBabyDied" && ntValue !== "yes") {
        ntNext.ntDateOfDeath = "";
      }

      if (ntField === "ntBirthPlace" && ntValue !== "Other") {
        ntNext.ntBirthPlaceOther = "";
      }

      if (ntField === "ntCordCutBy" && ntValue !== "Other") {
        ntNext.ntCordCutByOther = "";
      }

      if (ntField === "ntCordCutWith" && ntValue !== "Other") {
        ntNext.ntCordCutWithOther = "";
      }

      if (ntField === "ntSeenAtHealthFacility" && ntValue !== "yes") {
        ntNext.ntFacilityName = "";
        ntNext.ntVisitDate = "";
        ntNext.ntMedicalRecordNumber = "";
      }

      if (
        ntField === "ntVaccinationHistoryAvailable" &&
        ntValue === false
      ) {
        ntNext.ntDosesByHistory = "";
        ntNext.ntDosesByCard = "";
        ntNext.ntLastDoseDateByHistory = "";
        ntNext.ntLastDoseDateByCard = "";
        ntNext.ntAntenatalVisits = "";
      }

      if (ntField === "ntCaseResponseAvailable" && ntValue === false) {
        ntNext.ntAdditionalCases = "";
        ntNext.ntAdditionalCasesCount = "";
        ntNext.ntMotherVaccinatedAfterDetection = "";
        ntNext.ntMotherNotVaccinatedReason = "";
      }

      if (ntField === "ntAdditionalCases" && ntValue !== "yes") {
        ntNext.ntAdditionalCasesCount = "";
      }

      if (
        ntField === "ntMotherVaccinatedAfterDetection" &&
        ntValue !== "no"
      ) {
        ntNext.ntMotherNotVaccinatedReason = "";
      }

      return ntNext;
    });

    setNtPayload("");
  };

  const ntValidate = (): NtErrors => {
    const ntErrors: NtErrors = {};

    const ntRequired = (ntField: keyof NtFormData) => {
      const ntValue = ntForm[ntField];

      if (typeof ntValue === "string" && ntValue.trim() === "") {
        ntErrors[ntField] = "This field is required.";
      }
    };

    ntRequired("ntTetanusOnsetDate");
    ntRequired("ntBabyDied");

    if (ntForm.ntBabyDied === "yes") {
      ntRequired("ntDateOfDeath");
    }

    ntRequired("ntBirthPlace");
    ntRequired("ntCordCutBy");
    ntRequired("ntCordCutWith");
    ntRequired("ntDeliveryKitUsed");
    ntRequired("ntSeenAtHealthFacility");

    if (ntForm.ntBirthPlace === "Other") {
      ntRequired("ntBirthPlaceOther");
    }

    if (ntForm.ntCordCutBy === "Other") {
      ntRequired("ntCordCutByOther");
    }

    if (ntForm.ntCordCutWith === "Other") {
      ntRequired("ntCordCutWithOther");
    }

    if (ntForm.ntSeenAtHealthFacility === "yes") {
      ntRequired("ntFacilityName");
      ntRequired("ntVisitDate");
    }

    if (ntForm.ntVaccinationHistoryAvailable) {
      ntRequired("ntDosesByHistory");
      ntRequired("ntDosesByCard");
      ntRequired("ntAntenatalVisits");

      if (
        ntForm.ntDosesByHistory === "0" &&
        ntForm.ntDosesByCard === "0"
      ) {
        ntErrors.ntDosesByCard =
          "Both dose fields cannot be 0. Enter at least one dose.";
      }
    }

    if (ntForm.ntCaseResponseAvailable) {
      ntRequired("ntAdditionalCases");

      if (ntForm.ntAdditionalCases === "yes") {
        ntRequired("ntAdditionalCasesCount");

        const ntCount = Number(ntForm.ntAdditionalCasesCount);
        if (
          ntForm.ntAdditionalCasesCount !== "" &&
          (!Number.isInteger(ntCount) || ntCount < 1)
        ) {
          ntErrors.ntAdditionalCasesCount =
            "Enter a whole number greater than 0.";
        }
      }

      ntRequired("ntMotherVaccinatedAfterDetection");

      if (ntForm.ntMotherVaccinatedAfterDetection === "no") {
        ntRequired("ntMotherNotVaccinatedReason");
      }
    }

    return ntErrors;
  };

  const ntErrors = ntSubmitted ? ntValidate() : {};

  const ntScrollToField = (ntField: keyof NtFormData) => {
    window.requestAnimationFrame(() => {
      const ntElement = document.getElementById(`nt-field-${ntField}`);

      ntElement?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      const ntFocusable = ntElement?.matches(
        "input, textarea, button",
      )
        ? (ntElement as HTMLElement)
        : ntElement?.querySelector<HTMLElement>(
            "input, textarea, button, [tabindex='0']",
          );

      ntFocusable?.focus({ preventScroll: true });
    });
  };

  const ntSubmit = (ntEvent: FormEvent<HTMLFormElement>) => {
    ntEvent.preventDefault();

    if (!ntScreeningPassed) {
      ntScrollToField("ntBabyAgeDays");
      return;
    }

    setNtSubmitted(true);

    const ntNextErrors = ntValidate();
    const ntFirstError = Object.keys(ntNextErrors)[0] as
      | keyof NtFormData
      | undefined;

    if (ntFirstError) {
      ntScrollToField(ntFirstError);
      return;
    }

    const ntTotalDoses =
      Number(ntForm.ntDosesByHistory || 0) +
      Number(ntForm.ntDosesByCard || 0);

    const ntResult = {
      ntDisease: ntForm.ntDisease,
      ntEpidCode: ntForm.ntEpidCode,
      ntClinicalInformation: {
        ntBabyAgeDays: Number(ntForm.ntBabyAgeDays),
        ntTetanusOnsetDate: ntForm.ntTetanusOnsetDate,
        ntSuckedAndCriedFirstTwoDays:
          ntForm.ntSuckedAndCriedFirstTwoDays,
        ntBodyBecameStiff: ntForm.ntBodyBecameStiff,
        ntAbleToSuckWhileSick: ntForm.ntAbleToSuckWhileSick,
        ntConvulsionsAfterStiffness:
          ntForm.ntConvulsionsAfterStiffness,
        ntFeverWhenStiff: ntForm.ntFeverWhenStiff,
        ntBabyDied: ntForm.ntBabyDied,
        ntDateOfDeath:
          ntForm.ntBabyDied === "yes"
            ? ntForm.ntDateOfDeath
            : null,
      },
      ntInfantCare: {
        ntBirthPlace: ntForm.ntBirthPlace,
        ntBirthPlaceOther:
          ntForm.ntBirthPlace === "Other"
            ? ntForm.ntBirthPlaceOther
            : null,
        ntCordCutBy: ntForm.ntCordCutBy,
        ntCordCutByOther:
          ntForm.ntCordCutBy === "Other"
            ? ntForm.ntCordCutByOther
            : null,
        ntCordCutWith: ntForm.ntCordCutWith,
        ntCordCutWithOther:
          ntForm.ntCordCutWith === "Other"
            ? ntForm.ntCordCutWithOther
            : null,
        ntDeliveryKitUsed: ntForm.ntDeliveryKitUsed,
        ntSeenAtHealthFacility: ntForm.ntSeenAtHealthFacility,
        ntFacilityDetails:
          ntForm.ntSeenAtHealthFacility === "yes"
            ? {
                ntFacilityName: ntForm.ntFacilityName,
                ntVisitDate: ntForm.ntVisitDate,
                ntMedicalRecordNumber:
                  ntForm.ntMedicalRecordNumber,
              }
            : null,
      },
      ntMothersVaccinationHistory:
        ntForm.ntVaccinationHistoryAvailable
          ? {
              ntDosesByHistory: Number(ntForm.ntDosesByHistory),
              ntDosesByCard: Number(ntForm.ntDosesByCard),
              ntActualTotalDoses: ntTotalDoses,
              ntLastDoseDateByHistory:
                ntForm.ntLastDoseDateByHistory || null,
              ntLastDoseDateByCard:
                ntForm.ntLastDoseDateByCard || null,
              ntAntenatalVisits: ntForm.ntAntenatalVisits,
            }
          : null,
      ntCaseResponse: ntForm.ntCaseResponseAvailable
        ? {
            ntAdditionalCases: ntForm.ntAdditionalCases,
            ntAdditionalCasesCount:
              ntForm.ntAdditionalCases === "yes"
                ? Number(ntForm.ntAdditionalCasesCount)
                : null,
            ntMotherVaccinatedAfterDetection:
              ntForm.ntMotherVaccinatedAfterDetection,
            ntMotherNotVaccinatedReason:
              ntForm.ntMotherVaccinatedAfterDetection === "no"
                ? ntForm.ntMotherNotVaccinatedReason
                : null,
          }
        : null,
    };

    setNtPayload(JSON.stringify(ntResult, null, 2));
    setNtShowSuccess(true);
  };

  const ntReset = () => {
    setNtForm({ ...ntInitialValues });
    setNtSubmitted(false);
    setNtPayload("");
    setNtShowSuccess(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const ntSelect = (
    ntField: keyof NtFormData,
    ntOtherField: keyof NtFormData,
    ntLabel: string,
    ntOptions: string[],
    ntPlaceholder: string,
  ) => (
    <Box key={ntField} sx={{ minWidth: 0 }}>
      <TextField
        id={`nt-field-${ntField}`}
        select
        label={ntLabel}
        required
        value={String(ntForm[ntField])}
        error={Boolean(ntErrors[ntField])}
        helperText={ntErrors[ntField]}
        sx={ntFieldSx}
        onChange={(ntEvent) =>
          ntUpdate(ntField, ntEvent.target.value)
        }
      >
        <MenuItem value="" disabled sx={{ fontSize: 12 }}>
          {ntPlaceholder}
        </MenuItem>
        {ntOptions.map((ntOption) => (
          <MenuItem
            key={ntOption}
            value={ntOption}
            sx={{ fontSize: 12 }}
          >
            {ntOption}
          </MenuItem>
        ))}
      </TextField>

      {ntForm[ntField] === "Other" && (
        <TextField
          id={`nt-field-${ntOtherField}`}
          label="Please specify"
          required
          value={String(ntForm[ntOtherField])}
          error={Boolean(ntErrors[ntOtherField])}
          helperText={ntErrors[ntOtherField]}
          sx={{ ...ntFieldSx, mt: 1 }}
          onChange={(ntEvent) =>
            ntUpdate(ntOtherField, ntEvent.target.value)
          }
        />
      )}
    </Box>
  );

  return (
    <Container
      maxWidth="xl"
      component="main"
      sx={{ py: { xs: 1.5, sm: 2.5 } }}
    >
      <Box component="form" noValidate onSubmit={ntSubmit}>
        <Stack spacing={1.25}>
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              color: "#fff",
              bgcolor: "secondary.main",
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              sx={{
                alignItems: { md: "center" },
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography
                  component="h1"
                  sx={{ fontSize: 24, fontWeight: 800 }}
                >
                  Disease Selection
                </Typography>
                <Typography sx={{ mt: 0.5, fontSize: 13 }}>
                  Select the surveillance target for clinical branching.
                </Typography>
              </Box>

              <TextField
                select
                aria-label="Disease"
                value={ntForm.ntDisease}
                sx={{
                  width: { xs: "100%", md: 440 },
                  ...ntFieldSx,
                }}
                onChange={(ntEvent) =>
                  ntUpdate("ntDisease", ntEvent.target.value)
                }
              >
                <MenuItem value="Neonatal Tetanus">
                  Neonatal Tetanus
                </MenuItem>
              </TextField>
            </Stack>
          </Paper>

          <Paper variant="outlined" sx={{ p: { xs: 2, sm: 2.5 } }}>
            <TextField
              label="EPID code (auto-generated)"
              value={ntForm.ntEpidCode}
              disabled
              sx={{ ...ntFieldSx, maxWidth: 440 }}
            />
          </Paper>

          <Stack spacing={1}>
            <NtHeading
              ntIcon={<AssignmentOutlinedIcon />}
              ntTitle="Clinical Information"
              ntMandatory
            />

            <Paper
              variant="outlined"
              sx={{ p: { xs: 2, sm: 3 } }}
            >
              <NtSectionTitle ntChildren="Case Definition" />

              <Box sx={ntGridTwoSx}>
                <TextField
                  id="nt-field-ntBabyAgeDays"
                  label="1. Baby's age when he/she became sick"
                  required
                  value={ntForm.ntBabyAgeDays}
                  error={ntAgeEntered && !ntAgeValid}
                  helperText={
                    ntAgeEntered && !ntAgeValid
                      ? "Age must be between 3 and 28 days."
                      : " "
                  }
                  sx={ntFieldSx}
                  slotProps={{
                    htmlInput: {
                      inputMode: "numeric",
                      maxLength: 2,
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
                  onChange={(ntEvent) =>
                    ntUpdate(
                      "ntBabyAgeDays",
                      ntEvent.target.value
                        .replace(/\D/g, "")
                        .slice(0, 2),
                    )
                  }
                />

                <TextField
                  id="nt-field-ntTetanusOnsetDate"
                  label="Date of tetanus onset"
                  type="date"
                  required
                  value={ntForm.ntTetanusOnsetDate}
                  error={Boolean(ntErrors.ntTetanusOnsetDate)}
                  helperText={ntErrors.ntTetanusOnsetDate ?? " "}
                  sx={ntFieldSx}
                  slotProps={{ inputLabel: { shrink: true } }}
                  onChange={(ntEvent) =>
                    ntUpdate(
                      "ntTetanusOnsetDate",
                      ntEvent.target.value,
                    )
                  }
                />

                <NtQuestion
                  ntId="ntSuckedAndCriedFirstTwoDays"
                  ntLabel="2. Able to suck milk and cry during first 2 days of life?"
                  ntValue={ntForm.ntSuckedAndCriedFirstTwoDays}
                  ntRequired
                  ntOnChange={(ntValue) =>
                    ntUpdate(
                      "ntSuckedAndCriedFirstTwoDays",
                      ntValue as NtYesNo,
                    )
                  }
                />

                <NtQuestion
                  ntId="ntBodyBecameStiff"
                  ntLabel="3. Did the baby's entire body become stiff when sick?"
                  ntValue={ntForm.ntBodyBecameStiff}
                  ntRequired
                  ntOnChange={(ntValue) =>
                    ntUpdate("ntBodyBecameStiff", ntValue as NtYesNo)
                  }
                />

                <NtQuestion
                  ntId="ntAbleToSuckWhileSick"
                  ntLabel="4. Was the baby able to suck milk while sick?"
                  ntValue={ntForm.ntAbleToSuckWhileSick}
                  ntRequired
                  ntOnChange={(ntValue) =>
                    ntUpdate(
                      "ntAbleToSuckWhileSick",
                      ntValue as NtYesNo,
                    )
                  }
                />
              </Box>

              {!ntScreeningPassed && (
                <Alert
                  severity={ntScreeningFailed ? "error" : "info"}
                  sx={{ mt: 2 }}
                >
                  {ntScreeningFailed
                    ? "The clinical case definition is not met. No more information is required."
                    : "Enter an age from 3–28 days and answer all three screening questions to continue."}
                </Alert>
              )}

              {ntScreeningPassed && (
                <Box sx={{ mt: 3 }}>
                  <NtSectionTitle ntChildren="Clinical Details" />

                  <Box sx={ntGridThreeSx}>
                    <NtQuestion
                      ntId="ntConvulsionsAfterStiffness"
                      ntLabel="Convulsions after becoming stiff?"
                      ntValue={
                        ntForm.ntConvulsionsAfterStiffness
                      }
                      ntOnChange={(ntValue) =>
                        ntUpdate(
                          "ntConvulsionsAfterStiffness",
                          ntValue as NtYesNo,
                        )
                      }
                    />

                    <NtQuestion
                      ntId="ntFeverWhenStiff"
                      ntLabel="Fever when the baby became stiff?"
                      ntValue={ntForm.ntFeverWhenStiff}
                      ntOnChange={(ntValue) =>
                        ntUpdate(
                          "ntFeverWhenStiff",
                          ntValue as NtYesNo,
                        )
                      }
                    />

                    <NtQuestion
                      ntId="ntBabyDied"
                      ntLabel="Did the baby die?"
                      ntValue={ntForm.ntBabyDied}
                      ntRequired
                      ntError={ntErrors.ntBabyDied}
                      ntOnChange={(ntValue) =>
                        ntUpdate("ntBabyDied", ntValue as NtYesNo)
                      }
                    />

                    {ntForm.ntBabyDied === "yes" && (
                      <TextField
                        id="nt-field-ntDateOfDeath"
                        label="Date of death"
                        type="date"
                        required
                        value={ntForm.ntDateOfDeath}
                        error={Boolean(ntErrors.ntDateOfDeath)}
                        helperText={ntErrors.ntDateOfDeath}
                        sx={ntFieldSx}
                        slotProps={{
                          inputLabel: { shrink: true },
                        }}
                        onChange={(ntEvent) =>
                          ntUpdate(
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

          {ntScreeningPassed && (
            <>
              <Stack spacing={1}>
                <NtHeading
                  ntIcon={<HomeOutlinedIcon />}
                  ntTitle="Infant Care"
                  ntMandatory
                />

                <Paper
                  variant="outlined"
                  sx={{ p: { xs: 2, sm: 3 } }}
                >
                  <Box sx={ntGridThreeSx}>
                    {ntSelect(
                      "ntBirthPlace",
                      "ntBirthPlaceOther",
                      "Where was the baby born?",
                      ["Hospital/clinic", "Home", "Other"],
                      "Select place of birth",
                    )}

                    {ntSelect(
                      "ntCordCutBy",
                      "ntCordCutByOther",
                      "Who cut the umbilical cord?",
                      [
                        "Doctor",
                        "Nurse",
                        "FWV",
                        "Dai",
                        "Relative/friend",
                        "Other",
                      ],
                      "Select person",
                    )}

                    {ntSelect(
                      "ntCordCutWith",
                      "ntCordCutWithOther",
                      "What was used to cut the cord?",
                      [
                        "Wood",
                        "Shaving blade",
                        "Sterile blade",
                        "Other",
                      ],
                      "Select item",
                    )}
                  </Box>

                  <Box sx={{ mt: 2.5 }}>
                    <NtSectionTitle ntChildren="Delivery and facility contact" />
                  </Box>

                  <Box sx={ntGridTwoSx}>
                    <NtQuestion
                      ntId="ntDeliveryKitUsed"
                      ntLabel="Was a delivery kit used to deliver the baby?"
                      ntValue={ntForm.ntDeliveryKitUsed}
                      ntRequired
                      ntUnknown
                      ntError={ntErrors.ntDeliveryKitUsed}
                      ntOnChange={(ntValue) =>
                        ntUpdate("ntDeliveryKitUsed", ntValue)
                      }
                    />

                    <NtQuestion
                      ntId="ntSeenAtHealthFacility"
                      ntLabel="Was the child seen at a health facility?"
                      ntValue={ntForm.ntSeenAtHealthFacility}
                      ntRequired
                      ntUnknown
                      ntError={ntErrors.ntSeenAtHealthFacility}
                      ntOnChange={(ntValue) =>
                        ntUpdate(
                          "ntSeenAtHealthFacility",
                          ntValue,
                        )
                      }
                    />
                  </Box>

                  {ntForm.ntSeenAtHealthFacility === "yes" && (
                    <Paper
                      variant="outlined"
                      sx={{
                        mt: 2,
                        p: 2,
                        bgcolor: "#f3f7ff",
                        borderColor: "primary.light",
                      }}
                    >
                      <Typography
                        sx={{
                          mb: 1.5,
                          color: "primary.main",
                          fontSize: 12,
                          fontWeight: 800,
                        }}
                      >
                        Health-facility details
                      </Typography>

                      <Box sx={ntGridThreeSx}>
                        <TextField
                          id="nt-field-ntFacilityName"
                          label="Facility name"
                          required
                          value={ntForm.ntFacilityName}
                          error={Boolean(ntErrors.ntFacilityName)}
                          helperText={ntErrors.ntFacilityName}
                          sx={ntFieldSx}
                          onChange={(ntEvent) =>
                            ntUpdate(
                              "ntFacilityName",
                              ntEvent.target.value,
                            )
                          }
                        />

                        <TextField
                          id="nt-field-ntVisitDate"
                          label="Date of visit / admission"
                          type="date"
                          required
                          value={ntForm.ntVisitDate}
                          error={Boolean(ntErrors.ntVisitDate)}
                          helperText={ntErrors.ntVisitDate}
                          sx={ntFieldSx}
                          slotProps={{
                            inputLabel: { shrink: true },
                          }}
                          onChange={(ntEvent) =>
                            ntUpdate(
                              "ntVisitDate",
                              ntEvent.target.value,
                            )
                          }
                        />

                        <TextField
                          id="nt-field-ntMedicalRecordNumber"
                          label="Medical record #"
                          value={ntForm.ntMedicalRecordNumber}
                          sx={ntFieldSx}
                          onChange={(ntEvent) =>
                            ntUpdate(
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

              <Stack spacing={1}>
                <NtHeading
                  ntIcon={<VaccinesOutlinedIcon />}
                  ntTitle="Mother's Vaccination History"
                  ntAction={
                    <NtToggle
                      ntLabel="Vaccination history available?"
                      ntChecked={
                        ntForm.ntVaccinationHistoryAvailable
                      }
                      ntOnChange={(ntChecked) =>
                        ntUpdate(
                          "ntVaccinationHistoryAvailable",
                          ntChecked,
                        )
                      }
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
                        mb: 2,
                        fontSize: 13,
                        fontWeight: 800,
                      }}
                    >
                      Valid TT/Td doses received
                    </Typography>

                    <Box sx={ntGridThreeSx}>
                      <TextField
                        id="nt-field-ntDosesByHistory"
                        select
                        label="Number of doses by history"
                        required
                        value={ntForm.ntDosesByHistory}
                        error={Boolean(ntErrors.ntDosesByHistory)}
                        helperText={ntErrors.ntDosesByHistory}
                        sx={ntFieldSx}
                        onChange={(ntEvent) =>
                          ntUpdate(
                            "ntDosesByHistory",
                            ntEvent.target.value,
                          )
                        }
                      >
                        {ntDoseOptions.map((ntDose) => (
                          <MenuItem key={ntDose} value={ntDose}>
                            {ntDose}
                          </MenuItem>
                        ))}
                      </TextField>

                      <TextField
                        id="nt-field-ntDosesByCard"
                        select
                        label="Number of doses by card"
                        required
                        value={ntForm.ntDosesByCard}
                        error={Boolean(ntErrors.ntDosesByCard)}
                        helperText={ntErrors.ntDosesByCard}
                        sx={ntFieldSx}
                        onChange={(ntEvent) =>
                          ntUpdate(
                            "ntDosesByCard",
                            ntEvent.target.value,
                          )
                        }
                      >
                        {ntDoseOptions.map((ntDose) => (
                          <MenuItem key={ntDose} value={ntDose}>
                            {ntDose}
                          </MenuItem>
                        ))}
                      </TextField>

                      <TextField
                        label="Actual total number of doses"
                        value={
                          Number(ntForm.ntDosesByHistory || 0) +
                          Number(ntForm.ntDosesByCard || 0)
                        }
                        disabled
                        helperText="Calculated automatically"
                        sx={ntFieldSx}
                      />

                      <TextField
                        label="Last valid dose date by history"
                        type="date"
                        value={ntForm.ntLastDoseDateByHistory}
                        sx={ntFieldSx}
                        slotProps={{
                          inputLabel: { shrink: true },
                        }}
                        onChange={(ntEvent) =>
                          ntUpdate(
                            "ntLastDoseDateByHistory",
                            ntEvent.target.value,
                          )
                        }
                      />

                      <TextField
                        label="Last valid dose date by card"
                        type="date"
                        value={ntForm.ntLastDoseDateByCard}
                        sx={ntFieldSx}
                        slotProps={{
                          inputLabel: { shrink: true },
                        }}
                        onChange={(ntEvent) =>
                          ntUpdate(
                            "ntLastDoseDateByCard",
                            ntEvent.target.value,
                          )
                        }
                      />

                      <TextField
                        id="nt-field-ntAntenatalVisits"
                        select
                        label="Antenatal checkup visits"
                        required
                        value={ntForm.ntAntenatalVisits}
                        error={Boolean(ntErrors.ntAntenatalVisits)}
                        helperText={
                          ntErrors.ntAntenatalVisits ||
                          "During pregnancy"
                        }
                        sx={ntFieldSx}
                        onChange={(ntEvent) =>
                          ntUpdate(
                            "ntAntenatalVisits",
                            ntEvent.target.value,
                          )
                        }
                      >
                        {ntDoseOptions.map((ntNumber) => (
                          <MenuItem
                            key={ntNumber}
                            value={ntNumber}
                          >
                            {ntNumber}
                          </MenuItem>
                        ))}
                        <MenuItem value="10+">10+</MenuItem>
                      </TextField>
                    </Box>
                  </Paper>
                )}
              </Stack>

              <Stack spacing={1}>
                <NtHeading
                  ntIcon={<FactCheckOutlinedIcon />}
                  ntTitle="Case Response"
                  ntAction={
                    <NtToggle
                      ntLabel="Response info available?"
                      ntChecked={ntForm.ntCaseResponseAvailable}
                      ntOnChange={(ntChecked) =>
                        ntUpdate(
                          "ntCaseResponseAvailable",
                          ntChecked,
                        )
                      }
                    />
                  }
                />

                {ntForm.ntCaseResponseAvailable && (
                  <Paper
                    variant="outlined"
                    sx={{ p: { xs: 2, sm: 3 } }}
                  >
                    <Stack spacing={2}>
                      <NtQuestion
                        ntId="ntAdditionalCases"
                        ntLabel="Additional NT cases (alive or dead) identified in the past 6 months?"
                        ntValue={ntForm.ntAdditionalCases}
                        ntRequired
                        ntError={ntErrors.ntAdditionalCases}
                        ntOnChange={(ntValue) =>
                          ntUpdate(
                            "ntAdditionalCases",
                            ntValue as NtYesNo,
                          )
                        }
                      />

                      {ntForm.ntAdditionalCases === "yes" && (
                        <Box
                          sx={{
                            width: {
                              xs: "100%",
                              md: "calc(50% - 8px)",
                            },
                          }}
                        >
                          <TextField
                            id="nt-field-ntAdditionalCasesCount"
                            label="How many additional cases?"
                            type="number"
                            required
                            value={ntForm.ntAdditionalCasesCount}
                            error={Boolean(
                              ntErrors.ntAdditionalCasesCount,
                            )}
                            helperText={
                              ntErrors.ntAdditionalCasesCount
                            }
                            sx={ntFieldSx}
                            slotProps={{
                              htmlInput: { min: 1, step: 1 },
                            }}
                            onChange={(ntEvent) =>
                              ntUpdate(
                                "ntAdditionalCasesCount",
                                ntEvent.target.value,
                              )
                            }
                          />
                        </Box>
                      )}

                      <NtQuestion
                        ntId="ntMotherVaccinatedAfterDetection"
                        ntLabel="Was the mother given TT/Td vaccine after detection of NT in her baby?"
                        ntValue={
                          ntForm.ntMotherVaccinatedAfterDetection
                        }
                        ntRequired
                        ntError={
                          ntErrors.ntMotherVaccinatedAfterDetection
                        }
                        ntOnChange={(ntValue) =>
                          ntUpdate(
                            "ntMotherVaccinatedAfterDetection",
                            ntValue as NtYesNo,
                          )
                        }
                      />

                      {ntForm.ntMotherVaccinatedAfterDetection ===
                        "no" && (
                        <TextField
                          id="nt-field-ntMotherNotVaccinatedReason"
                          label="Why was the mother not vaccinated?"
                          required
                          multiline
                          minRows={2}
                          value={
                            ntForm.ntMotherNotVaccinatedReason
                          }
                          error={Boolean(
                            ntErrors.ntMotherNotVaccinatedReason,
                          )}
                          helperText={
                            ntErrors.ntMotherNotVaccinatedReason
                          }
                          sx={ntFieldSx}
                          onChange={(ntEvent) =>
                            ntUpdate(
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

              <Stack
                direction={{ xs: "column-reverse", sm: "row" }}
                spacing={1.5}
                sx={{ py: 2, justifyContent: "flex-end" }}
              >
                <Button
                  type="button"
                  variant="outlined"
                  color="secondary"
                  startIcon={<RestartAltOutlinedIcon />}
                  onClick={ntReset}
                >
                  Reset
                </Button>

                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SendOutlinedIcon />}
                >
                  Submit case
                </Button>
              </Stack>

              {ntPayload && (
                <Paper
                  sx={{
                    p: 2.5,
                    color: "#dce9ff",
                    bgcolor: "#12233c",
                    overflow: "hidden",
                  }}
                >
                  <Typography
                    sx={{
                      mb: 1,
                      fontSize: 15,
                      fontWeight: 800,
                    }}
                  >
                    Frontend payload preview
                  </Typography>
                  <Box
                    component="pre"
                    sx={{
                      m: 0,
                      overflowX: "auto",
                      whiteSpace: "pre-wrap",
                      fontSize: 12,
                    }}
                  >
                    {ntPayload}
                  </Box>
                </Paper>
              )}
            </>
          )}
        </Stack>
      </Box>

      <Snackbar
        open={ntShowSuccess}
        autoHideDuration={4000}
        onClose={() => setNtShowSuccess(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setNtShowSuccess(false)}
        >
          Validation passed. The frontend payload is ready.
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={ntTheme}>
      <CssBaseline />
      <NtForm />
    </ThemeProvider>
  );
}