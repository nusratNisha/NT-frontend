import {
  FormControlLabel,
  Switch,
} from "@mui/material";

interface NtToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export default function NtToggle({
  label,
  checked,
  onChange,
}: NtToggleProps) {
  return (
    <FormControlLabel
      label={label}
      labelPlacement="start"
      control={
        <Switch
          checked={checked}
          onChange={(ntEvent) =>
            onChange(ntEvent.target.checked)
          }
        />
      }
      sx={{
        m: 0,
        px: 1.25,
        py: 0.25,
        minHeight: 28,
        bgcolor: "#dceaff",
        borderRadius: "10px",
        gap: 0.75,

        "& .MuiFormControlLabel-label": {
          color: "#172f59",
          fontSize: 11,
          fontWeight: 700,
          whiteSpace: "nowrap",
        },

        "& .MuiSwitch-root": {
          width: 34,
          height: 20,
          p: 0,
        },

        "& .MuiSwitch-switchBase": {
          p: "2px",
          color: "#ffffff",

          "&.Mui-checked": {
            color: "#ffffff",
            transform: "translateX(14px)",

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
          borderRadius: "10px",
          opacity: 1,
        },
      }}
    />
  );
}