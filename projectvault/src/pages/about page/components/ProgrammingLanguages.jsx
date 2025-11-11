import React from "react";
import { Paper, Typography, Box, Grid, LinearProgress } from "@mui/material";
import { Code } from "@mui/icons-material";

function ProgrammingLanguages({ languages }) {
  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <Code sx={{ color: "#b721ff", mr: 2, fontSize: 32 }} />
        <Typography variant="h5" fontWeight="700">
          PROGRAMMING LANGUAGES
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {languages.map((lang) => (
          <Grid item xs={12} sm={6} key={lang.name}>
            <Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography variant="body1" fontWeight="600">
                  {lang.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {lang.level}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={lang.level}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: "#e0e0e0",
                  "& .MuiLinearProgress-bar": {
                    background:
                      "linear-gradient(90deg, #21d4fd 0%, #b721ff 100%)",
                    borderRadius: 4,
                  },
                }}
              />
            </Box>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
}

export default ProgrammingLanguages;
