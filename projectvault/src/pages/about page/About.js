
import React from "react";
import Header from "../../commons/components/Header";
import SimpleFooter from "../../commons/components/SimpleFooter";
import { Box, Container, Grid } from "@mui/material";

// Import custom components
import ProfileCard from "./components/ProfileCard";
import WelcomeSection from "./components/WelcomeSection";
import ProfessionalOverview from "./components/ProfessionalOverview";
import EducationSection from "./components/EducationSection";
import ProgrammingLanguages from "./components/ProgrammingLanguages";
import TechnologiesSection from "./components/TechnologiesSection";
import LanguageSkills from "./components/LanguageSkills";

import me from "../../assets/images/about_page/about-me.jpg";

function About() {
  const handleButtonClick = (destination) => {
    window.location.href = destination;
  };

  const languages = [
    { name: "C++", level: 85 },
    { name: "C", level: 80 },
    { name: "C#", level: 75 },
    { name: "Java", level: 80 },
    { name: "Python", level: 85 },
    { name: "JavaScript", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "SQL", level: 75 },
  ];

  const technologies = [
    "React",
    "React Native",
    ".NET",
    "Node.js",
    "HTML",
    "CSS",
    "OOP",
    "QT",
  ];


  return (
    <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Header />

      <Container maxWidth="xl" sx={{ py: 6, pt: "90px" }}>
        <Grid container spacing={4}>
          {/* Left Sidebar - Profile Card */}
          <Grid item xs={12} md={4}>
            <ProfileCard 
              profileImage={me} 
              onButtonClick={handleButtonClick} 
            />
          </Grid>

          {/* Right Content Area */}
          <Grid item xs={12} md={8}>
            <WelcomeSection onButtonClick={handleButtonClick} />
            <ProfessionalOverview />
            <EducationSection />
            <ProgrammingLanguages languages={languages} />
            <TechnologiesSection technologies={technologies} />
            <LanguageSkills />
          </Grid>
        </Grid>
      </Container>

      <SimpleFooter />
    </Box>
  );
}

export default About;
