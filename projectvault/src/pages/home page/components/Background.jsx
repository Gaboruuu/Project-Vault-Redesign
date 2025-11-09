import React from "react";
import home from "../../../assets/background/home.png";
import { Box, Button, Typography, IconButton } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";

const Background = () => {
  const handleButtonClick = (destination) => {
    window.location.href = destination;
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        // backgroundColor: "rgba(135, 0, 0, 0.8)",
        minHeight: "60vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
          gap: 2,
          width: "40%",
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            textTransform: "capitalize",
            textAlign: "start",
          }}
        >
          welcome to gaboruu's{" "}
          <Typography
            component="span"
            variant="h2"
            sx={{ color: "blueviolet", fontWeight: "bold" }}
          >
            project vault
          </Typography>
        </Typography>

        <Typography variant="body1" sx={{ textAlign: "start", width: "80%" }}>
          Welcome to PROJECT VAULT, a project that represents a personal
          portfolio of my life as a programmer.
        </Typography>

        <Typography
          variant="body2"
          sx={{
            textAlign: "start",
            mt: 2,
            fontWeight: "bold",
            textTransform: "uppercase",
          }}
        >
          you can find me here
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 1,
            mt: 1,
            margin: 0,
          }}
        >
          <IconButton
            onClick={() => handleButtonClick("https://github.com/Gaboruuu")}
            sx={{ color: "inherit" }}
          >
            <GitHubIcon />
          </IconButton>
          <IconButton
            onClick={() =>
              handleButtonClick("https://www.instagram.com/gaboruul/")
            }
            sx={{ color: "inherit" }}
          >
            <InstagramIcon />
          </IconButton>
          <IconButton
            onClick={() => handleButtonClick("https://twitter.com/gaboruuu")}
            sx={{ color: "inherit" }}
          >
            <XIcon />
          </IconButton>
          <IconButton
            onClick={() =>
              handleButtonClick(
                "https://www.linkedin.com/in/gabriel-gabor-9864a6354/"
              )
            }
            sx={{ color: "inherit" }}
          >
            <LinkedInIcon />
          </IconButton>
        </Box>
      </Box>

      <Box sx={{ maxWidth: "100%" }}>
        <img
          src={home}
          alt="Home background"
          style={{ width: "60vh", height: "auto" }}
        />
      </Box>
    </Box>
  );
};

export default Background;
