"use client";

import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Switch,
  Box,
  Avatar,
  Container,
  useTheme,
} from "@mui/material";
import {
  GitHub,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
  LightMode,
  DarkMode,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useTheme as useCustomTheme } from "../contexts/ThemeContext";
import profileData from "../../data/profile.json";

const Header: React.FC = () => {
  const theme = useTheme();
  const { isDarkMode, toggleTheme } = useCustomTheme();

  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: theme.palette.background.paper,
          borderBottom: `1px solid ${theme.palette.divider}`,
          backdropFilter: "blur(10px)",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: "space-between", py: 2 }}>
            {/* Profile Section */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Avatar
                  src={profileData.headshot}
                  alt={profileData.name}
                  sx={{
                    width: 60,
                    height: 60,
                    border: `3px solid ${theme.palette.primary.main}`,
                  }}
                />
              </motion.div>

              <Box>
                <Typography
                  variant="h5"
                  component="h1"
                  color="text.primary"
                  sx={{ fontWeight: 700, mb: 0.5 }}
                >
                  {profileData.name}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                >
                  <LocationOn fontSize="small" />
                  {profileData.location}
                </Typography>
              </Box>
            </Box>

            {/* Contact & Social Links */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconButton
                  component="a"
                  href={`mailto:${profileData.email}`}
                  color="primary"
                  size="large"
                >
                  <Email />
                </IconButton>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconButton
                  component="a"
                  href={`tel:${profileData.phone}`}
                  color="primary"
                  size="large"
                >
                  <Phone />
                </IconButton>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconButton
                  component="a"
                  href={`https://github.com/${profileData.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="primary"
                  size="large"
                >
                  <GitHub />
                </IconButton>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconButton
                  component="a"
                  href={`https://${profileData.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="primary"
                  size="large"
                >
                  <LinkedIn />
                </IconButton>
              </motion.div>

              {/* Theme Toggle */}
              <Box sx={{ display: "flex", alignItems: "center", ml: 2 }}>
                <LightMode
                  sx={{ color: isDarkMode ? "text.secondary" : "primary.main" }}
                />
                <Switch
                  checked={isDarkMode}
                  onChange={toggleTheme}
                  color="primary"
                  sx={{ mx: 1 }}
                />
                <DarkMode
                  sx={{ color: isDarkMode ? "primary.main" : "text.secondary" }}
                />
              </Box>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </motion.div>
  );
};

export default Header;
