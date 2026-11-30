"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

/** Makes every framer-motion animation follow the visitor's "reduce motion" setting. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
