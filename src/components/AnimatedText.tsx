import { useRef } from 'react';
import { motion, type MotionValue, useScroll, useTransform } from 'motion/react';

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let charIndex = 0;

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, wordIdx) => {
        const wordStart = charIndex;
        const chars = word.split('');
        charIndex += chars.length + (wordIdx < words.length - 1 ? 1 : 0);

        return (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {chars.map((char, cIdx) => {
              const globalIdx = wordStart + cIdx;
              const start = globalIdx / totalChars;
              const end = (globalIdx + 1) / totalChars;
              return (
                <AnimatedChar
                  key={cIdx}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
            {wordIdx < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        );
      })}
    </p>
  );
}
