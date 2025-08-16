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
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.paper}90 100%)`,
                      backdropFilter: "blur(10px)",
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 3,
                      overflow: "hidden",
                      transition: "all 0.3s ease",
                      position: "relative",
                      "&:hover": {
                        boxShadow: `0 20px 40px ${theme.palette.primary.main}20`,
                        borderColor: theme.palette.primary.main,
                      },
                    }}
                  >
                    {project.featured && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: 16,
                          right: 16,
                          zIndex: 2,
                        }}
                      >
                        <Chip
                          icon={<Star />}
                          label="Featured"
                          color="secondary"
                          size="small"
                          sx={{ fontWeight: 600 }}
                        />
                      </Box>
                    )}

                    <CardMedia
                      component="div"
                      sx={{
                        height: 200,
                        backgroundColor: theme.palette.grey[200],
                        backgroundImage: `url(${project.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        position: "relative",
                        "&::after": {
                          content: '""',
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: `linear-gradient(45deg, ${theme.palette.primary.main}20, ${theme.palette.secondary.main}20)`,
                          opacity: 0,
                          transition: "opacity 0.3s ease",
                        },
                        "&:hover::after": {
                          opacity: 1,
                        },
                      }}
                    />

                    <CardContent
                      sx={{
                        p: 3,
                        height: "calc(100% - 200px)",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          fontWeight: 600,
                          mb: 1,
                          color: "text.primary",
                        }}
                      >
                        {project.title}
                      </Typography>

                      <Box
                        sx={{
                          mb: 2,
                          flex: 1,
                        }}
                      >
                        <Box component="ul" sx={{ m: 0, pl: 2 }}>
                          {project.description.map((point, index) => (
                            <Typography
                              key={index}
                              component="li"
                              variant="body2"
                              color="text.secondary"
                              sx={{ lineHeight: 1.6, mb: 0.5 }}
                            >
                              {point}
                            </Typography>
                          ))}
                        </Box>
                      </Box>

                      {/* Tech Stack */}
                      <Box sx={{ mb: 3 }}>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                          {project.techStack.slice(0, 3).map((tech) => (
                            <Chip
                              key={tech}
                              label={tech}
                              size="small"
                              sx={{
                                backgroundColor: `${theme.palette.primary.main}15`,
                                color: theme.palette.primary.main,
                                fontWeight: 500,
                                fontSize: "0.7rem",
                              }}
                            />
                          ))}
                          {project.techStack.length > 3 && (
                            <Chip
                              label={`+${project.techStack.length - 3}`}
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: "0.7rem" }}
                            />
                          )}
                        </Box>
                      </Box>

                      {/* Action Buttons */}
                      <Box sx={{ display: "flex", gap: 1, mt: "auto" }}>
                        {project.githubUrl && (
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<GitHub />}
                            component="a"
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              flex: 1,
                              textTransform: "none",
                              fontWeight: 600,
                            }}
                          >
                            Code
                          </Button>
                        )}
                        {project.liveUrl && (
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<Launch />}
                            component="a"
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              flex: 1,
                              textTransform: "none",
                              fontWeight: 600,
                            }}
                          >
                            Live Demo
                          </Button>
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
