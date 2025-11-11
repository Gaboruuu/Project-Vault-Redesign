import React from "react";
import {
  Avatar,
  Card,
  CardContent,
  Typography,
  IconButton,
  Stack,
  Box,
  Divider,
} from "@mui/material";
import {
  Instagram,
  Twitter,
  Facebook,
  GitHub,
  Email,
  Phone,
  LocationOn,
  LinkedIn,
  Language,
} from "@mui/icons-material";

function ProfileCard({ profileImage, onButtonClick }) {
  return (
    <Card
      elevation={8}
      sx={{
        background: "linear-gradient(19deg, #21d4fd 0%, #b721ff 100%)",
        color: "white",
        position: "sticky",
        top: "90px",
        maxHeight: "calc(100vh - 110px)",
        overflowY: "auto",
        "&::-webkit-scrollbar": {
          width: "8px",
        },
        "&::-webkit-scrollbar-track": {
          background: "rgba(255,255,255,0.1)",
          borderRadius: "10px",
        },
        "&::-webkit-scrollbar-thumb": {
          background: "rgba(255,255,255,0.3)",
          borderRadius: "10px",
          "&:hover": {
            background: "rgba(255,255,255,0.5)",
          },
        },
      }}
    >
      <CardContent sx={{ textAlign: "center", p: 4 }}>
        <Avatar
          src={profileImage}
          alt="Gabor Gabriel-Ionut"
          sx={{
            width: 200,
            height: 200,
            margin: "0 auto 24px",
            border: "6px solid rgba(255,255,255,0.3)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
          }}
        />

        <Typography variant="h4" fontWeight="700" gutterBottom>
          GABOR GABRIEL-IONUT
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            letterSpacing: 3,
            fontWeight: 300,
            mb: 3,
            opacity: 0.95,
          }}
        >
          UNDERGRADUATE STUDENT
        </Typography>

        <Divider sx={{ bgcolor: "rgba(255,255,255,0.3)", my: 3 }} />

        {/* Contact Info */}
        <Stack spacing={2} sx={{ mb: 3, textAlign: "left" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Phone fontSize="small" />
            <Typography variant="body2">0759127557</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Email fontSize="small" />
            <Typography variant="body2" sx={{ wordBreak: "break-word" }}>
              gabriel.gabor2016@gmail.com
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <LocationOn fontSize="small" />
            <Typography variant="body2">
              Sangeorz-Bai, Bistrita-Nasaud
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Language fontSize="small" />
            <Typography variant="body2">gaboruu.github.io</Typography>
          </Box>
        </Stack>

        <Divider sx={{ bgcolor: "rgba(255,255,255,0.3)", my: 3 }} />

        {/* Social Links */}
        <Stack direction="row" spacing={1} justifyContent="center">
          <IconButton
            onClick={() => onButtonClick("https://www.instagram.com/gaboruul/")}
            sx={{
              bgcolor: "white",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.9)",
                transform: "scale(1.1)",
              },
              transition: "all 0.3s",
            }}
          >
            <Instagram sx={{ color: "#E1306C" }} />
          </IconButton>
          <IconButton
            onClick={() => onButtonClick("https://twitter.com/gaboruuu")}
            sx={{
              bgcolor: "white",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.9)",
                transform: "scale(1.1)",
              },
              transition: "all 0.3s",
            }}
          >
            <Twitter sx={{ color: "#1DA1F2" }} />
          </IconButton>
          <IconButton
            onClick={() => onButtonClick("https://www.facebook.com/iamgoobi/")}
            sx={{
              bgcolor: "white",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.9)",
                transform: "scale(1.1)",
              },
              transition: "all 0.3s",
            }}
          >
            <Facebook sx={{ color: "#4267B2" }} />
          </IconButton>
          <IconButton
            onClick={() => onButtonClick("https://github.com/Gaboruuu")}
            sx={{
              bgcolor: "white",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.9)",
                transform: "scale(1.1)",
              },
              transition: "all 0.3s",
            }}
          >
            <GitHub sx={{ color: "#333" }} />
          </IconButton>
          <IconButton
            onClick={() =>
              onButtonClick("https://www.linkedin.com/in/gabriel-gabor")
            }
            sx={{
              bgcolor: "white",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.9)",
                transform: "scale(1.1)",
              },
              transition: "all 0.3s",
            }}
          >
            <LinkedIn sx={{ color: "#0077B5" }} />
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default ProfileCard;
