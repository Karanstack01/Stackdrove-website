"use client";

import { useEffect } from "react";
import { captureUtmFromLocation } from "@/lib/utm";

/** Silent session-level UTM & referrer capture (zero cookies, zero UI). */
export function UtmCapture() {
  useEffect(() => {
    captureUtmFromLocation();
  }, []);

  return null;
}
