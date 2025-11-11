import React from "react";
import { Paper, Typography, Box } from "@mui/material";
import { School } from "@mui/icons-material";

function EducationSection() {
  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <School sx={{ color: "#b721ff", mr: 2, fontSize: 32 }} />
        <Typography variant="h5" fontWeight="700">
          EDUCATION
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" fontWeight="600" color="#b721ff">
          Bachelor's Degree
        </Typography>
        <Typography variant="subtitle1" fontWeight="600">
          Computer Science
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Babes-Bolyai University
        </Typography>
        <Typography variant="body2" color="text.secondary">
          2024-Present
        </Typography>
      </Box>

      <Box>
        <Typography variant="h6" fontWeight="600" color="#b721ff">
          High School Diploma
        </Typography>
        <Typography variant="body2" color="text.secondary">
          National College of "Liviu Rebreanu" Bistrita
        </Typography>
        <Typography variant="body2" color="text.secondary">
          2020-2024
        </Typography>
      </Box>
    </Paper>
  );
}

export default EducationSection;
