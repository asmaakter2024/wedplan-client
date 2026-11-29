"use client";

import { MotionConfig } from "framer-motion";

/**
 * Global motion settings for the public pages.
 *
 * `reducedMotion="user"` makes every framer-motion animation collapse to a
 * simple opacity change (or nothing at all) for visitors who have asked their
 * OS for reduced motion, so the homepage never fights an accessibility
 * preference.
 */
const MotionProvider = ({ children }: { children: React.ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionProvider;
