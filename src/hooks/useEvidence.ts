import { useState, useCallback } from "react";

export interface Evidence {
  id: string;
  type: "text" | "screenshot" | "link";
  content: string;
  timestamp: Date;
  platform?: string;
}

const STORAGE_KEY = "safenest_evidence";

export function useEvidence() {
  const [evidences, setEvidences] = useState<Evidence[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((e: Evidence) => ({
          ...e,
          timestamp: new Date(e.timestamp),
        }));
      }
    } catch {
      // Ignore errors
    }
    return [];
  });

  const saveToStorage = useCallback((newEvidences: Evidence[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newEvidences));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const addEvidence = useCallback((evidence: Omit<Evidence, "id" | "timestamp">) => {
    const newEvidence: Evidence = {
      ...evidence,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    setEvidences((prev) => {
      const updated = [newEvidence, ...prev];
      saveToStorage(updated);
      return updated;
    });
    return newEvidence;
  }, [saveToStorage]);

  const removeEvidence = useCallback((id: string) => {
    setEvidences((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      saveToStorage(updated);
      return updated;
    });
  }, [saveToStorage]);

  const clearAllEvidence = useCallback(() => {
    setEvidences([]);
    saveToStorage([]);
  }, [saveToStorage]);

  const generateReport = useCallback(() => {
    return {
      generatedAt: new Date().toISOString(),
      totalItems: evidences.length,
      items: evidences.map((e) => ({
        type: e.type,
        content: e.content,
        timestamp: e.timestamp.toISOString(),
        platform: e.platform,
      })),
    };
  }, [evidences]);

  return {
    evidences,
    addEvidence,
    removeEvidence,
    clearAllEvidence,
    generateReport,
  };
}
