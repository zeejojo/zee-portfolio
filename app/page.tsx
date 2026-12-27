'use client';

import { Footer } from "@/components/footer";
import { Grid } from "@/components/grid";
import { FloatingNav } from "@/components/ui/floating-nav";
import { RecentProjects } from "@/components/recent-projects";
import { navItems } from "@/data";
import App from '@/components/band/App';
import CardSection from "@/components/card/CardSection";
import { useState } from "react";
import IntroScreen from "@/components/intro-screen";


const MainPage = () => {
  const [showIntro, setShowIntro] = useState(true);

  return (
  <>
    <main className="relative mx-auto flex flex-col items-center justify-center overflow-clip bg-black-100 px-5 sm:px-10">
      <FloatingNav navItems={navItems} />

      <div style={{ minHeight: "100vh", width: "100vw", backgroundColor: "black" }}>
        <App />
      </div>

      <div className="w-full max-w-7xl">
        <Grid />
        <CardSection />
        <RecentProjects />
        <Footer />
      </div>
    </main>

    {showIntro && (
      <IntroScreen onComplete={() => setShowIntro(false)} />
    )}
  </>
);
};

export default MainPage;
