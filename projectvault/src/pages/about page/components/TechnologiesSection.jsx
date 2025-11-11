import React from "react";
import { Paper, Typography, Box, Chip, Stack } from "@mui/material";
import { Star } from "@mui/icons-material";

function TechnologiesSection({ technologies }) {
  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <Star sx={{ color: "#b721ff", mr: 2, fontSize: 32 }} />
        <Typography variant="h5" fontWeight="700">
          OTHER TECHNOLOGIES
        </Typography>
      </Box>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {technologies.map((tech) => (
          <Chip
            key={tech}
            label={tech}
            sx={{
              bgcolor: "linear-gradient(45deg, #21d4fd 30%, #b721ff 90%)",
              background: "linear-gradient(45deg, #21d4fd 30%, #b721ff 90%)",
              color: "white",
              fontWeight: 600,
              fontSize: "0.9rem",
              px: 1,
              py: 2.5,
            }}
          />
        ))}
      </Stack>
    </Paper>
  );
}

export default TechnologiesSection;
