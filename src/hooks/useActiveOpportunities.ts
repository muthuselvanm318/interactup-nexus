"use client";

import { getActiveOpportunities, REFERENCE_BUILD_MS } from "@/data/opportunities";
import { useMemo, useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function useActiveOpportunities() {
  const nowMs = useSyncExternalStore(
    subscribe,
    () => Date.now(),
    () => REFERENCE_BUILD_MS
  );

  return useMemo(() => getActiveOpportunities(nowMs), [nowMs]);
}
