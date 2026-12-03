"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { z } from "zod";
import { answerSchema, buildProfile, refineProfile, type Answers, type Ratings } from "@/lib/discovery";
import { Button } from "./ui/button";

const STORAGE_KEY = "bcliquor-demo-wine-v1";
const savedSchema = z.object({
  version: z.literal(1), category: z.literal("wine"), consent: z.literal(true),
  answers: answerSchema,
  favourites: z.array(z.string()),
  ratings: z.record(z.string(), z.enum(["tried", "liked", "disliked"])),
});

function useTasteStore() {
  const [answers, setAnswers] = useState<Answers>({});
  const [favourites, setFavourites] = useState<string[]>([]);
  const [ratings, setRatings] = useState<Ratings>({});
  const [consent, setConsent] = useState(false);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = savedSchema.safeParse(JSON.parse(raw));
        if (parsed.success) {
          setAnswers(parsed.data.answers); setFavourites(parsed.data.favourites);
          setRatings(parsed.data.ratings); setConsent(true);
        } else {
          setStorageError("The saved profile could not be read. Delete device data below to remove it.");
        }
      }
    } catch { setStorageError("Device storage is unavailable or contains unreadable data. Your current session still works."); }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      if (consent) localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, category: "wine", consent, answers, favourites, ratings }));
      else localStorage.removeItem(STORAGE_KEY);
    } catch { setStorageError("Your changes could not be saved on this device. Keep this page open to retain this session."); }
  }, [ready, consent, answers, favourites, ratings]);
  const profile = useMemo(() => buildProfile(answers), [answers]);
  const effectiveProfile = useMemo(() => refineProfile(profile, ratings), [profile, ratings]);
  function clear() {
    setAnswers({}); setFavourites([]); setRatings({}); setConsent(false);
    try { localStorage.removeItem(STORAGE_KEY); setStorageError(""); }
    catch { setStorageError("Device data could not be deleted. Clear this site's storage in your browser settings."); }
  }
  return { answers, setAnswers, favourites, ratings, consent, setConsent, ready, storageError, profile, effectiveProfile, clear,
    toggleFavourite: (id: string) => setFavourites(old => old.includes(id) ? old.filter(x => x !== id) : [...old,id]),
    rate: (id: string, value: Ratings[string]) => setRatings(old => { const next = { ...old }; if (next[id] === value) delete next[id]; else next[id] = value; return next; }),
  };
}

type Store = ReturnType<typeof useTasteStore>;
const TasteContext = createContext<Store | null>(null);
export function useTaste() {
  const store = useContext(TasteContext);
  if (!store) throw new Error("TasteProvider is required");
  return store;
}

export function TasteProvider({ children }: { children: ReactNode }) {
  const store = useTasteStore();
  return <TasteContext.Provider value={store}>{children}<AgeGate /></TasteContext.Provider>;
}

function AgeGate() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let acknowledged = false;
    try { acknowledged = sessionStorage.getItem("bcliquor-19") === "yes"; }
    catch { setError("Session storage is unavailable. You may be asked again when you return."); }
    if (!acknowledged) dialog.current?.showModal();
  }, []);
  function acknowledge() {
    try { sessionStorage.setItem("bcliquor-19", "yes"); }
    catch { setError("Session storage is unavailable. This acknowledgement lasts only while this page is open."); }
    dialog.current?.close();
  }
  return <dialog ref={dialog} className="age-dialog" aria-labelledby="age-title" onCancel={event => event.preventDefault()}>
    <span className="eyebrow">BCLIQUOR · DISCOVERY PROTOTYPE</span>
    <h2 id="age-title">{leaving ? "Thanks for stopping by." : "A little check before we begin."}</h2>
    <p>{leaving ? "This wine discovery experience is for adults 19 and older. You can close this tab to leave." : "You must be 19 years of age or older to explore this alcohol-related experience."}</p>
    {error && <p role="status" className="small">{error}</p>}
    {!leaving && <Button onClick={acknowledge} autoFocus>I am 19 or older</Button>}
    <Button variant="ghost" onClick={() => setLeaving(!leaving)}>{leaving ? "Back to age acknowledgement" : "I am under 19 / leave"}</Button>
    <p className="small muted">Please enjoy responsibly. No purchase or consumption is required.</p>
  </dialog>;
}
