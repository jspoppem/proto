import type { Wine } from "@/lib/catalogue";

export function Bottle({ wine, large = false }: { wine: Wine; large?: boolean }) {
  const liquid = { white: "#b2b275", red: "#3d292d", rose: "#d49c84", sparkling: "#8e9d72" }[wine.colour];
  return <svg className={large ? "bottle bottle-large" : "bottle"} viewBox="0 0 120 330" role="img" aria-label={`Illustrated ${wine.name} bottle`}>
    <ellipse cx="60" cy="320" rx="37" ry="5" fill="#222" opacity=".12" />
    <path d="M47 13h26v67c0 20 24 27 24 47v181q0 11-11 11H34q-11 0-11-11V127c0-20 24-27 24-47Z" fill={liquid} />
    <path d="M48 20h8v68c0 17-24 29-24 47v165" stroke="#fff" strokeWidth="5" fill="none" opacity=".15"/>
    <path d="M47 12h26v44H47z" fill={wine.colour === "sparkling" ? "#b99b62" : wine.colour === "red" ? "#282c26" : "#dfd6ba"}/>
    <path d="M47 12h26v5H47z" fill="#222" opacity=".15"/>
    <path d="M24 173h72v96H24z" fill="#f3eedf" />
    <path d="M29 178h62v86H29z" fill="none" stroke="#b09a73" strokeWidth=".5"/>
    <path d="m43 201 17-14 17 14-9-4-8 9-8-9z" fill="#717d5a"/>
    <text x="60" y="221" textAnchor="middle" fill="#334135" fontFamily="Georgia, serif" fontSize="9">{wine.maker.split(" ").slice(0,2).join(" ")}</text>
    <text x="60" y="237" textAnchor="middle" fill="#334135" fontFamily="Georgia, serif" fontSize="7">{wine.name}</text>
    <text x="60" y="251" textAnchor="middle" fill="#786f5b" fontFamily="sans-serif" fontSize="5">ILLUSTRATIVE WINE · 750 mL</text>
  </svg>;
}
