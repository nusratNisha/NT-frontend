import type { ReactNode } from "react";
import {
  Avatar,
  Box,
  Chip,
  Paper,
  Typography,
} from "@mui/material";

interface NtSectionHeadingProps {
  icon: ReactNode;
  title: string;
  mandatory?: boolean;
  action?: ReactNode;
}

export default function NtSectionHeading({
  icon,
  title,
  mandatory = false,
  action,
}: NtSectionHeadingProps) {
  return (
    <Paper
      variant="outlined"
      square
      sx={{
        minHeight: 64,
        width: "100%",
        px: { xs: 2, sm: 2.75 },
        py: 1.25,
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          width: "100%",
          minHeight: 40,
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
          {icon}
        </Avatar>

        <Typography
          component="h2"
          variant="h2"
          sx={{
            minWidth: 0,
            fontSize: { xs: 17, sm: 20 },
            fontWeight: 700,
            color: "secondary.main",
          }}
        >
          {title}
        </Typography>

        {(mandatory || action) && (
          <Box
            sx={{
              gridColumn: {
                xs: "1 / -1",
                sm: "3",
              },
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 1,
              minWidth: "max-content",
            }}
          >
            {mandatory && (
              <Chip
                label="* Mandatory field"
                size="small"
                sx={{
                  color: "error.main",
                  bgcolor: "#feecef",
                  border: 0,
                  fontSize: 12,
                }}
              />
            )}

            {action}
          </Box>
        )}
      </Box>
    </Paper>
  );
}