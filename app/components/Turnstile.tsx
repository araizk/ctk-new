"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Cloudflare Turnstile widget.
 *
 * Renders nothing until NEXT_PUBLIC_TURNSTILE_SITE_KEY is set, so this can ship
 * ahead of the Cloudflare account being created. The server side is in
 * lib/turnstile.ts and is skipped in exactly the same way.
 */

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function isTurnstileConfigured(): boolean {
  return Boolean(SITE_KEY);
}

interface TurnstileApi {
  render: (
    el: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
      theme?: "light" | "dark" | "auto";
      size?: "normal" | "flexible" | "compact";
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

function turnstileApi(): TurnstileApi | undefined {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile;
}

interface TurnstileProps {
  /** Receives the token, or null when it expires or errors. */
  onToken: (token: string | null) => void;
  /**
   * Reports whether the widget actually rendered. False when Cloudflare's
   * script is blocked by an ad blocker or a corporate proxy, which the form
   * uses to avoid blocking a real person behind a challenge they cannot see.
   */
  onAvailable?: (available: boolean) => void;
  /** Increment to force a fresh challenge, e.g. after a failed submit. */
  resetSignal?: number;
}

export default function Turnstile({
  onToken,
  onAvailable,
  resetSignal = 0,
}: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [scriptReady, setScriptReady] = useState(false);

  // onToken is usually an inline arrow, so keep it in a ref to avoid
  // re-rendering the widget on every parent render.
  const onTokenRef = useRef(onToken);
  useEffect(() => {
    onTokenRef.current = onToken;
  }, [onToken]);

  const onAvailableRef = useRef(onAvailable);
  useEffect(() => {
    onAvailableRef.current = onAvailable;
  }, [onAvailable]);

  const renderWidget = useCallback(() => {
    const api = turnstileApi();
    if (!api || !containerRef.current || !SITE_KEY || widgetIdRef.current) return;

    widgetIdRef.current = api.render(containerRef.current, {
      sitekey: SITE_KEY,
      theme: "light",
      size: "flexible",
      callback: (token) => onTokenRef.current(token),
      "expired-callback": () => onTokenRef.current(null),
      "error-callback": () => onTokenRef.current(null),
    });
    onAvailableRef.current?.(true);
  }, []);

  useEffect(() => {
    if (scriptReady) renderWidget();
  }, [scriptReady, renderWidget]);

  // If Cloudflare has not answered in 8 seconds it is blocked or down. Tell the
  // form so the visitor is not held behind an invisible challenge.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!widgetIdRef.current) onAvailableRef.current?.(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!resetSignal || !widgetIdRef.current) return;
    turnstileApi()?.reset(widgetIdRef.current);
    onTokenRef.current(null);
  }, [resetSignal]);

  useEffect(() => {
    return () => {
      if (widgetIdRef.current) turnstileApi()?.remove(widgetIdRef.current);
    };
  }, []);

  if (!SITE_KEY) return null;

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />
      <div ref={containerRef} className="mt-2" />
    </>
  );
}
