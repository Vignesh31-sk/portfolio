"use client";

import React from "react";
import {
  Box,
  Container,
  Typography,
  IconButton,
  useTheme,
  Divider,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  GitHub,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
  Favorite,
} from "@mui/icons-material";
import profileData from "../../data/profile.json";

const Footer: React.FC = () => {
  const theme = useTheme();

  const socialLinks = [
    {
      icon: <GitHub />,
      url: `https://github.com/${profileData.github}`,
      label: "GitHub",
    },
    {
      icon: <LinkedIn />,
      url: `https://${profileData.linkedin}`,
      label: "LinkedIn",
    },
    {
      icon: <Email />,
      url: `mailto:${profileData.email}`,
      label: "Email",
    },
    {
      icon: <Phone />,
      url: `tel:${profileData.phone}`,
      label: "Phone",
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        backgroundColor: theme.palette.background.paper,
        borderTop: `1px solid ${theme.palette.divider}`,
        mt: 8,
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Main Footer Content */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 4,
              mb: 4,
            }}
          >
            {/* Personal Info */}
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {profileData.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {profileData.title}
              </Typography>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}
              >
                <LocationOn fontSize="small" color="secondary" />
                <Typography variant="body2" color="text.secondary">
                  {profileData.location}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ lineHeight: 1.6 }}
              >
                {profileData.bio}
              </Typography>
            </Box>

            {/* Quick Links */}
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Quick Links
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {[
                  "Skills",
                  "Experience",
                  "Projects",
                  "Education",
                  "Achievements",
                ].map((link) => (
                  <Typography
                    key={link}
                    variant="body2"
                    component="a"
                    href={`#${link.toLowerCase()}`}
                    sx={{
                      color: "text.secondary",
                      textDecoration: "none",
                      transition: "color 0.3s ease",
                      "&:hover": {
                        color: "primary.main",
                      },
                    }}
                  >
                    {link}
                  </Typography>
                ))}
              </Box>
            </Box>

            {/* Contact & Social */}
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Let&apos;s Connect
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                I&apos;m always open to discussing new opportunities and
                interesting projects.
              </Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {socialLinks.map((link) => (
                  <motion.div
                    key={link.label}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IconButton
                      component="a"
                      href={link.url}
                      target={link.url.startsWith("http") ? "_blank" : "_self"}
                      rel={
                        link.url.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      sx={{
                        color: "text.secondary",
                        backgroundColor: `${theme.palette.primary.main}10`,
                        "&:hover": {
                          backgroundColor: theme.palette.primary.main,
                          color: "white",
                        },
                      }}
                    >
                      {link.icon}
                    </IconButton>
                  </motion.div>
                ))}
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Bottom Footer */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary" align="center">
              © {new Date().getFullYear()} {profileData.name}. All rights
              reserved.
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography variant="body2" color="text.secondary">
                Made with
              </Typography>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Favorite sx={{ color: "red", fontSize: 16 }} />
              </motion.div>
              <Typography variant="body2" color="text.secondary">
                using Next.js & Material-UI
              </Typography>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Footer;
