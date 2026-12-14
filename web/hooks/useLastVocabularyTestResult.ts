"use client";

import { useEffect, useState } from "react";
import {
  TEST_RESULT_CHANGED_EVENT,
  readLastVocabularyTestResult,
  type LastVocabularyTestResult,
} from "@/lib/vocabularyTestResultStorage";

export function useLastVocabularyTestResult() {
  const [result, setResult] = useState<LastVocabularyTestResult | null>(null);

  useEffect(() => {
    const sync = () => setResult(readLastVocabularyTestResult());
    sync();
    window.addEventListener(TEST_RESULT_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(TEST_RESULT_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return result;
}
