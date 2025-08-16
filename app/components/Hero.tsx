"use client";

import React from "react";
import { Box, Container, Typography, Button, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import { GitHub, LinkedIn, Download } from "@mui/icons-material";
import profileData from "../../data/profile.json";

const Hero: React.FC = () => {
  const theme = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <Box
      sx={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Animation */}
      <motion.div
        animate={{
          background: [
            `radial-gradient(circle at 20% 80%, ${theme.palette.primary.main}15 0%, transparent 50%)`,
            `radial-gradient(circle at 80% 20%, ${theme.palette.secondary.main}15 0%, transparent 50%)`,
            `radial-gradient(circle at 40% 40%, ${theme.palette.primary.main}15 0%, transparent 50%)`,
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              gap: 6,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            {/* Text Content */}
            <Box sx={{ flex: 1, maxWidth: { md: "60%" } }}>
              <motion.div variants={itemVariants}>
                <Typography
                  variant="h2"
                  component="h1"
                  sx={{
                    fontSize: { xs: "2.5rem", md: "3.5rem", lg: "4rem" },
                    fontWeight: 700,
                    mb: 2,
                    background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    lineHeight: 1.2,
                  }}
                >
                  {profileData.name}
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: "1.5rem", md: "2rem" },
                    fontWeight: 500,
                    color: "text.primary",
                    mb: 3,
                  }}
                >
                  {profileData.title}
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: "1rem", md: "1.25rem" },
                    color: "text.secondary",
                    mb: 4,
                    lineHeight: 1.6,
                    maxWidth: "500px",
                  }}
                >
                  {profileData.bio}
                </Typography>
              </motion.div>

              {/* Action Buttons */}
              <motion.div variants={itemVariants}>
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    flexWrap: "wrap",
                    justifyContent: { xs: "center", md: "flex-start" },
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="contained"
                      size="large"
                      startIcon={<GitHub />}
                      component="a"
                      href={`https://github.com/${profileData.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        px: 4,
                        py: 1.5,
                        borderRadius: 3,
                        textTransform: "none",
                        fontSize: "1.1rem",
                        fontWeight: 600,
                      }}
                    >
                      View GitHub
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outlined"
                      size="large"
                      startIcon={<LinkedIn />}
                      component="a"
                      href={`https://${profileData.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        px: 4,
                        py: 1.5,
                        borderRadius: 3,
                        textTransform: "none",
                        fontSize: "1.1rem",
                        fontWeight: 600,
                        borderWidth: 2,
                        "&:hover": {
                          borderWidth: 2,
                        },
                      }}
                    >
                      LinkedIn
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outlined"
                      size="large"
                      startIcon={<Download />}
                      sx={{
                        px: 4,
                        py: 1.5,
                        borderRadius: 3,
                        textTransform: "none",
                        fontSize: "1.1rem",
                        fontWeight: 600,
                        borderWidth: 2,
                        "&:hover": {
                          borderWidth: 2,
                        },
                      }}
                    >
                      Download CV
                    </Button>
                  </motion.div>
                </Box>
              </motion.div>
            </Box>

            {/* Profile Image */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              style={{ flex: 1, maxWidth: "400px" }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: { xs: 250, md: 350 },
                  height: { xs: 250, md: 350 },
                  mx: "auto",
                }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    position: "absolute",
                    inset: -10,
                    background: `conic-gradient(from 0deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
                    borderRadius: "50%",
                    opacity: 0.3,
                    zIndex: 0,
                  }}
                />
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: `4px solid ${theme.palette.background.paper}`,
                    backgroundImage: `url(${profileData.headshot})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    backgroundColor: theme.palette.grey[200],
                    zIndex: 1,
                  }}
                />
              </Box>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Hero;
