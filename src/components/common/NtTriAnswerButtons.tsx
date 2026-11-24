import { Button, Stack } from "@mui/material";
import type { NtTriAnswer } from "../../neonatal-tetanus/ntTypes";

interface NtTriAnswerButtonsProps {
  value: NtTriAnswer;
  onChange: (value: NtTriAnswer) => void;
}

const ntTriAnswerOptions: Array<{
  value: Exclude<NtTriAnswer, "">;
  label: string;
}> = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unknown", label: "Unknown" },
];

export default function NtTriAnswerButtons({
  value,
  onChange,
}: NtTriAnswerButtonsProps) {
  return (
    <Stack
      direction="row"
      spacing={0.75}
      aria-label="Yes, no, or unknown answer"
      sx={{
        flexShrink: 0,
        width: { xs: "100%", sm: "auto" },
      }}
    >
      {ntTriAnswerOptions.map((ntOption) => {
        const ntSelected =
          value === ntOption.value;

        return (
         <Button
  key={ntOption.value}
  type="button"
  variant="outlined"
  onClick={() =>
    onChange(ntOption.value)
  }
  sx={{
    minWidth:
      ntOption.value === "unknown"
        ? 68
        : 46,
    minHeight: 28,
    height: 28,
    px: 1,
    py: 0,
    fontSize: 11,
    lineHeight: 1,
    borderRadius: "3px",

    opacity:
      value !== "" &&
      value !== ntOption.value
        ? 0.45
        : 1,

    cursor: "pointer",

    bgcolor: "white",
    color: ntSelected
      ? "primary.main"
      : "secondary.main",
    borderColor: ntSelected
      ? "primary.main"
      : "divider",
    borderWidth: ntSelected ? 2 : 1,

    "&:hover": {
      opacity: 1,
      bgcolor: "#f7faff",
      borderColor: "primary.main",
    },
  }}
>
  {ntOption.label}
</Button>
        );
      })}
    </Stack>
  );
}