import React from "react";
import { NavLink } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import SlideShow from "../../../commons/components/SlideShow";
import image1 from "../../../assets/images/slide1.png";
import image2 from "../../../assets/images/slide2.png";

const imageProjects = [image1, image2];

function ProjectDetail() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "center",
        alignItems: "center",
        mb: { xs: 5, md: 10 },
        gap: { xs: 4, md: 5 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: { xs: "center", md: "start" },
          textAlign: { xs: "center", md: "start" },
          gap: 1,
          flex: 1,
        }}
      >
        <Typography
          component="span"
          sx={{
            fontWeight: "bold",
            textTransform: "uppercase",
            color: "gray",
            fontSize: { xs: "0.75rem", md: "0.875rem" },
            letterSpacing: 1,
          }}
        >
          project details
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
          }}
        >
          Explore
        </Typography>

        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
          }}
        >
          The Projects
        </Typography>

        <Typography
          sx={{
            maxWidth: { xs: "100%", md: "80%", lg: "60%" },
            pt: 2,
            pb: 4,
            fontSize: { xs: "0.9rem", md: "1rem" },
            lineHeight: 1.7,
          }}
        >
          Feel free to explore my journey as a programmer through the projects
          I've created. They reflect my growth, challenges, and passion for
          coding. You can access the page from the button down below or the
          button from the navigation bar.
        </Typography>

        <Button
          variant="outlined"
          component={NavLink}
          to="/projects"
          sx={{
            color: "black",
            borderColor: "black",
            px: 3,
            py: 1,
            fontWeight: 600,
            "&:hover": {
              borderColor: "blueviolet",
              color: "blueviolet",
              bgcolor: "rgba(138, 43, 226, 0.05)",
            },
            transition: "all 0.3s",
          }}
        >
          Browse Projects {" > "}
        </Button>
      </Box>

      <Box
        sx={{
          width: { xs: "100%", sm: "80%", md: "45%", lg: "40%" },
          maxWidth: { xs: "500px", md: "none" },
          borderRadius: "16px",
          border: "2px solid #9c7ea5ff",
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(156, 126, 165, 0.2)",
        }}
      >
        <SlideShow imageList={imageProjects} />
      </Box>
    </Box>
  );
}

export default ProjectDetail;
