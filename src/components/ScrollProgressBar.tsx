import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-40 origin-left pointer-events-none"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, #BBCCD7 0%, #B600A8 55%, #BE4C00 100%)',
      }}
    />
  );
}
