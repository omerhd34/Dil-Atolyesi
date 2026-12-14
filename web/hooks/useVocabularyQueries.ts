"use client";

import { useCallback, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { useVocabularyStore, type QueryEntry } from "@/store/vocabularyStore";

function queryFlags<T>(entry: QueryEntry<T> | undefined) {
  const hasData = entry?.data !== undefined;
  const isError = entry?.status === "error";
  const isSuccess = entry?.status === "success" || (hasData && !isError);
  const isLoading =
    !entry ||
    (entry.status === "loading" && !hasData) ||
    (entry.status === "idle" && !hasData);
  const isFetching = entry?.status === "loading";

  return {
    data: entry?.data,
    isLoading,
    isFetching: Boolean(isFetching),
    isError: Boolean(isError),
    isSuccess: Boolean(isSuccess),
  };
}

export function useVocabularyStatusQuery(args: { categoryId: string }) {
  const categoryId = args.categoryId;
  const entry = useVocabularyStore(
    (state) => state.statusByCategory[categoryId],
  );
  const fetchStatus = useVocabularyStore((state) => state.fetchStatus);

  useEffect(() => {
    void fetchStatus(categoryId);
  }, [categoryId, fetchStatus]);

  const refetch = useCallback(
    () => fetchStatus(categoryId, { force: true }),
    [categoryId, fetchStatus],
  );

  return {
    ...queryFlags(entry),
    refetch,
  };
}

function useAuthenticatedVocabularyFetch(
  fetch: (options?: { force?: boolean }) => Promise<void>,
) {
  const authStatus = useAuthStore((state) => state.status);

  useEffect(() => {
    if (authStatus !== "authenticated") {
      return;
    }
    void fetch();
  }, [authStatus, fetch]);
}

export function useVocabularyLearnQuotaQuery() {
  const entry = useVocabularyStore((state) => state.learnQuota);
  const fetchLearnQuota = useVocabularyStore((state) => state.fetchLearnQuota);

  useAuthenticatedVocabularyFetch(fetchLearnQuota);

  const refetch = useCallback(
    () => fetchLearnQuota({ force: true }),
    [fetchLearnQuota],
  );

  return {
    ...queryFlags(entry),
    refetch,
  };
}

export function useKnownVocabularyWordsQuery() {
  const entry = useVocabularyStore((state) => state.knownWords);
  const fetchKnownWords = useVocabularyStore((state) => state.fetchKnownWords);

  useAuthenticatedVocabularyFetch(fetchKnownWords);

  const refetch = useCallback(
    () => fetchKnownWords({ force: true }),
    [fetchKnownWords],
  );

  return {
    ...queryFlags(entry),
    refetch,
  };
}

export function useStudiedTodayVocabularyWordsQuery() {
  const entry = useVocabularyStore((state) => state.studiedToday);
  const fetchStudiedToday = useVocabularyStore(
    (state) => state.fetchStudiedToday,
  );

  useAuthenticatedVocabularyFetch(fetchStudiedToday);

  const refetch = useCallback(
    () => fetchStudiedToday({ force: true }),
    [fetchStudiedToday],
  );

  return {
    ...queryFlags(entry),
    refetch,
  };
}

export function useVocabularyTestQuery() {
  const entry = useVocabularyStore((state) => state.test);
  const fetchTest = useVocabularyStore((state) => state.fetchTest);

  useAuthenticatedVocabularyFetch(fetchTest);

  const refetch = useCallback(() => fetchTest({ force: true }), [fetchTest]);

  return {
    ...queryFlags(entry),
    refetch,
  };
}
