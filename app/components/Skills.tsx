"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Chip,
  Card,
  CardContent,
  Button,
  ButtonGroup,
  useTheme,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiC,
  SiMysql,
  SiDocker,
  SiGit,
  SiDjango,
  SiNextdotjs,
  SiSupabase,
  SiAppwrite,
  SiOpenai,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import skillsData from "../../data/skills.json";

interface Skill {
  name: string;
  level: string;
  icon: string;
}

interface SkillsData {
  languages: Skill[];
  tools: Skill[];
  frameworks: Skill[];
}

const iconMap: {
  [key: string]: React.ComponentType<{ size?: number; color?: string }>;
} = {
  SiJavascript,
  SiTypescript,
  SiPython,
  FaJava,
  SiC,
  SiMysql,
  SiDocker,
  SiGit,
  SiDjango,
  SiNextdotjs,
  SiSupabase,
  SiAppwrite,
  SiOpenai,
};

const Skills: React.FC = () => {
  const theme = useTheme();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const data = skillsData as SkillsData;

  const getSkillsToShow = () => {
    switch (activeFilter) {
      case "languages":
        return data.languages;
      case "tools":
        return data.tools;
      case "frameworks":
        return data.frameworks;
      default:
        return [...data.languages, ...data.tools, ...data.frameworks];
    }
  };

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "expert":
        return theme.palette.secondary.main;
      case "advanced":
        return theme.palette.primary.main;
      case "intermediate":
        return theme.palette.warning.main;
      default:
        return theme.palette.info.main;
    }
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
            Skills & Technologies
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 6, maxWidth: "600px", mx: "auto" }}
          >
            A comprehensive overview of my technical expertise and the tools I
            use to build amazing projects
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
            <ButtonGroup variant="outlined" size="large">
              {["all", "languages", "frameworks", "tools"].map((filter) => (
                <Button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  variant={activeFilter === filter ? "contained" : "outlined"}
                  sx={{
                    px: 3,
                    py: 1,
                    textTransform: "capitalize",
                    fontWeight: 600,
                    borderRadius:
                      filter === "all"
                        ? "20px 0 0 20px"
                        : filter === "tools"
                        ? "0 20px 20px 0"
                        : "0",
                  }}
                >
                  {filter === "all" ? "All Skills" : filter}
                </Button>
              ))}
            </ButtonGroup>
          </Box>
        </motion.div>

        {/* Skills Grid */}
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
                  xs: "repeat(auto-fit, minmax(280px, 1fr))",
                  sm: "repeat(auto-fit, minmax(320px, 1fr))",
                  md: "repeat(auto-fit, minmax(350px, 1fr))",
                },
                gap: 3,
              }}
            >
              {getSkillsToShow().map((skill) => {
                const IconComponent = iconMap[skill.icon];

                return (
                  <motion.div
                    key={`${skill.name}-${activeFilter}`}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card
                      sx={{
                        height: "100%",
                        background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.paper}90 100%)`,
                        backdropFilter: "blur(10px)",
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: 3,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          boxShadow: `0 10px 30px ${theme.palette.primary.main}20`,
                          borderColor: theme.palette.primary.main,
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3, textAlign: "center" }}>
                        <Box sx={{ mb: 2 }}>
                          {IconComponent && (
                            <motion.div
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.6 }}
                            >
                              <IconComponent
                                size={48}
                                color={theme.palette.primary.main}
                              />
                            </motion.div>
                          )}
                        </Box>

                        <Typography
                          variant="h6"
                          component="h3"
                          sx={{
                            fontWeight: 600,
                            mb: 1,
                            color: "text.primary",
                          }}
                        >
                          {skill.name}
                        </Typography>

                        <Chip
                          label={skill.level}
                          size="small"
                          sx={{
                            backgroundColor: getLevelColor(skill.level),
                            color: "white",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                          }}
                        />
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </Box>
          </motion.div>
        </AnimatePresence>

        {/* Skills Summary */}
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
              🚀 Always Learning & Growing
            </Typography>
            <Typography variant="body1" color="text.secondary">
              I&apos;m constantly exploring new technologies and improving my
              skills. Currently diving deeper into Gen-AI and cloud technologies
              to build more innovative solutions.
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Skills;
