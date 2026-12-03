import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return <div className="empty-state section-width"><span className="eyebrow">A SMALL DETOUR</span><h1>This discovery isn&apos;t here.</h1><p>That wine or page isn&apos;t part of this demo collection.</p><Button asChild><Link href="/recommendations">Back to the collection</Link></Button></div>;
}
