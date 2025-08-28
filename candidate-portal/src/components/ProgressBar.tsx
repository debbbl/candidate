import React from "react";
import { LinearProgress, Typography, Box } from "@mui/material";

interface ProgressBarProps {
  progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <Box sx={{ width: "100%", mb: 2 }}>
      <Typography variant="body2">Onboarding Progress: {progress}%</Typography>
      <LinearProgress variant="determinate" value={progress} sx={{ borderRadius: 5, height: 10 }} />
    </Box>
  );
};

export default ProgressBar;
