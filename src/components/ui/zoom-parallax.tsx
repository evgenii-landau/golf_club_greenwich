'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

interface ParallaxImage {
  src: string;
  alt?: string;
}

interface ZoomParallaxProps {
  images: ParallaxImage[];
}

const IMAGE_STYLES: React.CSSProperties[] = [
  { position: 'relative', height: '25vh', width: '25vw' },
  { position: 'relative', top: '-30vh', left: '5vw', height: '30vh', width: '35vw' },
  { position: 'relative', top: '-10vh', left: '-25vw', height: '45vh', width: '20vw' },
  { position: 'relative', left: '27.5vw', height: '25vh', width: '25vw' },
  { position: 'relative', top: '27.5vh', left: '5vw', height: '25vh', width: '20vw' },
  { position: 'relative', top: '27.5vh', left: '-22.5vw', height: '25vh', width: '30vw' },
  { position: 'relative', top: '22.5vh', left: '25vw', height: '15vh', width: '15vw' },
];

export function ZoomParallax({ images }: ZoomParallaxProps) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);

  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  return (
    <div ref={container} style={{ position: 'relative', height: '300vh' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        {images.map(({ src, alt }, index) => {
          const scale = scales[index % scales.length];
          const innerStyle = IMAGE_STYLES[index % IMAGE_STYLES.length];

          return (
            <motion.div
              key={index}
              style={{
                scale,
                position: 'absolute',
                top: 0,
                display: 'flex',
                height: '100%',
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={innerStyle}>
                <img
                  src={src}
                  alt={alt ?? `Gallery image ${index + 1}`}
                  style={{ height: '100%', width: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
