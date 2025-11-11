import React from "react";
import Button from "@mui/material/Button";
import AccordingQuestion from "./AccordingQuestion.jsx";
import { Box, Typography } from "@mui/material";

function Question() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "auto",
        px: { xs: 2, sm: 3, md: 0 },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          pb: { xs: 3, md: 5 },
          fontSize: { xs: "1.5rem", sm: "2rem", md: "2.125rem" },
          textAlign: "center",
        }}
      >
        Frequently Asked Questions
      </Typography>

      <Box
        sx={{
          width: { xs: "100%", sm: "90%", md: "70%" },
          pb: { xs: "8vh", md: "15vh" },
        }}
      >
        <AccordingQuestion
          summary="What inspired you to create this portfolio?"
          details="The inspiration to create this portfolio stemmed from the valuable advice of a close friend. Recognizing the importance of showcasing my work professionally, they suggested the idea of having a portfolio ready for future job interviews. Understanding the significance of presenting a comprehensive overview of my skills and accomplishments, I embarked on developing this portfolio to effectively highlight my expertise and experience to potential employers."
        />
        <AccordingQuestion
          summary="What technologies/languages did you use to develop these projects?"
          details="The projects were developed using a combination of modern technologies and languages. The frontend was built using React, a powerful JavaScript library that combines HTML, CSS, and JavaScript to create dynamic user interfaces. For the backend, we utilized Node.js, a runtime environment for executing JavaScript code outside of a web browser, allowing for efficient server-side development. Additionally, we implemented an SQL database to manage and store data securely. This technology stack enabled us to create robust and scalable applications that deliver seamless user experiences."
        />
        <AccordingQuestion
          summary="Do you have any favorite projects in your portfolio? If so, why?"
          details="Yes, indeed. Among the projects in my portfolio, the Gym Simulator holds a special place as my favorite. This project holds significance as it marks my initial foray into the world of development. It stands as a testament to my dedication and learning journey, representing the culmination of my efforts and the skills I've acquired along the way. Moreover, the Gym Simulator project allowed me to explore various concepts and techniques, serving as a foundation for subsequent endeavors. Overall, it holds sentimental value and symbolizes the beginning of my rewarding journey in software development."
        />
        <AccordingQuestion
          summary="What have you learned from working on these projects?"
          details="Working on these projects has taught me the importance of perseverance and dedication in achieving goals. I've enhanced my technical skills significantly, mastering languages like HTML, CSS, JavaScript, and SQL, while also exploring frameworks like React and Node.js. These experiences have reinforced the significance of passion and commitment in career pursuits, aligning with my lifelong passion for technology. Overall, they've been invaluable learning experiences, equipping me with the skills and determination to excel in software development."
        />
        <AccordingQuestion
          summary="What challenges did you face while working on these projects?"
          details="As a beginner when I started these projects, one of the main challenges I encountered was learning React along the way. However, despite the initial learning curve, the experience proved to be incredibly valuable and rewarding."
        />
      </Box>

      <Box
        sx={{
          border: "3px dotted #d1d5db",
          borderRadius: "24px",
          textAlign: "center",
          maxWidth: { xs: "90%", sm: "500px" },
          width: "100%",
          p: { xs: 3, sm: 4 },
          py: { xs: 4, sm: 5 },
          height: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #fafafa 0%, #ffffff 100%)",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
          transition: "all 0.3s ease-in-out",
          "&:hover": {
            boxShadow: "0 8px 30px rgba(139, 92, 246, 0.15)",
            transform: "translateY(-4px)",
            borderColor: "#a78bfa",
          },
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            mb: 0.5,
            fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2rem" },
            background: "linear-gradient(135deg, #1f2937 0%, #4b5563 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Still have questions?
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#6b7280",
            fontSize: { xs: "0.9rem", md: "1rem" },
            maxWidth: { xs: "100%", sm: "400px" },
            lineHeight: 1.6,
            px: { xs: 2, sm: 0 },
          }}
        >
          Please describe your case to receive the most accurate advice.
        </Typography>

        <Button
          variant="contained"
          sx={{
            mt: 1.5,
            px: { xs: 3, sm: 4 },
            py: 1.2,
            fontSize: { xs: "0.85rem", sm: "0.95rem" },
            fontWeight: "600",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
            color: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(139, 92, 246, 0.3)",
            transition: "all 0.3s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
              boxShadow: "0 6px 25px rgba(139, 92, 246, 0.4)",
              transform: "translateY(-2px)",
            },
            "&:active": {
              transform: "translateY(0)",
            },
          }}
        >
          Contact Us
        </Button>
      </Box>
    </Box>
  );
}

export default Question;
