import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CosmicBackground from './components/CosmicBackground';
import WelcomeScreen from './components/WelcomeScreen';
import NavigationBar from './components/NavigationBar';
import RomanticIntro from './components/RomanticIntro';
import MemoriesGallery from './components/MemoriesGallery';
import LoveLetter from './components/LoveLetter';
import LoveQuiz from './components/LoveQuiz';
import ReasonsSection from './components/ReasonsSection';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import { loveConfig } from './config/loveConfig';

const SECTION_IDS = ['intro', 'memories', 'letter', 'quiz', 'reasons', 'surprise'];

export default function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');
  const [musicPlayTrigger, setMusicPlayTrigger] = useState(0);

  useEffect(() => {
    if (!isEntered) return undefined;

    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [isEntered]);

  const handleOpenSurprise = () => {
    setIsEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleStartMusic = () => {
    setMusicPlayTrigger((prev) => prev + 1);
  };

  const handleReplayFromStart = () => {
    setIsEntered(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-cosmos-950 text-warmwhite">
      <CosmicBackground intensity={isEntered ? 'normal' : 'high'} />

      <AnimatePresence mode="wait">
        {!isEntered ? (
          <WelcomeScreen
            key="welcome"
            onOpen={handleOpenSurprise}
            onStartMusic={handleStartMusic}
          />
        ) : (
          <motion.main
            key="main-experience"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 pb-10"
          >
            <NavigationBar activeSection={activeSection} />
            <RomanticIntro />
            <MemoriesGallery />
            <LoveLetter />
            <LoveQuiz />
            <ReasonsSection />
            <FinalSurprise onReplayFromStart={handleReplayFromStart} />

            <footer className="relative z-10 border-t border-white/10 px-4 pt-8 pb-24 text-center text-xs text-lavender-300/70 sm:pb-12">
              <p>
                Made with endless love for {loveConfig.girlfriendName} by{' '}
                {loveConfig.yourName} ❤️
              </p>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>

      <MusicPlayer externalPlayTrigger={musicPlayTrigger} />
    </div>
  );
}
