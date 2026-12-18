import { Box, Paper, Typography } from "@mui/material";
import React from "react";

export const Code: React.FC<{ children: string; color?: string }> = ({
  children,
  color = "#06B6D4",
}) => (
  <Box
    sx={{
      backgroundColor: "rgba(0,0,0,0.5)",
      p: 2.5,
      borderRadius: 3,
      border: "1px solid rgba(255,255,255,0.1)",
      overflowX: "auto",
    }}
  >
    <Typography
      component="pre"
      sx={{
        m: 0,
        fontFamily: '"Fira Code", monospace',
        color,
        fontSize: "0.9rem",
        lineHeight: 1.6,
        whiteSpace: "pre",
      }}
    >
      {children}
    </Typography>
  </Box>
);

/** A titled card, as used on the Installation and Customization pages. */
export const Block: React.FC<{
  title: React.ReactNode;
  text?: React.ReactNode;
  delay?: number;
  children?: React.ReactNode;
}> = ({ title, text, delay = 0.15, children }) => (
  <Paper
    elevation={0}
    sx={{ p: { xs: 3, md: 5 }, mb: 4, animation: `slideUp 0.5s ease-out ${delay}s both` }}
  >
    <Typography variant="h5" sx={{ mb: text ? 1 : 3 }}>
      {title}
    </Typography>
    {text && (
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {text}
      </Typography>
    )}
    {children}
  </Paper>
);
