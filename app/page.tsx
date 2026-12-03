import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Grape, Leaf, MessageCircle, Sparkles, Wine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Bottle } from "@/components/bottle";
import { wines, money } from "@/lib/catalogue";

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow"><span className="tiny-line"/> A LITTLE CURIOSITY. A WORLD OF TASTE.</span>
        <h1>Your next<br/>favourite is<br/><em>waiting.</em></h1>
        <p>Not sure where to start? Start with you.<br className="desktop-break"/> Discover wines that feel like your kind of thing.</p>
        <Button asChild><Link href="/discover">Find My Taste <ArrowUpRight size={19}/></Link></Button>
        <span className="hero-caption">A few thoughtful questions. A more personal discovery.</span>
      </div>
      <div className="hero-art" role="img" aria-label="Illustrated sunlit vineyard landscape inspired by British Columbia">
        <div className="landscape-label"><span className="location-dot"/> INSPIRED BY THE OKANAGAN, BC</div>
        <div className="hero-bottle hero-bottle-back"><Bottle wine={wines[12]} large/></div>
        <div className="hero-bottle hero-bottle-front"><Bottle wine={wines[0]} large/></div>
        <div className="floating-note"><span className="note-icon"><Sparkles size={20}/></span><div>A little more <em>you.</em><small>Discover your taste, not a trend.</small></div></div>
        <span className="art-credit">Original illustration · Demo wines</span>
      </div>
    </section>
    <section className="category-strip section-width" aria-labelledby="explore-title"><span id="explore-title" className="eyebrow">FOLLOW YOUR CURIOSITY</span><Link href="/recommendations"><Wine size={20}/> Wine <ArrowUpRight size={15}/></Link>{["Beer","Spirits","Cocktails"].map(name => <span className="coming-category" key={name}>{name}<small>Coming later</small></span>)}<Link href="/discover"><Sparkles size={19}/> Surprise me <small>with wine</small></Link></section>
    <section className="intro-section section-width">
      <div className="intro-heading"><span className="eyebrow">YOUR TASTE. YOUR STARTING POINT.</span><h2>Less guessing.<br/><em>More discovering.</em></h2></div>
      <div className="intro-body"><p>You don&apos;t need to know your Pinot from your Merlot. Just know what you enjoy. We&apos;ll connect the dots.</p><div className="feature-grid"><div><MessageCircle/><h3>A conversation, not a quiz</h3><p>Simple questions that follow your lead.</p></div><div><Compass/><h3>A reason for every pick</h3><p>Understand why a wine might be for you.</p></div><div><Leaf/><h3>Room to explore</h3><p>Stay with the familiar, or try a nearby style.</p></div></div></div>
    </section>
    <section className="discovery-band section-width"><div className="band-art"><span className="orbit orbit-one"/><span className="orbit orbit-two"/><Grape size={70} strokeWidth={0.7}/><span className="little-star">✦</span></div><div><span className="eyebrow">MEET FIND MY TASTE</span><h2>A good place to find<br/><em>your kind of wine.</em></h2><p>Discover what you love, one question at a time.</p></div><Button asChild><Link href="/discover">Let&apos;s discover <ArrowRight size={17}/></Link></Button></section>
    <section className="section-width picks-section"><div className="section-heading"><div><span className="eyebrow">A FEW PLACES TO BEGIN</span><h2>Worth a little curiosity.</h2></div><Link href="/recommendations" className="text-link">Explore the demo collection <ArrowUpRight size={17}/></Link></div>
      <div className="home-products">{[wines[0],wines[12],wines[22],wines[25]].map(wine => <Link className="home-product" key={wine.id} href={`/wines/${wine.id}`}><div className={`product-art tone-${wine.colour}`}><span className="product-badge">{wine.bc ? "BC DISCOVERY" : "WORLD DISCOVERY"}</span><Bottle wine={wine}/><span className="product-arrow"><ArrowUpRight size={18}/></span></div><div className="product-meta"><span>{wine.maker}</span><h3>{wine.name}</h3><p>{wine.grape} <span>·</span> {money(wine.price)}</p><small>Fictional demo wine · 750 mL</small></div></Link>)}</div>
    </section>
    <section className="journal section-width"><div className="journal-visual"><span className="eyebrow">NEARBY HAS A LOT TO OFFER.</span><h2>Rooted here.<br/><em>Ready to discover.</em></h2><Link href="/recommendations?origin=bc" className="text-link">Explore BC demo wines <ArrowUpRight size={17}/></Link><span className="journal-caption">An illustrated escape to wine country.</span></div><div className="journal-copy"><span className="eyebrow">THE SLOW DISCOVERY</span><h2>Good taste is<br/>an open mind.</h2><p>A place. A flavour. Something a little unexpected. Our collection is a starting point for getting to know your own preferences.</p><p className="muted small">Inspired by BC wine country and the editorial spirit of food, drink, and discovery. This concept does not reproduce live BCLIQUOR promotions, events, or offers.</p><Link href="/discover" className="text-link">Start with your taste <ArrowRight size={17}/></Link></div></section>
  </>;
}
