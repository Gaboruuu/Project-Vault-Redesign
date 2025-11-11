import React from "react";
import { Paper, Typography, Box } from "@mui/material";
import { Work } from "@mui/icons-material";

function ProfessionalOverview() {
  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <Work sx={{ color: "#b721ff", mr: 2, fontSize: 32 }} />
        <Typography variant="h5" fontWeight="700">
          PROFESSIONAL OVERVIEW
        </Typography>
      </Box>
      <Typography
        variant="body1"
        sx={{ lineHeight: 1.8, color: "text.secondary" }}
      >
        Motivated Computer Science undergraduate passionate about software
        development. Eager to contribute to impactful projects, collaborate with
        experienced engineers, and continuously enhance technical and teamwork
        skills across diverse technologies.
      </Typography>
    </Paper>
  );
}

export default ProfessionalOverview;
