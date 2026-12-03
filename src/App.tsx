/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { downloadResumePdf } from './utils/resumePdf';

export default function App() {
  const [downloadedRecently, setDownloadedRecently] = useState(false);

  const handleDownloadResume = () => {
    downloadResumePdf();
    setDownloadedRecently(true);
    setTimeout(() => setDownloadedRecently(false), 3000);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07090D] text-[#F4F4F5]">
        <Navbar onDownloadResume={handleDownloadResume} />
        <main>
          <HeroSection onDownloadResume={handleDownloadResume} />
          <MarqueeStrip />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ResumeSection
            onDownloadResume={handleDownloadResume}
            downloadedRecently={downloadedRecently}
          />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
