"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, SlidersHorizontal, Sparkles } from "lucide-react";
import { useTaste } from "@/components/store";
import { WineCard } from "@/components/wine-card";
import { Button } from "@/components/ui/button";
import { recommend } from "@/lib/discovery";

export default function RecommendationsPage() {
  return <Suspense fallback={<div className="loading-page">Preparing the collection...</div>}><Recommendations/></Suspense>;
}
function Recommendations() {
  const { profile, answers, ratings, ready } = useTaste();
  const params = useSearchParams();
  const [mode, setMode] = useState<"comfort" | "challenge">("comfort");
  const [bcOnly, setBcOnly] = useState(params.get("origin") === "bc");
  const [limit, setLimit] = useState(6);
  const recommendations = recommend(bcOnly ? { ...profile, exclusions: [...profile.exclusions, "bc-only"] } : profile, mode, ratings);
  const personalized = Object.keys(profile.evidence).length > 0;
  return <div className="section-width results-page"><div className="page-intro"><span className="eyebrow">YOUR NEXT CHAPTER IN TASTE</span><h1>{personalized ? <>A little more <em>your taste.</em></> : <>A world of <em>possibility.</em></>}</h1><p>{personalized ? `A starting point for your ${profile.title.toLowerCase()} side. Thoughtful suggestions, never a perfect-match promise.` : "A curated demo wine collection. Tell us a little about yourself for more personal suggestions."}</p></div>
    <div className="results-toolbar"><div className="mode-tabs" role="group" aria-label="Recommendation style"><button aria-pressed={mode === "comfort"} onClick={() => {setMode("comfort");setLimit(6);}}>Stay in My Comfort Zone</button><button aria-pressed={mode === "challenge"} onClick={() => {setMode("challenge");setLimit(6);}}><Sparkles size={15}/> Challenge My Taste</button></div><Link href={Object.keys(answers).length ? "/profile" : "/discover"} className="text-link"><SlidersHorizontal size={16}/> {Object.keys(answers).length ? "Edit my preferences" : "Find My Taste"}</Link></div>
    <div className="results-context"><div><span className="filter-pill">Up to ${profile.budget} CAD</span><span className="filter-pill">{profile.colour ?? "All wine styles"}</span>{profile.exclusions.map(exclusion => <span className="filter-pill" key={exclusion}>{exclusion.replaceAll("-", " ")}</span>)}</div><label className="checkbox-label"><input type="checkbox" checked={bcOnly} onChange={event => {setBcOnly(event.target.checked);setLimit(6);}}/> BC wines only</label></div>
    <div className="results-note"><Sparkles size={17}/><p>{mode === "challenge" ? "One small departure, not a random leap. We change one taste dimension while keeping your style, exclusions, and budget intact." : "Your budget and exclusions come first. Then we consider the taste clues you've shared."} All products and prices below are fictional demo data.</p></div>
    {!ready ? <p role="status">Preparing your discoveries...</p> : <><p className="results-count" aria-live="polite">{recommendations.length} {mode === "challenge" ? "nearby discoveries" : "wines to explore"} · Illustrative CAD prices, before tax</p>
    {recommendations.length ? <><div className="wine-grid">{recommendations.slice(0,limit).map(result => <WineCard key={result.wine.id} wine={result.wine} recommendation={result}/>)}</div>{limit < recommendations.length && <div className="load-more"><Button variant="outline" onClick={() => setLimit(limit + 6)}>Explore more discoveries <ArrowRight size={16}/></Button></div>}</> :
      <div className="empty-state"><Sparkles size={30}/><h2>{mode === "challenge" ? "No small step in this collection." : "No wines fit these boundaries."}</h2><p>{mode === "challenge" ? "We couldn't find a controlled nearby departure with your current clues and filters. We won't stretch your boundaries to fill the page." : "This small demo collection may not cover your taste and budget together. Your exclusions have not been relaxed."}</p><Button variant="outline" asChild><Link href="/profile">Review preferences</Link></Button>{mode === "challenge" && <Button onClick={() => setMode("comfort")}>Back to my comfort zone</Button>}</div>}</>}
    <div className="privacy-note">Your taste, your choice. Nothing is saved between visits unless you enable device saving in <Link href="/profile">your profile</Link>. No chat transcript is stored.</div>
  </div>;
}
