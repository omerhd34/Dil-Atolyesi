"use client";

import { useEffect, useState } from "react";
import { NRG } from "@/lib/gamification/rules";
import { useNrgStore } from "@/store/nrgStore";

type NrgCollectCountdownProps = {
  nextCollectInSec: number;
};

export function NrgCollectCountdown({
  nextCollectInSec,
}: NrgCollectCountdownProps) {
  const beatAt = useNrgStore((s) => s.beatAt);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const sinceBeat = Math.min(
    Math.max(Math.floor((now - beatAt) / 1000), 0),
    NRG.HEARTBEAT_TICK_SEC,
  );
  const remaining = Math.max(nextCollectInSec - sinceBeat, 0);
  const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
  const seconds = String(remaining % 60).padStart(2, "0");

  return (
    <span role="timer" className="tabular-nums">
      {minutes}:{seconds}
    </span>
  );
}
