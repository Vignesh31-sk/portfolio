"use client";

import React from "react";
import { Box } from "@mui/material";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import ExperienceTimeline from "./components/ExperienceTimeline";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Extracurriculars from "./components/Extracurriculars";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Header />
      <main>
        <Hero />
        <Skills />
        <ExperienceTimeline />
        <Projects />
        <Achievements />
        <Education />
        <Extracurriculars />
      </main>
      <Footer />
    </Box>
  );
}
