/* eslint-disable react-hooks/refs */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import {
  isTurkishLessonSpeech,
  lessonSpeakResumeKey,
  lessonTextToSpeakLines,
  lessonTextToSpeech,
} from "@/lib/lessonSpeakText";
import {
  adjustSpeechPlayback,
  canResumeSpeech,
  ensureSpeechPlaybackBookmark,
  getSpeechPlaybackSnapshot,
  pauseSpeaking,
  resetSpeechPlayback,
  speakDialogue,
  speakSequenceItemsFromDialogue,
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
  transport?: boolean;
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
  transport = false,
  autoPlay = false,
  maxPlays,
  onPlaysUsedChange,
}: LessonSpeakButtonProps) {
  const t = useTranslations("Topic");
  const [speaking, setSpeaking] = useState(false);
  const [playback, setPlayback] = useState<SpeechPlaybackSnapshot>(() => ({
    itemIndex: 0,
    chunkIndex: 0,
    canStepBack: false,
    canStepForward: false,
    hasProgress: false,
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
    if (isTurkishLessonSpeech(lang)) {
      return lessonSpeakResumeKey(text);
    }
    return lessonTextToSpeech(text);
  }, [lines, text, lang]);

  const buildDialogueLines = useCallback(() => {
    if (lines && lines.length > 0) {
      return lines.map((line) => ({
        text: line.text,
        gender: line.gender,
        lang,
      }));
    }
    if (isTurkishLessonSpeech(lang)) {
      return lessonTextToSpeakLines(text);
    }
    const spoken = lessonTextToSpeech(text);
    return spoken ? [{ text: spoken, lang }] : [];
  }, [lines, text, lang]);

  const buildSequenceItems = useCallback(() => {
    const lines = buildDialogueLines();
    if (lines.length === 0) {
      return [];
    }
    const dialogueLang = isTurkishLessonSpeech(lang) ? "tr-TR" : lang;
    return speakSequenceItemsFromDialogue(lines, dialogueLang);
  }, [buildDialogueLines, lang]);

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

    if (
      (lines !== undefined && lines.length > 0) ||
      isTurkishLessonSpeech(lang)
    ) {
      speakDialogue(
        dialogueLines,
        isTurkishLessonSpeech(lang) ? "tr-TR" : lang,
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

  function handleStep(delta: -1 | 1) {
    const key = resumeKeyForSpeech();
    const items = buildSequenceItems();
    if (items.length === 0) {
      return;
    }
    ensureSpeechPlaybackBookmark(key, items);
    const ok = adjustSpeechPlayback(key, delta);
    if (!ok) {
      return;
    }
    if (speaking) {
      startSpeech(false);
    } else {
      syncPlaybackUi();
    }
  }

  function handleReset() {
    const key = resumeKeyForSpeech();
    const items = buildSequenceItems();
    if (items.length === 0) {
      return;
    }
    resetSpeechPlayback(key, items);
    setSpeaking(false);
    syncPlaybackUi();
  }

  const resumeKey = resumeKeyForSpeech();
  const canResume = canResumeSpeech(resumeKey) || playback.paused;
  const playsLocked =
    maxPlays !== undefined && playsUsed >= maxPlays && !speaking && !canResume;
  const playLabel = ariaLabel ?? t("speakItem", { text });
  const transportPlayLabel = canResume
    ? t("listenResume")
    : (ariaLabel ?? t("listenPlay"));

  if (!transport) {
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

  const transportIconSize = size === "icon-sm" ? "icon-sm" : "icon-xs";

  return (
    <div
      className={cn(
        "lesson-speak-transport glass-button inline-flex shrink-0 items-center gap-0 rounded-xl p-0.5",
        transportIconSize === "icon-sm" ? "min-h-9" : "min-h-7",
        className,
      )}
      role="group"
      aria-label={playLabel}
    >
      <Button
        type="button"
        variant="ghost"
        size={transportIconSize}
        data-btn-motion="off"
        disabled={!playback.canStepBack}
        aria-label={t("listenSkipBack")}
        onClick={() => handleStep(-1)}
      >
        <SkipBack aria-hidden />
      </Button>
      {speaking ? (
        <Button
          type="button"
          variant="secondary"
          size={transportIconSize}
          data-btn-motion="off"
          aria-pressed
          aria-label={t("listenPause")}
          onClick={handlePause}
        >
          <Pause aria-hidden />
        </Button>
      ) : (
        <Button
          type="button"
          variant={canResume ? "secondary" : "ghost"}
          size={transportIconSize}
          data-btn-motion="off"
          aria-label={transportPlayLabel}
          disabled={playsLocked}
          onClick={handlePlay}
        >
          <Play aria-hidden />
        </Button>
      )}
      <Button
        type="button"
        variant="ghost"
        size={transportIconSize}
        data-btn-motion="off"
        disabled={!playback.canStepForward && !speaking}
        aria-label={t("listenSkipForward")}
        onClick={() => handleStep(1)}
      >
        <SkipForward aria-hidden />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size={transportIconSize}
        data-btn-motion="off"
        disabled={!playback.hasProgress}
        aria-label={t("listenReset")}
        onClick={handleReset}
      >
        <RotateCcw aria-hidden />
      </Button>
    </div>
  );
}
