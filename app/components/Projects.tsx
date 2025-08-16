"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  ButtonGroup,
  Chip,
  IconButton,
  useTheme,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitHub,
  Launch,
  ArrowBackIos,
  ArrowForwardIos,
  FiberManualRecord,
  FiberManualRecordOutlined,
} from "@mui/icons-material";
import projectsData from "../../data/projects.json";

interface Project {
  id: string;
  title: string;
  description: string[];
  category: string;
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
}

interface GitHubRepo {
  name: string;
  description: string;
  html_url: string;
  homepage?: string;
  language: string;
  stargazers_count: number;
  updated_at: string;
}

const Projects: React.FC = () => {
  const theme = useTheme();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [projects] = useState<Project[]>(projectsData as Project[]);
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([]);

  // Fetch GitHub repositories
  useEffect(() => {
    const fetchGitHubRepos = async () => {
      try {
        const response = await fetch(
          "https://api.github.com/users/Vignesh31-sk/repos?sort=updated&per_page=6"
        );
        if (response.ok) {
          const repos = await response.json();
          setGithubRepos(repos);
        }
      } catch (error) {
        console.error("Error fetching GitHub repos:", error);
      }
    };

    fetchGitHubRepos();
  }, []);

  const categories = [
    "all",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const getFilteredProjects = () => {
    if (activeFilter === "all") {
      return projects;
    }
    return projects.filter((project) => project.category === activeFilter);
  };

  const filteredProjects = getFilteredProjects();

  // Reset current index when filter changes
  useEffect(() => {
    setCurrentProjectIndex(0);
  }, [activeFilter]);

  // Carousel navigation functions
  const nextProject = () => {
    setCurrentProjectIndex((prev) =>
      prev === filteredProjects.length - 1 ? 0 : prev + 1
    );
  };

  const prevProject = () => {
    setCurrentProjectIndex((prev) =>
      prev === 0 ? filteredProjects.length - 1 : prev - 1
    );
  };

  const goToProject = (index: number) => {
    setCurrentProjectIndex(index);
  };

  // Animation variants for carousel
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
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
            Featured Projects
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 6, maxWidth: 600, mx: "auto" }}
          >
            Explore my latest work and contributions
          </Typography>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Box sx={{ display: "flex", justifyContent: "center", mb: 6 }}>
            <ButtonGroup variant="outlined" sx={{ borderRadius: 3 }}>
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  variant={activeFilter === category ? "contained" : "outlined"}
                  sx={{
                    px: 3,
                    py: 1,
                    textTransform: "capitalize",
                    borderRadius: "0 !important",
                    "&:first-of-type": {
                      borderRadius: "24px 0 0 24px !important",
                    },
                    "&:last-of-type": {
                      borderRadius: "0 24px 24px 0 !important",
                    },
                  }}
                >
                  {category}
                </Button>
              ))}
            </ButtonGroup>
          </Box>
        </motion.div>

        {/* Projects Carousel */}
        {filteredProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Box sx={{ position: "relative", mb: 8 }}>
              {/* Desktop Navigation Arrows */}
              <IconButton
                onClick={prevProject}
                sx={{
                  position: "absolute",
                  left: { xs: -20, lg: -60 },
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 2,
                  bgcolor: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  display: { xs: "none", lg: "flex" },
                  "&:hover": {
                    bgcolor: theme.palette.primary.main,
                    color: "white",
                  },
                }}
              >
                <ArrowBackIos />
              </IconButton>

              <IconButton
                onClick={nextProject}
                sx={{
                  position: "absolute",
                  right: { xs: -20, lg: -60 },
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 2,
                  bgcolor: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  display: { xs: "none", lg: "flex" },
                  "&:hover": {
                    bgcolor: theme.palette.primary.main,
                    color: "white",
                  },
                }}
              >
                <ArrowForwardIos />
              </IconButton>

              {/* Carousel Content */}
              <AnimatePresence mode="wait" custom={1}>
                <motion.div
                  key={currentProjectIndex}
                  custom={1}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                >
                  <Card
                    sx={{
                      minHeight: { xs: "auto", lg: 500 },
                      maxHeight: { xs: "auto", lg: 600 },
                      background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.paper}90 100%)`,
                      backdropFilter: "blur(10px)",
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 3,
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: { xs: "column", lg: "row" },
                    }}
                  >
                    {/* Project Image */}
                    <Box
                      sx={{
                        width: { xs: "100%", lg: "45%" },
                        height: { xs: 250, lg: "100%" },
                        position: "relative",
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "grey.100",
                      }}
                    >
                      <Box
                        component="img"
                        src={filteredProjects[currentProjectIndex].image}
                        alt={filteredProjects[currentProjectIndex].title}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          objectPosition: "center",
                          transition: "transform 0.3s ease",
                          "&:hover": {
                            transform: "scale(1.05)",
                          },
                        }}
                        onError={(e) => {
                          e.currentTarget.style.objectFit = "cover";
                        }}
                      />
                    </Box>

                    {/* Project Content */}
                    <Box
                      sx={{
                        width: { xs: "100%", lg: "55%" },
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <CardContent
                        sx={{
                          flex: 1,
                          p: 4,
                          display: "flex",
                          flexDirection: "column",
                          overflow: "auto",
                          maxHeight: { xs: "auto", lg: "100%" },
                          // Hide scrollbar but keep functionality
                          "&::-webkit-scrollbar": {
                            display: "none",
                          },
                          msOverflowStyle: "none",
                          scrollbarWidth: "none",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 2,
                          }}
                        >
                          <Typography
                            variant="h4"
                            component="h3"
                            sx={{
                              fontWeight: 700,
                              color: "text.primary",
                              flex: 1,
                            }}
                          >
                            {filteredProjects[currentProjectIndex].title}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              bgcolor: theme.palette.primary.main + "20",
                              color: theme.palette.primary.main,
                              px: 2,
                              py: 0.5,
                              borderRadius: 2,
                              fontWeight: 600,
                              textTransform: "uppercase",
                            }}
                          >
                            {filteredProjects[currentProjectIndex].category}
                          </Typography>
                        </Box>

                        <Typography
                          variant="h6"
                          sx={{
                            mb: 3,
                            fontWeight: 500,
                            color: "text.secondary",
                          }}
                        >
                          Project Overview
                        </Typography>

                        <Box
                          sx={{
                            mb: 4,
                            flex: 1,
                            overflow: "auto",
                            maxHeight: "200px",
                            // Hide scrollbar but keep functionality
                            "&::-webkit-scrollbar": {
                              display: "none",
                            },
                            msOverflowStyle: "none",
                            scrollbarWidth: "none",
                          }}
                        >
                          <Typography
                            variant="body1"
                            color="text.secondary"
                            sx={{
                              mb: 2,
                              lineHeight: 1.7,
                              fontWeight: 500,
                            }}
                          >
                            Key Features:
                          </Typography>
                          <Box component="ul" sx={{ m: 0, pl: 2 }}>
                            {filteredProjects[
                              currentProjectIndex
                            ].description.map((point, index) => (
                              <Typography
                                key={index}
                                component="li"
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                  mb: 1,
                                  lineHeight: 1.6,
                                  wordWrap: "break-word",
                                  overflowWrap: "break-word",
                                }}
                              >
                                {point}
                              </Typography>
                            ))}
                          </Box>
                        </Box>

                        {/* Technologies */}
                        <Box sx={{ mb: 4 }}>
                          <Box
                            sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
                          >
                            {filteredProjects[
                              currentProjectIndex
                            ].techStack.map((tech, index) => (
                              <Chip
                                key={index}
                                label={tech}
                                size="small"
                                sx={{
                                  backgroundColor: `${theme.palette.secondary.main}15`,
                                  color: theme.palette.secondary.main,
                                  fontWeight: 500,
                                  border: `1px solid ${theme.palette.secondary.main}30`,
                                  "&:hover": {
                                    backgroundColor: `${theme.palette.secondary.main}25`,
                                  },
                                }}
                              />
                            ))}
                          </Box>
                        </Box>

                        {/* Action Buttons */}
                        <Box sx={{ display: "flex", gap: 2, mt: "auto" }}>
                          <Button
                            variant="contained"
                            startIcon={<GitHub />}
                            component="a"
                            href={
                              filteredProjects[currentProjectIndex].githubUrl
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              borderRadius: 2,
                              textTransform: "none",
                              fontWeight: 600,
                              px: 3,
                              py: 1.5,
                            }}
                          >
                            View Code
                          </Button>
                          {filteredProjects[currentProjectIndex].liveUrl && (
                            <Button
                              variant="outlined"
                              startIcon={<Launch />}
                              component="a"
                              href={
                                filteredProjects[currentProjectIndex].liveUrl
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              sx={{
                                borderRadius: 2,
                                textTransform: "none",
                                fontWeight: 600,
                                px: 3,
                                py: 1.5,
                              }}
                            >
                              Live Demo
                            </Button>
                          )}
                        </Box>
                      </CardContent>
                    </Box>
                  </Card>
                </motion.div>
              </AnimatePresence>

              {/* Pagination Dots */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  mt: 4,
                  gap: 1,
                }}
              >
                {filteredProjects.map((_, index) => (
                  <IconButton
                    key={index}
                    onClick={() => goToProject(index)}
                    sx={{
                      p: 0.5,
                      color:
                        index === currentProjectIndex
                          ? theme.palette.primary.main
                          : theme.palette.text.disabled,
                    }}
                  >
                    {index === currentProjectIndex ? (
                      <FiberManualRecord sx={{ fontSize: 12 }} />
                    ) : (
                      <FiberManualRecordOutlined sx={{ fontSize: 12 }} />
                    )}
                  </IconButton>
                ))}
              </Box>

              {/* Mobile Navigation */}
              <Box
                sx={{
                  display: { xs: "flex", lg: "none" },
                  justifyContent: "space-between",
                  mt: 3,
                  px: 2,
                }}
              >
                <Button
                  onClick={prevProject}
                  startIcon={<ArrowBackIos />}
                  variant="outlined"
                  sx={{ borderRadius: 2 }}
                >
                  Previous
                </Button>
                <Button
                  onClick={nextProject}
                  endIcon={<ArrowForwardIos />}
                  variant="outlined"
                  sx={{ borderRadius: 2 }}
                >
                  Next
                </Button>
              </Box>
            </Box>
          </motion.div>
        )}

        {/* GitHub Repositories Section */}
        {githubRepos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h4"
              component="h3"
              align="center"
              sx={{
                mb: 4,
                fontWeight: 600,
                color: "text.primary",
              }}
            >
              Latest GitHub Repositories
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(2, 1fr)",
                  lg: "repeat(3, 1fr)",
                },
                gap: 3,
              }}
            >
              {githubRepos.slice(0, 6).map((repo, index) => (
                <motion.div
                  key={repo.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.paper}90 100%)`,
                      backdropFilter: "blur(10px)",
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 2,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        boxShadow: `0 10px 30px ${theme.palette.primary.main}20`,
                        borderColor: theme.palette.primary.main,
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 2,
                        }}
                      >
                        <Typography
                          variant="h6"
                          component="h4"
                          sx={{ fontWeight: 600, color: "text.primary" }}
                        >
                          {repo.name}
                        </Typography>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ mr: 1 }}
                          >
                            {repo.stargazers_count}
                          </Typography>
                        </Box>
                      </Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2, lineHeight: 1.6 }}
                      >
                        {repo.description || "No description available"}
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Chip
                          label={repo.language || "Unknown"}
                          size="small"
                          sx={{
                            backgroundColor: `${theme.palette.primary.main}15`,
                            color: theme.palette.primary.main,
                            fontWeight: 500,
                          }}
                        />
                        <IconButton
                          component="a"
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="small"
                          sx={{ color: "text.secondary" }}
                        >
                          <GitHub />
                        </IconButton>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        )}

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
              🚀 Want to See More?
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Check out my complete portfolio on GitHub for more projects and
              contributions.
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<GitHub />}
              component="a"
              href="https://github.com/Vignesh31-sk"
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
              Visit GitHub Profile
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Projects;
