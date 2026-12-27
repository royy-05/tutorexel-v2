"use client";

import { useState, useEffect, useCallback, useRef } from "react";

export interface FormToken {
  t: number;
  s: string;
}

const TOKEN_MAX_CLIENT_AGE_MS = 60 * 60 * 1000; // 60 minutes
const MIN_SERVER_TOKEN_AGE_MS = 3100; // 3.1s buffer for 3s server minimum

async function fetchFormTokenFromServer(waitForMinAge: boolean): Promise<FormToken | null> {
  try {
    const res = await fetch("/api/form-token", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<FormToken>;
    if (typeof data.t === "number" && typeof data.s === "string") {
      const next = { t: data.t, s: data.s };
      if (waitForMinAge) {
        const remaining = MIN_SERVER_TOKEN_AGE_MS - (Date.now() - next.t);
        if (remaining > 0) {
          await new Promise((resolve) => setTimeout(resolve, remaining));
        }
      }
      return next;
    }
  } catch {
    // Ignore network errors
  }
  return null;
}

export function isInvalidTokenError(
  status: number,
  data: { error?: unknown } | null | undefined
): boolean {
  return (
    status === 400 &&
    typeof data?.error === "string" &&
    /token|session|wait a moment/i.test(data.error)
  );
}

export function useFormToken(enabled = true) {
  const [formToken, setFormToken] = useState<FormToken | null>(null);
  const tokenRef = useRef<FormToken | null>(null);

  const updateToken = useCallback((next: FormToken | null) => {
    tokenRef.current = next;
    setFormToken(next);
  }, []);

  const refreshFormToken = useCallback(
    async (waitForMinAge = false) => {
      if (!enabled) return null;
      const next = await fetchFormTokenFromServer(waitForMinAge);
      if (next) {
        updateToken(next);
      }
      return next;
    },
    [enabled, updateToken]
  );

  const ensureSubmitToken = useCallback(async () => {
    if (!enabled) return null;
    const current = tokenRef.current;
    if (current && Date.now() - current.t <= TOKEN_MAX_CLIENT_AGE_MS) {
      return current;
    }
    return refreshFormToken(true);
  }, [enabled, refreshFormToken]);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    fetchFormTokenFromServer(false).then((next) => {
      if (active && next) {
        updateToken(next);
      }
    });

    return () => {
      active = false;
    };
  }, [enabled, updateToken]);

  return {
    formToken,
    refreshFormToken,
    ensureSubmitToken,
  };
}
