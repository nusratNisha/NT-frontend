import type { ReactNode } from "react";
import {
  FormControl,
  FormHelperText,
  FormLabel,
  Stack,
} from "@mui/material";

interface NtQuestionCardProps {
  label: string;
  required?: boolean;
  children: ReactNode;
  ntFieldId?: string;
  error?: string;
}

export default function NtQuestionCard({
  label,
  required = false,
  children,
  ntFieldId,
  error,
}: NtQuestionCardProps) {
  return (
    <FormControl
      id={ntFieldId}
      error={Boolean(error)}
      component="fieldset"
      sx={{
        position: "relative",
        width: "100%",
        height: { xs: "auto", sm: 58 },
        minHeight: 58,
        px: 1.25,
        py: 0.75,
        border: 1,
        borderColor: error ? "error.main" : "divider",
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
          required={required}
          sx={{
            color: "text.primary",
            fontSize: 12,
            fontWeight: 800,
            lineHeight: 1.35,
          }}
        >
          {label}
        </FormLabel>

        {children}
      </Stack>

      {error && (
        <FormHelperText
          sx={{
            position: "absolute",
            top: "100%",
            left: 0,
            mt: 0.25,
            ml: 0,
          }}
        >
          {error}
        </FormHelperText>
      )}
    </FormControl>
  );
}