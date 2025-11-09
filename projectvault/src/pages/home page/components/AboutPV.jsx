import computer from "../../../assets/background/computer.png";
import { Box, Typography } from "@mui/material";

function AboutPV() {
  return (
    <Box
      sx={{ backgroundColor: "rgba(0, 0, 0, 0.04)", pb: 2, borderRadius: 10 }}
    >
      <img src={computer} alt="Computer" style={{ maxWidth: "70%" }} />
      <Box sx={{ display: "flex", justifyContent: "center", p: 5, gap: 5 }}>
        <Box
          sx={{
            width: "65%",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography
            style={{
              color: "#b9b9b9",
              textTransform: "uppercase",
              fontFamily: "Verdana, Arial, Helvetica, sans-serif",
            }}
          >
            explore
          </Typography>
          <Typography variant="h3" style={{ fontWeight: "bold" }}>
            The{" "}
            <Typography variant="span" style={{ color: "blueviolet" }}>
              PROJECT VAULT
            </Typography>
          </Typography>
          <Typography>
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
