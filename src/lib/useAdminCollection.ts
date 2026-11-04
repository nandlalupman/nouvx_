"use client";

import { useCallback, useEffect, useState } from "react";

export function useAdminCollection<T>(url: string) {
  const [data, setData] = useState<T[]>([]);
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ key: string; error: string | null } | null>(null);
  const key = `${url}:${revision}`;

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || "Unable to load records.");
        if (!Array.isArray(body.data)) throw new Error("The server returned an unexpected response.");
        if (controller.signal.aborted) return;
        setData(body.data);
        setResult({ key, error: null });
      } catch (error) {
        if (controller.signal.aborted) return;
        setData([]);
        setResult({ key, error: error instanceof Error ? error.message : "Unable to load records." });
      }
    }
    void load();
    return () => controller.abort();
  }, [url, key]);

  const reload = useCallback(() => setRevision((current) => current + 1), []);
  const loading = result?.key !== key;
  return { data, setData, loading, error: loading ? null : result?.error, reload };
}
