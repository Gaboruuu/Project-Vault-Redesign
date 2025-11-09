import { Box, Button } from "@mui/material";
import me from "../../../assets/images/about_page/about-me.jpg";
import { Link } from "react-router-dom";
import { Typography } from "@mui/material";

function SelfComp() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        py: 8,
        px: 4,
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <Box
        sx={{
          position: "relative",
        }}
      >
        <Box
          component="img"
          src={me}
          alt="Gabriel Gabor - Portfolio"
          sx={{
            width: "320px",
            height: "auto",
            borderRadius: "20px",
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
            transition: "all 0.4s ease",
            "&:hover": {
              transform: "scale(1.03) translateY(-5px)",
              boxShadow: "0 15px 50px rgba(139, 92, 246, 0.25)",
            },
          }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 2,
          maxWidth: "400px",
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            color: "#ffffffff",
            fontSize: { xs: "2rem", md: "2.5rem" },
            lineHeight: 1.2,
            position: "relative",
            "&::after": {
              content: '""',
              position: "absolute",
              bottom: "-8px",
              left: 0,
              width: "60px",
              height: "4px",
              background: "linear-gradient(90deg, #8b5cf6, #7c3aed)",
              borderRadius: "2px",
            },
            pb: 2,
          }}
        >
          About Me
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "white",
            fontSize: "1.05rem",
            lineHeight: 1.7,
            textAlign: "justify",
          }}
        >
          Learn more about my journey, skills, and passion for creating
          innovative solutions in the world of software development.
        </Typography>

        <Button
          variant="contained"
          component={Link}
          to="/about"
          sx={{
            mt: 2,
            px: 4,
            py: 1.3,
            fontSize: "0.95rem",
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
          Read More
        </Button>
      </Box>
    </Box>
  );
}

export default SelfComp;
