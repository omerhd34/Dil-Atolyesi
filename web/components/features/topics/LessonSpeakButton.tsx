/* eslint-disable react-hooks/refs */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Volume2,
  VolumeX,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { lessonTextToSpeech } from "@/lib/lessonSpeakText";
import {
  canResumeSpeech,
  getSpeechPlaybackSnapshot,
  pauseSpeaking,
  speakDialogue,
  speakText,
  SPEECH_PLAYBACK_CHANGED_EVENT,
  type SpeakDialogueLine,
  type SpeechPlaybackSnapshot,
} from "@/lib/speakText";
import { speakIconButtonClasses } from "@/lib/speakIconButton";
import { cn } from "@/lib/utils";

type LessonSpeakButtonProps = {
  text: string;
  lines?: readonly SpeakDialogueLine[];
  lang?: string;
  className?: string;
  size?: "icon-xs" | "icon-sm";
  ariaLabel?: string;
  autoPlay?: boolean;
  maxPlays?: number;
  onPlaysUsedChange?: (used: number) => void;
};

export function LessonSpeakButton({
  text,
  lines,
  lang = "en-US",
  className,
  size = "icon-xs",
  ariaLabel,
  autoPlay = false,
  maxPlays,
  onPlaysUsedChange,
}: LessonSpeakButtonProps) {
  const t = useTranslations("Topic");
  const [speaking, setSpeaking] = useState(false);
  const [playback, setPlayback] = useState<SpeechPlaybackSnapshot>(() => ({
    itemIndex: 0,
    chunkIndex: 0,
    paused: false,
    speaking: false,
  }));
  const aliveRef = useRef(true);
  const playsRef = useRef(0);
  const [playsUsed, setPlaysUsed] = useState(0);
  const onPlaysUsedChangeRef = useRef(onPlaysUsedChange);
  onPlaysUsedChangeRef.current = onPlaysUsedChange;

  const resumeKeyForSpeech = useCallback((): string => {
    if (lines && lines.length > 0) {
      return lines.map((line) => line.text).join("\n");
    }
    return lessonTextToSpeech(text);
  }, [lines, text]);

  const buildDialogueLines = useCallback(() => {
    if (lines && lines.length > 0) {
      return lines.map((line) => ({
        text: line.text,
        gender: line.gender,
        lang,
      }));
    }
    const spoken = lessonTextToSpeech(text);
    return spoken ? [{ text: spoken, lang }] : [];
  }, [lines, text, lang]);

  const syncPlaybackUi = useCallback(() => {
    const key = resumeKeyForSpeech();
    const snapshot = getSpeechPlaybackSnapshot(key);
    setPlayback(snapshot);
    setSpeaking(snapshot.speaking);
  }, [resumeKeyForSpeech]);

  useEffect(() => {
    aliveRef.current = true;
    syncPlaybackUi();
    const onPlayback = () => syncPlaybackUi();
    window.addEventListener(SPEECH_PLAYBACK_CHANGED_EVENT, onPlayback);
    return () => {
      aliveRef.current = false;
      window.removeEventListener(SPEECH_PLAYBACK_CHANGED_EVENT, onPlayback);
    };
  }, [syncPlaybackUi]);

  const speakCallbacksRef = useRef({
    onEnd: () => {
      if (aliveRef.current) {
        setSpeaking(false);
        syncPlaybackUi();
      }
    },
    onCancel: () => {
      if (aliveRef.current) {
        setSpeaking(false);
        syncPlaybackUi();
      }
    },
  });

  speakCallbacksRef.current.onEnd = () => {
    if (aliveRef.current) {
      setSpeaking(false);
      syncPlaybackUi();
    }
  };
  speakCallbacksRef.current.onCancel = () => {
    if (aliveRef.current) {
      setSpeaking(false);
      syncPlaybackUi();
    }
  };

  function consumeFreshPlay(fromBeginning: boolean): boolean {
    if (maxPlays === undefined) {
      return true;
    }
    const resuming = !fromBeginning && canResumeSpeech(resumeKeyForSpeech());
    if (resuming) {
      return true;
    }
    if (playsRef.current >= maxPlays) {
      return false;
    }
    playsRef.current += 1;
    setPlaysUsed(playsRef.current);
    onPlaysUsedChangeRef.current?.(playsRef.current);
    return true;
  }

  function startSpeech(fromBeginning = false) {
    if (!consumeFreshPlay(fromBeginning)) {
      setSpeaking(false);
      return;
    }
    const resumeKey = resumeKeyForSpeech();
    const dialogueLines = buildDialogueLines();
    if (dialogueLines.length === 0) {
      setSpeaking(false);
      return;
    }
    const playbackOpts = {
      resumeKey,
      ...(fromBeginning ? { fromBeginning: true as const } : {}),
    };

    setSpeaking(true);

    if (lines !== undefined && lines.length > 0) {
      speakDialogue(
        dialogueLines,
        lang,
        undefined,
        speakCallbacksRef.current,
        playbackOpts,
      );
      return;
    }

    const spoken = lessonTextToSpeech(text);
    if (!spoken) {
      setSpeaking(false);
      return;
    }
    speakText(spoken, lang, undefined, speakCallbacksRef.current, playbackOpts);
  }

  const startSpeechRef = useRef(startSpeech);
  startSpeechRef.current = startSpeech;

  useEffect(() => {
    playsRef.current = 0;
    setPlaysUsed(0);
    if (!autoPlay) {
      return;
    }
    const id = window.setTimeout(() => {
      if (!aliveRef.current) {
        return;
      }
      startSpeechRef.current(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [autoPlay, text, lines]);

  function handlePause() {
    if (!speaking) {
      return;
    }
    pauseSpeaking();
    setSpeaking(false);
    syncPlaybackUi();
  }

  function handlePlay() {
    if (speaking) {
      return;
    }
    startSpeech(false);
  }

  function handlePlayPause() {
    if (speaking) {
      handlePause();
      return;
    }
    handlePlay();
  }

  const resumeKey = resumeKeyForSpeech();
  const canResume = canResumeSpeech(resumeKey) || playback.paused;
  const playsLocked =
    maxPlays !== undefined && playsUsed >= maxPlays && !speaking && !canResume;
  const playLabel = ariaLabel ?? t("speakItem", { text });

  return (
    <Button
      type="button"
      variant={speaking ? "secondary" : "ghost"}
      size={size}
      data-btn-motion="off"
      className={speakIconButtonClasses(className)}
      aria-pressed={speaking}
      disabled={playsLocked}
      aria-label={
        speaking ? t("listenStop") : canResume ? t("listenResume") : playLabel
      }
      onClick={handlePlayPause}
    >
      {speaking ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
    </Button>
  );
}
