import React from "react";
import computer from "../../../assets/background/computer.png";
import { Box, Typography } from "@mui/material";

function AboutPV() {
  return (
    <Box
      sx={{
        backgroundColor: "rgba(0, 0, 0, 0.04)",
        pb: { xs: 2, md: 2 },
        borderRadius: { xs: 5, md: 10 },
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: { xs: 2, md: 0 },
        }}
      >
        <Box
          component="img"
          src={computer}
          alt="Computer"
          sx={{
            maxWidth: { xs: "90%", sm: "80%", md: "70%" },
            height: "auto",
          }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          p: { xs: 3, sm: 4, md: 5 },
          gap: { xs: 2, md: 5 },
        }}
      >
        <Box
          sx={{
            width: { xs: "100%", md: "65%" },
            display: "flex",
            flexDirection: "column",
            gap: 2,
            textAlign: { xs: "center", md: "left" },
          }}
        >
          <Typography
            sx={{
              color: "#b9b9b9",
              textTransform: "uppercase",
              fontFamily: "Verdana, Arial, Helvetica, sans-serif",
              fontSize: { xs: "0.75rem", md: "0.875rem" },
              fontWeight: 600,
              letterSpacing: 1,
            }}
          >
            explore
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              fontSize: { xs: "1.75rem", sm: "2.5rem", md: "3rem" },
              lineHeight: 1.2,
            }}
          >
            The{" "}
            <Typography
              component="span"
              sx={{
                color: "blueviolet",
                fontWeight: "bold",
                fontSize: { xs: "1.75rem", sm: "2.5rem", md: "3rem" },
              }}
            >
              PROJECT VAULT
            </Typography>
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "0.9rem", md: "1rem" },
              lineHeight: 1.7,
              color: "#333",
            }}
          >
            Welcome to PROJECT VAULT, a project that represents a personal
            portfolio of my life as a programmer. This site is meant to be
            explored and give a closer look at every project that was made in my
            journey as a programmer.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default AboutPV;
