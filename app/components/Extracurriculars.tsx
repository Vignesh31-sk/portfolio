"use client";

import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  Groups,
  CalendarToday,
  TrendingUp,
  Code,
  Computer,
  Build,
} from "@mui/icons-material";
import extracurricularsData from "../../data/extracurriculars.json";

interface Extracurricular {
  id: string;
  organization: string;
  role: string;
  duration: string;
  description: string;
  impact: string;
  type: string;
}

const Extracurriculars: React.FC = () => {
  const theme = useTheme();
  const extracurriculars = extracurricularsData as Extracurricular[];

  const getIconByType = (type: string) => {
    switch (type.toLowerCase()) {
      case "technical community":
        return <Code />;
      case "technical club":
        return <Build />;
      default:
        return <Groups />;
    }
  };

  const getColorByType = (type: string) => {
    switch (type.toLowerCase()) {
      case "technical community":
        return theme.palette.primary.main;
      case "technical club":
        return theme.palette.secondary.main;
      default:
        return theme.palette.info.main;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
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
            Extracurricular Activities
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: "600px", mx: "auto" }}
          >
            Leadership roles and community involvement that showcase my passion
            for technology and teamwork
          </Typography>
        </motion.div>

        {/* Activities Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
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
            {extracurriculars.map((activity, index) => (
              <motion.div
                key={activity.id}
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
                      borderColor: getColorByType(activity.type),
                      boxShadow: `0 20px 40px ${getColorByType(
                        activity.type
                      )}20`,
                    },
                  }}
                >
                  {/* Header with Icon */}
                  <Box
                    sx={{
                      p: 3,
                      pb: 0,
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: `${getColorByType(activity.type)}15`,
                        color: getColorByType(activity.type),
                      }}
                    >
                      {getIconByType(activity.type)}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          fontWeight: 600,
                          color: "text.primary",
                          lineHeight: 1.3,
                        }}
                      >
                        {activity.organization}
                      </Typography>
                      <Chip
                        label={activity.type}
                        size="small"
                        sx={{
                          backgroundColor: getColorByType(activity.type),
                          color: "white",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          mt: 0.5,
                        }}
                      />
                    </Box>
                  </Box>

                  <CardContent
                    sx={{
                      p: 3,
                      pt: 2,
                      height: "calc(100% - 80px)",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Role and Duration */}
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        mb: 1,
                        color: getColorByType(activity.type),
                        fontSize: "1.25rem",
                      }}
                    >
                      {activity.role}
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        mb: 2,
                      }}
                    >
                      <CalendarToday fontSize="small" color="secondary" />
                      <Typography variant="body2" color="text.secondary">
                        {activity.duration}
                      </Typography>
                    </Box>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        lineHeight: 1.6,
                        mb: 3,
                        flex: 1,
                      }}
                    >
                      {activity.description}
                    </Typography>

                    {/* Impact Section */}
                    <Box
                      sx={{
                        p: 2,
                        backgroundColor: `${getColorByType(activity.type)}08`,
                        borderRadius: 2,
                        border: `1px solid ${getColorByType(activity.type)}20`,
                        mt: "auto",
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
                        <TrendingUp
                          fontSize="small"
                          sx={{ color: getColorByType(activity.type) }}
                        />
                        <Typography
                          variant="subtitle2"
                          sx={{
                            fontWeight: 600,
                            color: getColorByType(activity.type),
                          }}
                        >
                          Impact
                        </Typography>
                      </Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontSize: "0.875rem", lineHeight: 1.5 }}
                      >
                        {activity.impact}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        </motion.div>

        {/* Summary Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              p: 4,
              background: `linear-gradient(135deg, ${theme.palette.primary.main}10, ${theme.palette.secondary.main}10)`,
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
              textAlign: "center",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              🤝 Leadership & Community Impact
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Through my involvement in various technical communities and clubs,
              I've developed strong leadership skills and contributed to
              fostering a collaborative learning environment.
            </Typography>

            {/* Activity Statistics */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
                gap: 3,
              }}
            >
              <Box>
                <Typography
                  variant="h4"
                  color="primary.main"
                  sx={{ fontWeight: 700 }}
                >
                  3+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Organizations
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="h4"
                  color="secondary.main"
                  sx={{ fontWeight: 700 }}
                >
                  4+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Years Active
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="h4"
                  color="success.main"
                  sx={{ fontWeight: 700 }}
                >
                  35+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Students Mentored
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="h4"
                  color="warning.main"
                  sx={{ fontWeight: 700 }}
                >
                  15+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Events Organized
                </Typography>
              </Box>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Extracurriculars;
