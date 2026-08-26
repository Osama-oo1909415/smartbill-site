"use client";

import { motion, useReducedMotion } from "motion/react";
import { Children } from "react";
import type { HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

const PREMIUM_EASE = [0.16, 1, 0.3, 1] as const;
const SECTION_DURATION = 0.54;
const STAGGER_STEP = 0.08;

type MotionBaseProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

type RevealProps = Omit<HTMLMotionProps<"div">, "children" | "className"> & MotionBaseProps & {
  amount?: number;
};

const revealTarget = {
  opacity: 1,
  y: 0,
};

export function Reveal({ children, className, delay = 0, amount = 0.2, ...props }: RevealProps) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className={className}
      {...props}
      initial={reducedMotion ? false : { opacity: 1, y: 12 }}
      whileInView={revealTarget}
      viewport={{ once: true, amount }}
      transition={reducedMotion ? { duration: 0 } : { duration: SECTION_DURATION, delay, ease: PREMIUM_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerChildren({ children, className, delay = 0 }: MotionBaseProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const childVariants = {
    hidden: { opacity: 1, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : SECTION_DURATION,
        ease: PREMIUM_EASE,
      },
    },
  } as const;
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reducedMotion ? 0 : delay,
        staggerChildren: reducedMotion ? 0 : STAGGER_STEP,
      },
    },
  } as const;

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {Children.toArray(children).map((child, index) => (
        <motion.div key={index} className="stagger-child" variants={childVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

type AnimatedHeadingProps = MotionBaseProps & {
  level?: 1 | 2 | 3;
};

const headingProps = (reducedMotion: boolean, delay: number) => ({
  initial: reducedMotion ? false : { opacity: 1, y: 10 },
  whileInView: revealTarget,
  viewport: { once: true, amount: 0.25 },
  transition: reducedMotion ? { duration: 0 } : { duration: SECTION_DURATION, delay, ease: PREMIUM_EASE },
});

export function AnimatedHeading({ children, className, delay = 0, level = 2 }: AnimatedHeadingProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const props = headingProps(reducedMotion, delay);

  if (level === 1) return <motion.h1 className={className} {...props}>{children}</motion.h1>;
  if (level === 3) return <motion.h3 className={className} {...props}>{children}</motion.h3>;
  return <motion.h2 className={className} {...props}>{children}</motion.h2>;
}

type InteractiveCardProps = HTMLMotionProps<"article"> & {
  children: ReactNode;
};

export function InteractiveCard({ children, className, ...props }: InteractiveCardProps) {
  return (
    <motion.article
      className={className}
      {...props}
    >
      {children}
    </motion.article>
  );
}
