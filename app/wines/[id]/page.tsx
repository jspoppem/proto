import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Leaf } from "lucide-react";
import { wines, money, type Attributes } from "@/lib/catalogue";
import { Bottle } from "@/components/bottle";
import { ProductActions } from "@/components/product-actions";

export function generateStaticParams() { return wines.map(wine => ({id: wine.id})); }
export async function generateMetadata({ params }: { params: Promise<{id:string}> }) {
  const {id} = await params;
  return { title: wines.find(wine => wine.id === id)?.name ?? "Wine not found" };
}
export default async function WineDetail({ params }: { params: Promise<{id:string}> }) {
  const {id} = await params;
  const wine = wines.find(wine => wine.id === id);
  if (!wine) notFound();
  const scales: [keyof Attributes, string, string, string][] = [["sweetness","Sweetness","Dry","Sweet"],["acidity","Freshness","Soft","Bright"],["body","Body","Light","Full"],["fruit","Fruit character","Savoury","Fruit-led"],["tannin","Tannin","Smooth","Grippy"]];
  return <div className="section-width detail-page"><Link href="/recommendations" className="back-link"><ArrowLeft size={15}/> Back to discoveries</Link><div className="detail-grid"><div className={`detail-art tone-${wine.colour}`}><span className="product-badge">{wine.bc ? <><Leaf size={13}/> BRITISH COLUMBIA</> : wine.region}</span><Bottle wine={wine} large/><span className="art-credit">Original bottle illustration · Fictional wine</span></div><div className="detail-copy"><span className="eyebrow">{wine.maker}</span><h1>{wine.name}</h1><p className="detail-grape">{wine.grape} · {wine.region}</p><div className="flavour-tags">{wine.notes.map(note => <span key={note}>{note}</span>)}</div><p className="detail-description">An illustrative {wine.colour === "rose" ? "rose" : wine.colour} wine with a flavour profile built around {wine.notes.slice(0,-1).join(", ").toLowerCase()} and {wine.notes.at(-1)?.toLowerCase()}. Use its taste notes as a starting point for exploring what you enjoy.</p><div className="detail-price">{money(wine.price)} <span>CAD · 750 mL</span></div><p className="small muted">Fictional product & price, before tax. Not available for purchase. No stock or availability information.</p><ProductActions id={wine.id}/></div></div>
    <section className="detail-lower"><div><span className="eyebrow">GET TO KNOW THE STYLE</span><h2>A little more character.</h2><p className="muted">Illustrative attributes on a 0–5 scale, not lab measurements or official tasting notes.</p><div className="attribute-scales">{scales.map(([key,label,low,high]) => <div className="attribute" key={key}><div><strong>{label}</strong><span>{wine.attributes[key]} / 5</span></div><meter min={0} max={5} value={wine.attributes[key]} aria-label={label}/><div className="scale-labels"><span>{low}</span><span>{high}</span></div></div>)}</div></div><aside className="pairing-card"><span className="eyebrow">AT THE TABLE</span><h2>Make room<br/>for flavour.</h2><p>A food pairing idea:</p><strong>{wine.pairing}</strong><p className="small muted">An illustrative flavour pairing, not dietary or health advice. Enjoy the food with or without wine.</p><Link className="text-link" href="/discover">Find your own starting point <ArrowUpRight size={16}/></Link></aside></section>
  </div>;
}
