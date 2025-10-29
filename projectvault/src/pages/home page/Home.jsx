import { Box } from "@mui/material";

import BackGround from "./components/Background.jsx";
import TopButton from "../../commons/components/TopButton.jsx";
import Header from "../../commons/components/Header.jsx";
import AboutPV from "./components/AboutPV.jsx";
import ProjectDetail from "./components/ProjectDetail.jsx";
import Question from "./components/Question.jsx";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import SimpleFooter from "../../commons/components/SimpleFooter.jsx";
import SelfComp from "./components/SelfComp.jsx";

function Home() {
  return (
    <>
      <Header />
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
            width: "62vw",
            pt: "15vh",
            pb: "10vh",
          }}
        >
          <BackGround />
        </Box>
      </Box>
      <AboutPV />
      <ProjectDetail />
      <Question />
      <SelfComp />
      <TopButton />
      <SimpleFooter />
    </>
  );
}

export default Home;
