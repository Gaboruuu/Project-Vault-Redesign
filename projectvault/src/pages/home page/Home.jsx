import React from "react";
import { Box } from "@mui/material";

// Components
import BackGround from "./components/Background.jsx";
import TopButton from "../../commons/components/TopButton.jsx";
import Header from "../../commons/components/Header.jsx";
import AboutPV from "./components/AboutPV.jsx";
import ProjectDetail from "./components/ProjectDetail.jsx";
import Question from "./components/Question.jsx";
import SimpleFooter from "../../commons/components/SimpleFooter.jsx";
import SelfComp from "./components/SelfComp.jsx";

function Home() {
  const handleButtonClick = (destination) => {
    window.location.href = destination;
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(to bottom, rgba(255, 255, 255, 0.9),rgba(255, 255, 255, 0.5)), url(${require("../../assets/background/overlay_1.jpg")})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          justifyContent: "center",
          display: "flex",
        }}
      >
        <Box
          sx={{
            width: { xs: "90%", sm: "80%", md: "70%", lg: "62vw" },
            pt: { xs: "12vh", md: "15vh" },
            pb: { xs: "6vh", md: "10vh" },
          }}
        >
          <BackGround onButtonClick={handleButtonClick} />
        </Box>
      </Box>

      {/* About Project Vault Section */}
      <Box
        sx={{
          maxWidth: { xs: "90%", sm: "80%", md: "70%", lg: "58vw" },
          maxHeight: "auto",
          margin: "auto",
          pt: { xs: "8vh", md: "15vh" },
          pb: { xs: "8vh", md: "15vh" },
        }}
      >
        <AboutPV />
      </Box>

      {/* Project Details Section */}
      <Box
        sx={{
          maxWidth: { xs: "90%", sm: "80%", md: "70%", lg: "55vw" },
          maxHeight: "auto",
          margin: "auto",
          pt: { xs: "8vh", md: "15vh" },
          pb: { xs: "8vh", md: "15vh" },
        }}
      >
        <ProjectDetail />
      </Box>

      {/* FAQ Section */}
      <Box
        sx={{
          maxWidth: { xs: "95%", sm: "85%", md: "75%", lg: "60vw" },
          margin: "auto",
          pb: { xs: "8vh", md: "15vh" },
        }}
      >
        <Question />
      </Box>

      {/* About Me Section */}
      <Box
        sx={{
          background: `linear-gradient(to bottom, rgba(0, 0, 0, 0.3),rgba(0, 0, 0, 0.3)), url(${require("../../assets/background/overlay_2.jpg")})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          justifyContent: "center",
          display: "flex",
          pt: { xs: "6vh", md: "10vh" },
          pb: { xs: "6vh", md: "10vh" },
        }}
      >
        <SelfComp />
      </Box>

      <TopButton />
      <SimpleFooter />
    </>
  );
}

export default Home;
