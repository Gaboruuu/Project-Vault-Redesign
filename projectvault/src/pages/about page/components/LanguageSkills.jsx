import React from "react";
import { Paper, Typography, Box, Grid, Chip, Stack } from "@mui/material";

function LanguageSkills() {
  return (
    <Paper elevation={3} sx={{ p: 4, mt: 4, borderRadius: 2 }}>
      <Typography variant="h5" fontWeight="700" gutterBottom sx={{ mb: 3 }}>
        LANGUAGE SKILLS
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <Box sx={{ p: 2, bgcolor: "#f5f5f5", borderRadius: 1 }}>
            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
              English
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Cambridge Certificate of Advanced English
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Chip label="Reading: B2" size="small" />
              <Chip label="Writing: B2" size="small" />
            </Stack>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Chip label="Speaking: C1" size="small" />
              <Chip label="Listening: C1" size="small" />
            </Stack>
          </Box>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Box sx={{ p: 2, bgcolor: "#f5f5f5", borderRadius: 1 }}>
            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
              Romanian
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Native Speaker
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default LanguageSkills;
