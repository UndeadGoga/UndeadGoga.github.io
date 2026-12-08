import { ArrowRight, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "../config/site";
import { usePreferences } from "../preferences/context";

const SESSION_KEY = "sentinel-os.boot-seen.v1";

type BootScreenProps = {
  onComplete: () => void;
};

function shouldSkipBoot(preferences: { bootSequence: boolean; reducedMotion: boolean }): boolean {
  if (!preferences.bootSequence || preferences.reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

export function BootScreen({ onComplete }: BootScreenProps) {
  const { preferences } = usePreferences();
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(() => shouldSkipBoot(preferences));

  useEffect(() => {
    if (isComplete) {
      onComplete();
      return;
    }

    const startedAt = performance.now();
    const duration = 1250;
    let frame = 0;
    const animate = (now: number) => {
      const nextProgress = Math.min(100, Math.round(((now - startedAt) / duration) * 100));
      setProgress(nextProgress);
      if (nextProgress < 100) frame = requestAnimationFrame(animate);
      else {
        try {
          window.sessionStorage.setItem(SESSION_KEY, "true");
        } catch {
          // The sequence still completes when session storage is unavailable.
        }
        setIsComplete(true);
        onComplete();
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isComplete, onComplete]);

  const skip = () => {
    setIsComplete(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // The boot sequence can still be skipped for the current render.
    }
    onComplete();
  };

  if (isComplete) return null;

  return (
    <div className="boot-screen" role="dialog" aria-modal="true" aria-labelledby="boot-title">
      <div className="boot-panel">
        <div className="boot-mark" aria-hidden="true"><ShieldCheck size={30} /></div>
        <p className="section-label">INITIALIZING PUBLIC WORKSTATION</p>
        <h1 id="boot-title">{siteConfig.name}</h1>
        <p className="boot-subtitle">{siteConfig.subtitle}</p>
        <div className="boot-progress" role="progressbar" aria-label="Workstation initialization" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div>
        <p className="boot-status">{progress < 100 ? "Loading local interface modules…" : "Workstation ready."}</p>
        <button type="button" className="boot-skip" onClick={skip}>Skip boot sequence <ArrowRight size={14} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
