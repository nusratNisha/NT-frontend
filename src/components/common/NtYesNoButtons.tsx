import { Button, Stack } from "@mui/material";
import type { NtYesNo } from "../../neonatal-tetanus/ntTypes";

interface NtYesNoButtonsProps {
  value: NtYesNo;
  onChange: (value: NtYesNo) => void;
}

const ntButtonSx = {
  minWidth: 46,
  width: 46,
  minHeight: 28,
  height: 28,
  px: 1,
  py: 0,
  fontSize: 11,
  fontWeight: 700,
  lineHeight: 1,
  textTransform: "none",
  borderRadius: "3px",
  flex: { xs: 1, sm: "initial" },
};

export default function NtYesNoButtons({
  value,
  onChange,
}: NtYesNoButtonsProps) {
  const getNtButtonStyle = (ntAnswer: "yes" | "no") => {
    const ntIsSelected = value === ntAnswer;
    const ntIsInactive = value !== "" && !ntIsSelected;

    return {
      ...ntButtonSx,

      bgcolor: ntIsSelected ? "#ffffff" : "#ffffff",
      color: ntIsSelected
        ? "primary.main"
        : ntIsInactive
          ? "#a8b3c5"
          : "secondary.main",

      borderWidth: ntIsSelected ? 2 : 1,
      borderColor: ntIsSelected
        ? "primary.main"
        : ntIsInactive
          ? "#d9e0eb"
          : "#9dbbff",

      opacity: ntIsInactive ? 0.65 : 1,

      "&:hover": {
        bgcolor: "#f7faff",
        color: "primary.main",
        borderColor: "primary.main",
        borderWidth: ntIsSelected ? 2 : 1,
        opacity: 1,
      },
    };
  };

  return (
    <Stack
      direction="row"
      spacing={0.75}
      aria-label="Yes or no answer"
      sx={{
        flexShrink: 0,
        width: { xs: "100%", sm: "auto" },
      }}
    >
      <Button
        type="button"
        variant="outlined"
        onClick={() => onChange("yes")}
        sx={getNtButtonStyle("yes")}
      >
        Yes
      </Button>

      <Button
        type="button"
        variant="outlined"
        onClick={() => onChange("no")}
        sx={getNtButtonStyle("no")}
      >
        No
      </Button>
    </Stack>
  );
}