import { type CSSProperties, type ReactNode } from 'react';
import { motion } from 'motion/react';

type ElementTag = 'div' | 'section' | 'header' | 'nav' | 'h1' | 'h2' | 'p' | 'article';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const motionElementCache = new Map<ElementTag, any>();

function getMotionComponent(tag: ElementTag) {
  let comp = motionElementCache.get(tag);
  if (!comp) {
    comp = motion.create(tag);
    motionElementCache.set(tag, comp);
  }
  return comp;
}

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: ElementTag;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
  style,
  id,
}: FadeInProps) {
  const Component = getMotionComponent(as);

  return (
    <Component
      id={id}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '120px 0px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </Component>
  );
}
