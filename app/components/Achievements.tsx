"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Button,
  ButtonGroup,
  useTheme,
  Badge,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import {
  EmojiEvents,
  School,
  Star,
  Visibility,
  Award,
} from "@mui/icons-material";
import achievementsData from "../../data/achievements.json";

interface Achievement {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  type: "achievement" | "certification";
  issuer?: string;
  credentialId?: string;
}

const Achievements: React.FC = () => {
  const theme = useTheme();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const achievements = achievementsData as Achievement[];

  const getFilteredAchievements = () => {
    if (activeFilter === "all") {
      return achievements;
    }
    return achievements.filter(
      (achievement) => achievement.type === activeFilter
    );
  };

  const getIconByType = (type: string) => {
    switch (type) {
      case "achievement":
        return <EmojiEvents />;
      case "certification":
        return <School />;
      default:
        return <Star />;
    }
  };

  const getColorByType = (type: string) => {
    switch (type) {
      case "achievement":
        return theme.palette.secondary.main;
      case "certification":
        return theme.palette.primary.main;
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
            Achievements & Certifications
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 6, maxWidth: "600px", mx: "auto" }}
          >
            Recognition of my dedication to learning and excellence in various
            technical domains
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
              {["all", "achievement", "certification"].map((filter, index) => (
                <Button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  variant={activeFilter === filter ? "contained" : "outlined"}
                  startIcon={
                    filter === "achievement" ? (
                      <EmojiEvents />
                    ) : filter === "certification" ? (
                      <School />
                    ) : (
                      <Star />
                    )
                  }
                  sx={{
                    px: 3,
                    py: 1,
                    textTransform: "capitalize",
                    fontWeight: 600,
                    borderRadius:
                      index === 0
                        ? "20px 0 0 20px"
                        : index === 2
                        ? "0 20px 20px 0"
                        : "0",
                    minWidth: "150px",
                  }}
                >
                  {filter === "all" ? "All" : filter + "s"}
                </Button>
              ))}
            </ButtonGroup>
          </Box>
        </motion.div>

        {/* Achievements Grid */}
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
              }}
            >
              {getFilteredAchievements().map((achievement, index) => (
                <motion.div
                  key={`${achievement.id}-${activeFilter}`}
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`,
                      backdropFilter: "blur(10px)",
                      border: `2px solid ${theme.palette.divider}`,
                      borderRadius: 3,
                      overflow: "hidden",
                      position: "relative",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: getColorByType(achievement.type),
                        boxShadow: `0 20px 40px ${getColorByType(
                          achievement.type
                        )}20`,
                      },
                    }}
                  >
                    {/* Type Badge */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        zIndex: 2,
                      }}
                    >
                      <Badge
                        badgeContent={achievement.year}
                        color="primary"
                        sx={{
                          "& .MuiBadge-badge": {
                            fontSize: "0.7rem",
                            fontWeight: 600,
                          },
                        }}
                      >
                        <Chip
                          icon={getIconByType(achievement.type)}
                          label={achievement.type}
                          sx={{
                            backgroundColor: getColorByType(achievement.type),
                            color: "white",
                            fontWeight: 600,
                            textTransform: "capitalize",
                          }}
                        />
                      </Badge>
                    </Box>

                    {/* Achievement Image/Icon */}
                    <CardMedia
                      component="div"
                      sx={{
                        height: 160,
                        backgroundColor: `${getColorByType(
                          achievement.type
                        )}15`,
                        backgroundImage: `url(${achievement.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        position: "relative",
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
                          background: `linear-gradient(45deg, ${getColorByType(
                            achievement.type
                          )}30, transparent)`,
                        },
                      }}
                    >
                      {/* Fallback Icon if no image */}
                      <Box
                        sx={{
                          position: "relative",
                          zIndex: 1,
                          color: getColorByType(achievement.type),
                          opacity: 0.7,
                        }}
                      >
                        <motion.div
                          animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          {React.cloneElement(getIconByType(achievement.type), {
                            sx: { fontSize: 60 },
                          })}
                        </motion.div>
                      </Box>
                    </CardMedia>

                    <CardContent
                      sx={{
                        p: 3,
                        height: "calc(100% - 160px)",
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
                          lineHeight: 1.3,
                        }}
                      >
                        {achievement.title}
                      </Typography>

                      <Chip
                        label={achievement.category}
                        size="small"
                        variant="outlined"
                        sx={{
                          alignSelf: "flex-start",
                          mb: 2,
                          borderColor: getColorByType(achievement.type),
                          color: getColorByType(achievement.type),
                        }}
                      />

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          lineHeight: 1.6,
                          flex: 1,
                          mb: 2,
                        }}
                      >
                        {achievement.description}
                      </Typography>

                      {/* Certification Details */}
                      {achievement.type === "certification" &&
                        achievement.issuer && (
                          <Box sx={{ mt: "auto" }}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              <strong>Issued by:</strong> {achievement.issuer}
                            </Typography>
                            {achievement.credentialId && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                              >
                                <strong>ID:</strong> {achievement.credentialId}
                              </Typography>
                            )}
                          </Box>
                        )}

                      {/* Action Button */}
                      <Box sx={{ mt: 2 }}>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Visibility />}
                          fullWidth
                          sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            borderColor: getColorByType(achievement.type),
                            color: getColorByType(achievement.type),
                            "&:hover": {
                              borderColor: getColorByType(achievement.type),
                              backgroundColor: `${getColorByType(
                                achievement.type
                              )}10`,
                            },
                          }}
                        >
                          View Details
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </AnimatePresence>

        {/* Statistics Section */}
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
            }}
          >
            <Typography
              variant="h5"
              align="center"
              sx={{ fontWeight: 600, mb: 4 }}
            >
              Achievement Summary
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(3, 1fr)",
                },
                gap: 4,
                textAlign: "center",
              }}
            >
              <Box>
                <Typography
                  variant="h3"
                  color="secondary.main"
                  sx={{ fontWeight: 700 }}
                >
                  {achievements.filter((a) => a.type === "achievement").length}
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Achievements
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="h3"
                  color="primary.main"
                  sx={{ fontWeight: 700 }}
                >
                  {
                    achievements.filter((a) => a.type === "certification")
                      .length
                  }
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Certifications
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="h3"
                  color="success.main"
                  sx={{ fontWeight: 700 }}
                >
                  {achievements.length}
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Total Recognition
                </Typography>
              </Box>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Achievements;
