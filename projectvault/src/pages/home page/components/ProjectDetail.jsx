import React, { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";

import SlideShow from "../../../commons/components/SlideShow";

import image1 from "../../../assets/images/slide1.png";
import image2 from "../../../assets/images/slide2.png";

const imageProjects = [image1, image2];

function ProjectDetail() {
  const [containerHeight, setContainerHeight] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    function handleResize() {
      if (ref.current && ref.current.querySelector(".prjH-main-container")) {
        console.log("Main container found");
        const itemContainerHeight = ref.current.querySelector(
          ".prjH-item-container"
        ).offsetHeight;
        const imageContainerHeight =
          ref.current.querySelector(".prjH-ss-container").offsetHeight;
        const totalHeight = itemContainerHeight + imageContainerHeight; // Add 100px extra space
        console.log("Total height:", totalHeight);
        setContainerHeight(totalHeight);
      }
    }

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        mb: 10,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "start",
          textAlign: "start",
          gap: 1,
        }}
      >
        <Typography
          variant="span"
          sx={{ fontWeight: "bold", textTransform: "uppercase", color: "gray" }}
        >
          project details
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: "bold" }}>
          Explore
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: "bold" }}>
          The Projects
        </Typography>
        <Typography sx={{ maxWidth: "60%", pt: 2, pb: 4 }}>
          Feel free to explore my journey as a programmer through the projects
          I've created. They reflect my growth, challenges, and passion for
          coding. You can access the page from the button down below or the
          button from the navigation bar.
        </Typography>
        <Button
          variant="outlined"
          style={{ color: "black", borderColor: "black" }}
          component={NavLink}
          to="/projects"
        >
          Browse Projects {" > "}
        </Button>
      </Box>
      <Box
        sx={{
          maxWidth: "40%",
          ml: 5,
          borderRadius: "16px",
          border: "2px solid #9c7ea5ff",
        }}
        ref={ref}
      >
        <SlideShow imageList={imageProjects} />
      </Box>
    </Box>
  );
}

export default ProjectDetail;
