import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './WhatsAppButton';
import { ScrollProgress } from './ScrollProgress';
import { EditorOverlay } from './EditorOverlay';
import { IntroProvider } from '../context/IntroContext';
import { WaPickerProvider } from '../context/WaPickerContext';
import { EASE } from '../lib/motion';

export function Layout() {
  const location = useLocation();
  const outlet = useOutlet();

  return (
    // reducedMotion="user": quien pidió menos animación en su sistema no las ve.
    <MotionConfig reducedMotion="user">
      <IntroProvider>
      <WaPickerProvider>
        <ScrollProgress />
        <Header />
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })}>
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.35, ease: 'easeIn' } }}
          >
            {outlet}
          </motion.main>
        </AnimatePresence>
        <Footer />
        <FloatingWhatsApp />
        <EditorOverlay />
      </WaPickerProvider>
      </IntroProvider>
    </MotionConfig>
  );
}

