"use client";

import { useEffect } from "react";
import { captureUTM } from "@/utils/utm";
import { captureFirstTouchAttribution } from "@/lib/attribution";

/**
 * Client component that captures UTM parameters and first-touch attribution on page load.
 * Renders nothing - just runs the capture logic.
 */
export default function UTMCapture() {
  useEffect(() => {
    captureUTM();
    captureFirstTouchAttribution();
  }, []);

  return null;
}
