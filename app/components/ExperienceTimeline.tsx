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
  useTheme,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import {
  Work,
  CalendarToday,
  LocationOn,
  ExpandMore,
  ExpandLess,
  Business,
} from "@mui/icons-material";
import experienceData from "../../data/experience.json";

interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate: string | null;
  description: string;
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
        ease: "easeOut",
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
            My journey through various roles and the impact I've made in each
            position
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
                  marginBottom: "3rem",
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
                  {/* Timeline Dot */}
                  <Box
                    sx={{
                      position: { xs: "absolute", md: "static" },
                      left: { xs: "12px", md: "auto" },
                      top: { xs: "20px", md: "auto" },
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      backgroundColor: experience.current
                        ? theme.palette.secondary.main
                        : theme.palette.primary.main,
                      border: `4px solid ${theme.palette.background.paper}`,
                      zIndex: 2,
                      boxShadow: `0 0 0 4px ${
                        experience.current
                          ? theme.palette.secondary.main
                          : theme.palette.primary.main
                      }40`,
                    }}
                  />

                  {/* Content Card */}
                  <Box sx={{ flex: 1, pl: { xs: 6, md: 0 } }}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Card
                        sx={{
                          maxWidth: { md: "500px" },
                          ml: { md: index % 2 === 0 ? 0 : "auto" },
                          mr: { md: index % 2 === 0 ? "auto" : 0 },
                          background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`,
                          border: `2px solid ${theme.palette.divider}`,
                          borderRadius: 3,
                          overflow: "visible",
                          position: "relative",
                          "&:hover": {
                            borderColor: theme.palette.primary.main,
                            boxShadow: `0 10px 30px ${theme.palette.primary.main}20`,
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

                        <CardContent sx={{ p: 3 }}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              mb: 1,
                            }}
                          >
                            <Business color="primary" />
                            <Typography
                              variant="h6"
                              component="h3"
                              sx={{ fontWeight: 600, color: "text.primary" }}
                            >
                              {experience.company}
                            </Typography>
                          </Box>

                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 700,
                              mb: 2,
                              color: theme.palette.primary.main,
                            }}
                          >
                            {experience.position}
                          </Typography>

                          <Box
                            sx={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: 2,
                              mb: 2,
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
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
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                              }}
                            >
                              <LocationOn fontSize="small" color="secondary" />
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {experience.location}
                              </Typography>
                            </Box>
                            <Chip
                              label={experience.type}
                              size="small"
                              variant="outlined"
                              color="primary"
                            />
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
                                    backgroundColor: `${theme.palette.primary.main}15`,
                                    color: theme.palette.primary.main,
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
                            sx={{ textTransform: "none", fontWeight: 600 }}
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
                                pt: 2,
                                borderTop: `1px solid ${theme.palette.divider}`,
                              }}
                            >
                              <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ lineHeight: 1.7 }}
                              >
                                {experience.description}
                              </Typography>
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
              I'm always open to discussing new opportunities and exciting
              projects. Let's connect and see how we can work together!
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default ExperienceTimeline;
