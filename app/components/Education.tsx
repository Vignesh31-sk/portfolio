"use client";

import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  School,
  CalendarToday,
  LocationOn,
  Grade,
  BookOutlined,
} from "@mui/icons-material";
import educationData from "../../data/education.json";

interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  location: string;
  grade: string;
  description: string;
  logo: string;
}

const Education: React.FC = () => {
  const theme = useTheme();
  const education = educationData as Education[];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <Box sx={{ py: 8, backgroundColor: theme.palette.background.default }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h3"
            component="h2"
            align="center"
            sx={{
              mb: 2,
              fontWeight: 700,
              background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Education Background
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: "600px", mx: "auto" }}
          >
            My academic journey and the foundation that shaped my technical
            expertise
          </Typography>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Box sx={{ position: "relative" }}>
            {/* Timeline Line */}
            <Box
              sx={{
                position: "absolute",
                left: { xs: "20px", md: "50%" },
                transform: { md: "translateX(-50%)" },
                top: 0,
                bottom: 0,
                width: "4px",
                background: `linear-gradient(to bottom, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                borderRadius: 2,
                zIndex: 0,
              }}
            />

            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                variants={itemVariants}
                style={{
                  position: "relative",
                  marginBottom: index === education.length - 1 ? 0 : "4rem",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: {
                      xs: "column",
                      md: index % 2 === 0 ? "row" : "row-reverse",
                    },
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  {/* Timeline Dot with Logo */}
                  <Box
                    sx={{
                      position: { xs: "absolute", md: "static" },
                      left: { xs: "4px", md: "auto" },
                      top: { xs: "20px", md: "auto" },
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: theme.palette.background.paper,
                      border: `4px solid ${theme.palette.primary.main}`,
                      zIndex: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: `0 0 0 4px ${theme.palette.primary.main}40`,
                    }}
                  >
                    <School
                      sx={{ fontSize: 16, color: theme.palette.primary.main }}
                    />
                  </Box>

                  {/* Content Card */}
                  <Box sx={{ flex: 1, pl: { xs: 6, md: 0 } }}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Card
                        sx={{
                          maxWidth: { md: "600px" },
                          ml: { md: index % 2 === 0 ? 0 : "auto" },
                          mr: { md: index % 2 === 0 ? "auto" : 0 },
                          background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.paper}90 100%)`,
                          backdropFilter: "blur(10px)",
                          border: `2px solid ${theme.palette.divider}`,
                          borderRadius: 3,
                          overflow: "hidden",
                          transition: "all 0.3s ease",
                          "&:hover": {
                            borderColor: theme.palette.primary.main,
                            boxShadow: `0 20px 40px ${theme.palette.primary.main}20`,
                          },
                        }}
                      >
                        <CardContent sx={{ p: 4 }}>
                          {/* Institution Header */}
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              mb: 2,
                            }}
                          >
                            <Avatar
                              src={edu.logo}
                              sx={{
                                width: 50,
                                height: 50,
                                backgroundColor: theme.palette.primary.main,
                              }}
                            >
                              <School />
                            </Avatar>
                            <Box>
                              <Typography
                                variant="h6"
                                component="h3"
                                sx={{
                                  fontWeight: 600,
                                  color: "text.primary",
                                  lineHeight: 1.2,
                                }}
                              >
                                {edu.institution}
                              </Typography>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 0.5,
                                  mt: 0.5,
                                }}
                              >
                                <LocationOn
                                  fontSize="small"
                                  color="secondary"
                                />
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {edu.location}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>

                          {/* Degree Information */}
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 700,
                              mb: 1,
                              color: theme.palette.primary.main,
                              lineHeight: 1.3,
                            }}
                          >
                            {edu.degree}
                          </Typography>

                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 500,
                              mb: 3,
                              color: "text.secondary",
                            }}
                          >
                            {edu.field}
                          </Typography>

                          {/* Details Grid */}
                          <Box
                            sx={{
                              display: "grid",
                              gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, 1fr)",
                              },
                              gap: 2,
                              mb: 3,
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                              }}
                            >
                              <CalendarToday
                                fontSize="small"
                                color="secondary"
                              />
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {edu.duration}
                              </Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                              }}
                            >
                              <Grade fontSize="small" color="secondary" />
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                <strong>{edu.grade}</strong>
                              </Typography>
                            </Box>
                          </Box>

                          {/* Description */}
                          <Box
                            sx={{
                              p: 3,
                              backgroundColor: `${theme.palette.primary.main}08`,
                              borderRadius: 2,
                              border: `1px solid ${theme.palette.primary.main}20`,
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                mb: 1,
                              }}
                            >
                              <BookOutlined fontSize="small" color="primary" />
                              <Typography
                                variant="subtitle2"
                                color="primary"
                                sx={{ fontWeight: 600 }}
                              >
                                Highlights
                              </Typography>
                            </Box>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ lineHeight: 1.7 }}
                            >
                              {edu.description}
                            </Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </motion.div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              mt: 8,
              p: 4,
              background: `linear-gradient(135deg, ${theme.palette.primary.main}10, ${theme.palette.secondary.main}10)`,
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
              textAlign: "center",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              📚 Continuous Learning
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              My educational journey doesn&apos;t stop here. I&apos;m constantly
              learning new technologies, taking online courses, and staying
              updated with the latest industry trends.
            </Typography>

            {/* Quick Stats */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: 3,
                mt: 4,
              }}
            >
              <Box>
                <Typography
                  variant="h4"
                  color="primary.main"
                  sx={{ fontWeight: 700 }}
                >
                  4+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Years of Study
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="h4"
                  color="secondary.main"
                  sx={{ fontWeight: 700 }}
                >
                  8.5
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Current CGPA
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="h4"
                  color="success.main"
                  sx={{ fontWeight: 700 }}
                >
                  CSE
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Specialization
                </Typography>
              </Box>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Education;
