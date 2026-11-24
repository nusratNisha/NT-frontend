import { FormLabel } from "@mui/material";

interface NtFieldLabelProps {
  label: string;
  required?: boolean;
  htmlFor?: string;
}

export default function NtFieldLabel({ label, required = false, htmlFor }: NtFieldLabelProps) {
  return (
    <FormLabel htmlFor={htmlFor} required={required} sx={{ mb: 1, display: "block", fontSize: 12, fontWeight: 800 }}>
      {label}
    </FormLabel>
  );
}