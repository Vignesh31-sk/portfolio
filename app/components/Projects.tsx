"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  ButtonGroup,
  Chip,
  IconButton,
  useTheme,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { GitHub, Launch, Code, Star, Visibility } from "@mui/icons-material";
import projectsData from "../../data/projects.json";

interface Project {
  id: string;
  title: string;
  description: string[];
  image: string;
  techStack: string[];
  category: string;
  year: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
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
  const [projects, setProjects] = useState<Project[]>(
    projectsData as Project[]
  );
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch GitHub repositories
  useEffect(() => {
    const fetchGitHubRepos = async () => {
      setIsLoading(true);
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
      } finally {
        setIsLoading(false);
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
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
            Featured Projects
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 6, maxWidth: "600px", mx: "auto" }}
          >
            A showcase of my recent work and personal projects that demonstrate
            my skills and passion for development
          </Typography>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Box sx={{ display: "flex", justifyContent: "center", mb: 6 }}>
            <ButtonGroup
              variant="outlined"
              size="large"
              sx={{ flexWrap: "wrap" }}
            >
              {categories.map((category, index) => (
                <Button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  variant={activeFilter === category ? "contained" : "outlined"}
                  sx={{
                    px: 3,
                    py: 1,
                    textTransform: "capitalize",
                    fontWeight: 600,
                    borderRadius:
                      index === 0
                        ? "20px 0 0 20px"
                        : index === categories.length - 1
                        ? "0 20px 20px 0"
                        : "0",
                    minWidth: "120px",
                  }}
                >
                  {category === "all" ? "All Projects" : category}
                </Button>
              ))}
            </ButtonGroup>
          </Box>
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(2, 1fr)",
                  lg: "repeat(3, 1fr)",
                },
                gap: 4,
                mb: 8,
              }}
            >
              {getFilteredProjects().map((project) => (
                <motion.div
                  key={`${project.id}-${activeFilter}`}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      background:
                        theme.palette.mode === "dark"
                          ? "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"
                          : "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                      backdropFilter: "blur(20px)",
                      border: `1px solid ${
                        theme.palette.mode === "dark" ? "#2d3748" : "#e2e8f0"
                      }`,
                      borderRadius: 4,
                      overflow: "hidden",
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      position: "relative",
                      boxShadow:
                        theme.palette.mode === "dark"
                          ? "0 10px 30px rgba(0, 0, 0, 0.3)"
                          : "0 10px 30px rgba(0, 0, 0, 0.1)",
                      "&:hover": {
                        boxShadow:
                          theme.palette.mode === "dark"
                            ? `0 25px 50px rgba(14, 165, 233, 0.15), 0 0 0 1px ${theme.palette.primary.main}40`
                            : `0 25px 50px rgba(14, 165, 233, 0.15), 0 0 0 1px ${theme.palette.primary.main}40`,
                        borderColor: theme.palette.primary.main,
                      },
                    }}
                  >
                    {project.featured && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: 20,
                          right: 20,
                          zIndex: 3,
                        }}
                      >
                        <Chip
                          label="Featured Project"
                          sx={{
                            background:
                              "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            color: "white",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            border: "none",
                            "& .MuiChip-label": {
                              px: 2,
                            },
                          }}
                        />
                      </Box>
                    )}

                    {/* Project Image/Preview */}
                    <Box
                      sx={{
                        height: 280,
                        position: "relative",
                        overflow: "hidden",
                        background:
                          theme.palette.mode === "dark"
                            ? "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
                            : "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
                        backgroundImage: project.image
                          ? `url(${project.image})`
                          : "none",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: project.image
                            ? `linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 100%)`
                            : `linear-gradient(135deg, ${theme.palette.primary.main}10, ${theme.palette.secondary.main}10)`,
                          opacity: project.image ? 0.8 : 0,
                          transition: "opacity 0.3s ease",
                        },
                        "&:hover::before": {
                          opacity: project.image ? 0.9 : 1,
                        },
                      }}
                    >
                      {/* Project Title Overlay */}
                      <Box
                        sx={{
                          textAlign: "center",
                          p: 4,
                          position: "relative",
                          zIndex: 2,
                          background: project.image
                            ? "rgba(0, 0, 0, 0.3)"
                            : "transparent",
                          borderRadius: project.image ? 2 : 0,
                          backdropFilter: project.image ? "blur(10px)" : "none",
                        }}
                      >
                        <Typography
                          variant="h3"
                          sx={{
                            fontWeight: 700,
                            fontSize: { xs: "2rem", md: "2.5rem" },
                            background: project.image
                              ? "linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)"
                              : theme.palette.mode === "dark"
                              ? "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)"
                              : "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                            backgroundClip: "text",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            mb: 1,
                            letterSpacing: "-0.02em",
                            textShadow: project.image
                              ? "0 2px 4px rgba(0,0,0,0.3)"
                              : "none",
                          }}
                        >
                          {project.title}
                        </Typography>
                        <Typography
                          variant="subtitle1"
                          sx={{
                            color: project.image
                              ? "rgba(255, 255, 255, 0.9)"
                              : "text.secondary",
                            fontSize: "0.95rem",
                            fontWeight: 500,
                            opacity: 0.9,
                            textShadow: project.image
                              ? "0 1px 2px rgba(0,0,0,0.5)"
                              : "none",
                          }}
                        >
                          {project.description[0]}
                        </Typography>
                      </Box>

                      {/* Decorative Elements - Only show when no image */}
                      {!project.image && (
                        <>
                          <Box
                            sx={{
                              position: "absolute",
                              top: 20,
                              left: 20,
                              width: 60,
                              height: 60,
                              borderRadius: "50%",
                              background: `linear-gradient(135deg, ${theme.palette.primary.main}20, ${theme.palette.secondary.main}20)`,
                              opacity: 0.3,
                            }}
                          />
                          <Box
                            sx={{
                              position: "absolute",
                              bottom: 20,
                              right: 20,
                              width: 40,
                              height: 40,
                              borderRadius: "50%",
                              background: `linear-gradient(135deg, ${theme.palette.secondary.main}20, ${theme.palette.primary.main}20)`,
                              opacity: 0.3,
                            }}
                          />
                        </>
                      )}
                    </Box>

                    <CardContent
                      sx={{
                        p: 4,
                        height: "calc(100% - 280px)",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      {/* Project Details */}
                      <Box sx={{ mb: 3 }}>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            lineHeight: 1.7,
                            fontSize: "0.9rem",
                          }}
                        >
                          {project.description.slice(1, 3).join(". ")}.
                        </Typography>
                      </Box>

                      {/* Tech Stack */}
                      <Box sx={{ mb: 4 }}>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                          {project.techStack.map((tech) => (
                            <Chip
                              key={tech}
                              label={tech}
                              size="small"
                              sx={{
                                backgroundColor:
                                  theme.palette.mode === "dark"
                                    ? `${theme.palette.primary.main}15`
                                    : `${theme.palette.primary.main}08`,
                                color: theme.palette.primary.main,
                                fontWeight: 600,
                                fontSize: "0.75rem",
                                border: `1px solid ${theme.palette.primary.main}20`,
                                "&:hover": {
                                  backgroundColor: `${theme.palette.primary.main}25`,
                                  transform: "translateY(-1px)",
                                },
                                transition: "all 0.2s ease",
                              }}
                            />
                          ))}
                        </Box>
                      </Box>

                      {/* Action Buttons */}
                      <Box sx={{ display: "flex", gap: 2, mt: "auto" }}>
                        {project.githubUrl && (
                          <IconButton
                            component="a"
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              backgroundColor:
                                theme.palette.mode === "dark"
                                  ? "#374151"
                                  : "#f3f4f6",
                              color: "text.primary",
                              "&:hover": {
                                backgroundColor: theme.palette.primary.main,
                                color: "white",
                                transform: "translateY(-2px)",
                              },
                              transition: "all 0.2s ease",
                              p: 1.5,
                            }}
                          >
                            <GitHub />
                          </IconButton>
                        )}
                        {project.liveUrl && (
                          <IconButton
                            component="a"
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              backgroundColor:
                                theme.palette.mode === "dark"
                                  ? "#374151"
                                  : "#f3f4f6",
                              color: "text.primary",
                              "&:hover": {
                                backgroundColor: theme.palette.secondary.main,
                                color: "white",
                                transform: "translateY(-2px)",
                              },
                              transition: "all 0.2s ease",
                              p: 1.5,
                            }}
                          >
                            <Launch />
                          </IconButton>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </AnimatePresence>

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
              Recent GitHub Activity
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
                  whileHover={{ scale: 1.02 }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      background: theme.palette.background.paper,
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 2,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: theme.palette.primary.main,
                        boxShadow: `0 8px 25px ${theme.palette.primary.main}15`,
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "start",
                          justifyContent: "space-between",
                          mb: 2,
                        }}
                      >
                        <Typography
                          variant="h6"
                          component="h4"
                          sx={{
                            fontWeight: 600,
                            color: "text.primary",
                            fontSize: "1rem",
                          }}
                        >
                          {repo.name}
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          <Star fontSize="small" color="secondary" />
                          <Typography variant="caption" color="text.secondary">
                            {repo.stargazers_count}
                          </Typography>
                        </Box>
                      </Box>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          lineHeight: 1.5,
                          minHeight: "40px",
                        }}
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
                            backgroundColor: `${theme.palette.secondary.main}15`,
                            color: theme.palette.secondary.main,
                          }}
                        />

                        <IconButton
                          component="a"
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          color="primary"
                          size="small"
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
