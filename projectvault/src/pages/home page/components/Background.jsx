import React from "react";
import home from "../../../assets/background/home.png";
import { Box, Typography, IconButton, Stack } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Background = ({ onButtonClick }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        alignItems: "center",
        minHeight: { xs: "auto", md: "60vh" },
        gap: { xs: 4, md: 2 },
        py: { xs: 4, md: 0 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
          gap: 2,
          width: { xs: "90%", md: "50%", lg: "40%" },
          order: { xs: 2, md: 1 },
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            textTransform: "capitalize",
            textAlign: { xs: "center", md: "start" },
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
          }}
        >
          welcome to gaboruu's{" "}
          <Typography
            component="span"
            variant="h2"
            sx={{
              color: "blueviolet",
              fontWeight: "bold",
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
            }}
          >
            project vault
          </Typography>
        </Typography>

        <Typography
          variant="body1"
          sx={{
            textAlign: { xs: "center", md: "start" },
            width: { xs: "100%", md: "80%" },
            fontSize: { xs: "0.9rem", md: "1rem" },
          }}
        >
          Welcome to PROJECT VAULT, a project that represents a personal
          portfolio of my life as a programmer.
        </Typography>

        <Typography
          variant="body2"
          sx={{
            textAlign: { xs: "center", md: "start" },
            mt: 2,
            fontWeight: "bold",
            textTransform: "uppercase",
            fontSize: { xs: "0.75rem", md: "0.875rem" },
          }}
        >
          you can find me here
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          justifyContent={{ xs: "center", md: "flex-start" }}
        >
          <IconButton
            onClick={() => onButtonClick("https://github.com/Gaboruuu")}
            sx={{
              color: "inherit",
              "&:hover": { transform: "scale(1.1)", color: "blueviolet" },
              transition: "all 0.3s",
            }}
          >
            <GitHubIcon />
          </IconButton>
          <IconButton
            onClick={() => onButtonClick("https://www.instagram.com/gaboruul/")}
            sx={{
              color: "inherit",
              "&:hover": { transform: "scale(1.1)", color: "blueviolet" },
              transition: "all 0.3s",
            }}
          >
            <InstagramIcon />
          </IconButton>
          <IconButton
            onClick={() => onButtonClick("https://twitter.com/gaboruuu")}
            sx={{
              color: "inherit",
              "&:hover": { transform: "scale(1.1)", color: "blueviolet" },
              transition: "all 0.3s",
            }}
          >
            <XIcon />
          </IconButton>
          <IconButton
            onClick={() =>
              onButtonClick(
                "https://www.linkedin.com/in/gabriel-gabor-9864a6354/"
              )
            }
            sx={{
              color: "inherit",
              "&:hover": { transform: "scale(1.1)", color: "blueviolet" },
              transition: "all 0.3s",
            }}
          >
            <LinkedInIcon />
          </IconButton>
        </Stack>
      </Box>

      <Box
        sx={{
          maxWidth: { xs: "80%", sm: "60%", md: "45%" },
          order: { xs: 1, md: 2 },
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          component="img"
          src={home}
          alt="Home background"
          sx={{
            width: "100%",
            maxWidth: { xs: "300px", sm: "400px", md: "60vh" },
            height: "auto",
          }}
        />
      </Box>
    </Box>
  );
};

export default Background;
