import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { engineeringJournal } from "@/config/site";
import type { JournalEntryData } from "@/types";
import { db, firebaseConfigured } from "./firebase";

function filterByExperience(items: JournalEntryData[], experienceId?: string) {
  return experienceId ? items.filter((entry) => entry.experienceId === experienceId) : items;
}

// Firestore entries are added to the entries kept in site config rather than replacing them,
// so the journal never shrinks to whatever happens to be in the database. A Firestore entry
// with the same id overrides the local one.
function mergeWithLocal(remote: JournalEntryData[]) {
  const byId = new Map(engineeringJournal.map((entry) => [entry.id, entry]));
  for (const entry of remote) byId.set(entry.id, entry);
  return [...byId.values()].sort((a, b) => b.date.localeCompare(a.date));
}

// The public site merges Firestore entries with the local ones. The /admin editor passes
// includeLocal: false so it lists only documents it can actually update or delete.
export function useJournalEntries(experienceId?: string, { includeLocal = true }: { includeLocal?: boolean } = {}) {
  const [entries, setEntries] = useState<JournalEntryData[]>(() =>
    filterByExperience(engineeringJournal, experienceId)
  );

  useEffect(() => {
    if (!firebaseConfigured || !db) return;

    const journalQuery = query(collection(db, "engineeringJournal"), orderBy("date", "desc"));
    return onSnapshot(
      journalQuery,
      (snapshot) => {
        const items = snapshot.docs.map((item) => ({
          id: item.id,
          experienceId: "infotech",
          ...item.data(),
        }) as JournalEntryData);
        setEntries(filterByExperience(includeLocal ? mergeWithLocal(items) : items, experienceId));
      },
      () => setEntries(filterByExperience(engineeringJournal, experienceId))
    );
  }, [experienceId, includeLocal]);

  return entries;
}
