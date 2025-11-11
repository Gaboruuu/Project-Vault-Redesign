import React from "react";
import { Paper, Typography, Button, Stack } from "@mui/material";
import { GitHub } from "@mui/icons-material";

function WelcomeSection({ onButtonClick }) {
  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
      <Typography variant="h3" fontWeight="700" gutterBottom>
        Hello<span style={{ color: "#b721ff" }}>!</span>
      </Typography>
      <Typography
        variant="h5"
        color="text.secondary"
        gutterBottom
        sx={{ mb: 3 }}
      >
        Here's who I am & what I do
      </Typography>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 4 }}>
        <Button
          variant="contained"
          size="large"
          sx={{
            background: "linear-gradient(45deg, #21d4fd 30%, #b721ff 90%)",
            color: "white",
            fontWeight: 600,
            px: 4,
            "&:hover": {
              background: "linear-gradient(45deg, #1ab8e0 30%, #9d1cd9 90%)",
            },
          }}
        >
          RESUME / CV
        </Button>
        <Button
          variant="outlined"
          size="large"
          onClick={() => onButtonClick("https://github.com/Gaboruuu")}
          startIcon={<GitHub />}
          sx={{
            borderColor: "#b721ff",
            color: "#b721ff",
            fontWeight: 600,
            px: 4,
            "&:hover": {
              borderColor: "#9d1cd9",
              bgcolor: "rgba(183, 33, 255, 0.05)",
            },
          }}
        >
          GITHUB
        </Button>
      </Stack>

      <Typography
        variant="body1"
        paragraph
        sx={{ lineHeight: 1.8, color: "text.secondary" }}
      >
        My name is Gabor Gabriel Ionut, and at 19 years old, I find myself
        reflecting on a journey that began with a fascination for computers at a
        tender age. It all started with games – their immersive worlds and
        endless possibilities captured my imagination. Little did I know then
        that this passion would shape my future.
      </Typography>
      <Typography
        variant="body1"
        paragraph
        sx={{ lineHeight: 1.8, color: "text.secondary" }}
      >
        As I delved deeper into the world of gaming, I began to develop a keen
        interest in computer technology and its applications beyond just
        entertainment. Despite the uncertainty of what lay ahead, I made a bold
        decision to pursue a path aligned with my passion.
      </Typography>
      <Typography
        variant="body1"
        paragraph
        sx={{ lineHeight: 1.8, color: "text.secondary" }}
      >
        Now, as I look back, I realize that my journey has been one of
        self-discovery and growth. What began as a simple love for games has
        evolved into a drive to understand and contribute to the ever-evolving
        landscape of technology.
      </Typography>
      <Typography
        variant="body1"
        sx={{ lineHeight: 1.8, color: "text.secondary" }}
      >
        While my journey may have started with games, it has led me to explore a
        multitude of possibilities within the realm of computer science. I am
        excited to see where this path takes me and the opportunities it
        presents for me to make a meaningful impact.
      </Typography>
    </Paper>
  );
}

export default WelcomeSection;
