"use client";

import { Check, Heart, ThumbsDown, ThumbsUp } from "lucide-react";
import { useTaste } from "./store";
import { Button } from "./ui/button";

export function ProductActions({ id }: { id: string }) {
  const { favourites, toggleFavourite, ratings, rate, consent } = useTaste();
  const saved = favourites.includes(id);
  return <div className="product-actions"><Button onClick={() => toggleFavourite(id)} aria-pressed={saved}><Heart size={17} fill={saved ? "currentColor" : "none"}/>{saved ? "Saved to favourites" : "Save to favourites"}</Button><div className="feedback-box"><strong>Already familiar with this style?</strong><p>Optional feedback for this fictional wine. No need to try or buy anything.</p><div className="rating-buttons">{([["tried","Tried",Check],["liked","Liked",ThumbsUp],["disliked","Not for me",ThumbsDown]] as const).map(([rating,label,Icon]) => <button key={rating} onClick={() => rate(id,rating)} aria-pressed={ratings[id] === rating}><Icon size={15}/>{label}</button>)}</div><p className="small" role="status">{ratings[id] === "liked" ? "This wine's attributes now gently influence your taste profile and recommendations." : ratings[id] === "disliked" ? "This wine will no longer appear in your recommendations." : ratings[id] === "tried" ? "Noted as tried. This does not imply a like or change your taste." : "Likes gently tune your profile; dislikes remove this wine. Tap again to undo."}</p></div><p className="small muted">{consent ? "Device saving is enabled. Manage or delete your data in My taste profile." : "Saved for this open session only. Enable device saving in My taste profile to keep it."}</p></div>;
}
