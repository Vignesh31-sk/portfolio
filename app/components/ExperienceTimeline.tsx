"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Collapse,
  Avatar,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  Work,
  CalendarToday,
  LocationOn,
  ExpandMore,
  ExpandLess,
  Business,
  Grade,
} from "@mui/icons-material";
import experienceData from "../../data/experience.json";

interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate: string | null;
  description: string[];
  techStack: string[];
  location: string;
  type: string;
  current: boolean;
}

const ExperienceTimeline: React.FC = () => {
  const theme = useTheme();
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const experiences = experienceData as Experience[];

  const handleExpandClick = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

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
    <Box sx={{ py: 8, backgroundColor: theme.palette.background.paper }}>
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
            Professional Experience
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: "600px", mx: "auto" }}
          >
            My journey through various roles and the impact I&apos;ve made in
            each position
          </Typography>
        </motion.div>

        {/* Timeline */}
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

            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                variants={itemVariants}
                style={{
                  position: "relative",
                  marginBottom: index === experiences.length - 1 ? 0 : "4rem",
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
                  {/* Timeline Dot with Icon */}
                  <Box
                    sx={{
                      position: { xs: "absolute", md: "static" },
                      left: { xs: "4px", md: "auto" },
                      top: { xs: "20px", md: "auto" },
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: theme.palette.background.paper,
                      border: `4px solid ${
                        experience.current
                          ? theme.palette.secondary.main
                          : theme.palette.primary.main
                      }`,
                      zIndex: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: `0 0 0 4px ${
                        experience.current
                          ? theme.palette.secondary.main
                          : theme.palette.primary.main
                      }40`,
                    }}
                  >
                    <Work
                      sx={{
                        fontSize: 16,
                        color: experience.current
                          ? theme.palette.secondary.main
                          : theme.palette.primary.main,
                      }}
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
                          position: "relative",
                          transition: "all 0.3s ease",
                          "&:hover": {
                            borderColor: experience.current
                              ? theme.palette.secondary.main
                              : theme.palette.primary.main,
                            boxShadow: `0 20px 40px ${
                              experience.current
                                ? theme.palette.secondary.main
                                : theme.palette.primary.main
                            }20`,
                          },
                        }}
                      >
                        {/* Current Badge */}
                        {experience.current && (
                          <Box
                            sx={{
                              position: "absolute",
                              top: -10,
                              right: 20,
                              zIndex: 3,
                            }}
                          >
                            <Chip
                              label="Current"
                              color="secondary"
                              size="small"
                              sx={{
                                fontWeight: 600,
                                fontSize: "0.75rem",
                              }}
                            />
                          </Box>
                        )}

                        <CardContent sx={{ p: 4 }}>
                          {/* Company Header */}
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              mb: 2,
                            }}
                          >
                            <Avatar
                              sx={{
                                width: 50,
                                height: 50,
                                backgroundColor: experience.current
                                  ? theme.palette.secondary.main
                                  : theme.palette.primary.main,
                              }}
                            >
                              <Business />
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
                                {experience.company}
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
                                  {experience.location}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>

                          {/* Position Information */}
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 700,
                              mb: 1,
                              color: experience.current
                                ? theme.palette.secondary.main
                                : theme.palette.primary.main,
                              lineHeight: 1.3,
                            }}
                          >
                            {experience.position}
                          </Typography>

                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 500,
                              mb: 3,
                              color: "text.secondary",
                            }}
                          >
                            {experience.type}
                          </Typography>

                          {/* Details Grid */}
                          <Box
                            sx={{
                              display: "grid",
                              gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(1, 1fr)",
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
                                {experience.duration}
                              </Typography>
                            </Box>
                          </Box>

                          {/* Tech Stack */}
                          <Box sx={{ mb: 3 }}>
                            <Typography
                              variant="subtitle2"
                              sx={{ mb: 1, fontWeight: 600 }}
                            >
                              Technologies Used:
                            </Typography>
                            <Box
                              sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
                            >
                              {experience.techStack.map((tech) => (
                                <Chip
                                  key={tech}
                                  label={tech}
                                  size="small"
                                  sx={{
                                    backgroundColor: `${
                                      experience.current
                                        ? theme.palette.secondary.main
                                        : theme.palette.primary.main
                                    }15`,
                                    color: experience.current
                                      ? theme.palette.secondary.main
                                      : theme.palette.primary.main,
                                    fontWeight: 500,
                                  }}
                                />
                              ))}
                            </Box>
                          </Box>

                          {/* Expand Button */}
                          <Button
                            onClick={() => handleExpandClick(experience.id)}
                            endIcon={
                              expandedCard === experience.id ? (
                                <ExpandLess />
                              ) : (
                                <ExpandMore />
                              )
                            }
                            sx={{
                              textTransform: "none",
                              fontWeight: 600,
                              color: experience.current
                                ? theme.palette.secondary.main
                                : theme.palette.primary.main,
                            }}
                          >
                            {expandedCard === experience.id
                              ? "Show Less"
                              : "Show Details"}
                          </Button>

                          {/* Collapsible Description */}
                          <Collapse in={expandedCard === experience.id}>
                            <Box
                              sx={{
                                mt: 2,
                                p: 3,
                                backgroundColor: `${
                                  experience.current
                                    ? theme.palette.secondary.main
                                    : theme.palette.primary.main
                                }08`,
                                borderRadius: 2,
                                border: `1px solid ${
                                  experience.current
                                    ? theme.palette.secondary.main
                                    : theme.palette.primary.main
                                }20`,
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
                                <Grade
                                  fontSize="small"
                                  sx={{
                                    color: experience.current
                                      ? theme.palette.secondary.main
                                      : theme.palette.primary.main,
                                  }}
                                />
                                <Typography
                                  variant="subtitle2"
                                  sx={{
                                    fontWeight: 600,
                                    color: experience.current
                                      ? theme.palette.secondary.main
                                      : theme.palette.primary.main,
                                  }}
                                >
                                  Role Details
                                </Typography>
                              </Box>
                              <Box component="ul" sx={{ m: 0, pl: 2 }}>
                                {experience.description.map((point, index) => (
                                  <Typography
                                    key={index}
                                    component="li"
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ lineHeight: 1.7, mb: 1 }}
                                  >
                                    {point}
                                  </Typography>
                                ))}
                              </Box>
                            </Box>
                          </Collapse>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </motion.div>

        {/* Call to Action */}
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
              💼 Ready for New Opportunities
            </Typography>
            <Typography variant="body1" color="text.secondary">
              I&apos;m always open to discussing new opportunities and exciting
              projects. Let&apos;s connect and see how we can work together!
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default ExperienceTimeline;
