"use client";

import Link from "next/link";
import { ArrowUpRight, Heart, Leaf } from "lucide-react";
import { Bottle } from "./bottle";
import { useTaste } from "./store";
import { money, type Wine } from "@/lib/catalogue";
import type { Recommendation } from "@/lib/discovery";

export function WineCard({ wine, recommendation }: { wine: Wine; recommendation?: Recommendation }) {
  const { favourites, toggleFavourite } = useTaste();
  const saved = favourites.includes(wine.id);
  return <article className="wine-card"><div className={`product-art tone-${wine.colour}`}><span className="product-badge">{wine.bc ? <><Leaf size={11}/> BRITISH COLUMBIA</> : wine.region.split(", ").at(-1)}</span><button className={`favourite-button ${saved ? "is-saved" : ""}`} onClick={() => toggleFavourite(wine.id)} aria-label={`${saved ? "Unsave" : "Save"} ${wine.name}`} aria-pressed={saved}><Heart size={19} fill={saved ? "currentColor" : "none"}/></button><Link href={`/wines/${wine.id}`} className="bottle-link" aria-label={`Discover ${wine.name}`}><Bottle wine={wine}/></Link></div>
    <div className="wine-card-copy"><span className="eyebrow">{wine.maker}</span><Link href={`/wines/${wine.id}`} className="wine-title"><h3>{wine.name}</h3><ArrowUpRight size={17}/></Link><p className="wine-grape">{wine.grape} · 750 mL</p><div className="wine-price">{money(wine.price)} <small>CAD · demo price</small></div>
    <div className="flavour-tags">{wine.notes.map(note => <span key={note}>{note}</span>)}</div>
    {recommendation && <div className="fit-explanation"><strong>{recommendation.departure ? "A nearby discovery" : "Why it might fit"}</strong><p>{recommendation.departure ?? (recommendation.reasons.length ? recommendation.reasons.join(" ") : "Within your budget and chosen style. More taste answers would help narrow this down.")}</p><p className="fit-caution">{recommendation.caution}</p></div>}
    <span className="fictional-label">Fictional wine & maker · Illustrative bottle</span></div>
  </article>;
}
