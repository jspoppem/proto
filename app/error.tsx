"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
export default function ErrorPage({error,reset}:{error: Error & {digest?:string};reset:()=>void}) {
  useEffect(() => {console.error("Discovery page failed",error);},[error]);
  return <div className="empty-state"><h1>A little interruption.</h1><p>This page couldn&apos;t load. Your browser may still have your saved preferences.</p><Button onClick={reset}>Try again</Button></div>;
}
