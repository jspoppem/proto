"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTaste } from "./store";

export function Header() {
  const path = usePathname();
  const { favourites } = useTaste();
  const [open, setOpen] = useState(false);
  return <>
    <div className="announcement">A new way to find your favourites. <Link href="/discover">Meet your taste <ArrowUpRight size={12}/></Link><span className="demo-top">A BCLIQUOR concept experience</span></div>
    <header className="header">
      <Link href="/" className="wordmark" aria-label="BCLIQUOR home">BC<span>LIQUOR</span><small>A WORLD TO DISCOVER</small></Link>
      <nav aria-label="Main navigation" className={open ? "nav nav-open" : "nav"}>
        {[["/recommendations","Discover wines"],["/discover","Find My Taste"],["/profile","My taste profile"]].map(([href,label]) =>
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}{href === "/discover" && <span className="nav-new">NEW</span>}</Link>)}
      </nav>
      <div className="header-actions"><Link href="/profile#favourites" className="icon-link" aria-label={`Favourites, ${favourites.length} saved`}><Heart size={20}/>{favourites.length > 0 && <span>{favourites.length}</span>}</Link>
        <button className="mobile-menu icon-link" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button></div>
    </header>
  </>;
}
export function Footer() {
  return <footer className="footer"><div><Link href="/" className="footer-logo">BCLIQUOR</Link><p>Good taste starts with curiosity.</p></div><div><p>Discovery, thoughtfully.</p><p className="small">19+ · Please enjoy responsibly.</p></div><div className="footer-disclosure">Prototype, not a store. All wines, makers, bottle artwork, and CAD prices are fictional and illustrative. No live inventory, purchasing, or official offers. <Link href="/profile">Privacy & device data</Link></div></footer>;
}
