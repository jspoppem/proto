"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sparkles } from "lucide-react";
import { useTaste } from "@/components/store";
import { Button } from "@/components/ui/button";
import { activeQuestionPath, answerAndTrim, knownWine, nextQuestion, previousQuestion, questions, type QuestionId } from "@/lib/discovery";

export default function Discover() {
  const { answers, setAnswers, ready, profile } = useTaste();
  const router = useRouter();
  const [editing, setEditing] = useState<QuestionId>();
  const [known, setKnown] = useState("");
  const [message, setMessage] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const current = editing ?? nextQuestion(answers);
  const path = activeQuestionPath(answers);
  const completed = path.filter(id => answers[id] !== undefined).length;
  const visibleHistory = path.filter(id => id !== current && answers[id] !== undefined);
  const previous = current ? previousQuestion(answers, current) : undefined;
  useEffect(() => {
    if (ready) heading.current?.focus({preventScroll:true});
  },[current,ready]);
  function answer(value: string) {
    if (!current) return;
    setAnswers(answerAndTrim(answers, current, value));
    setEditing(undefined); setMessage("");
  }
  function submitKnown(event: React.FormEvent) {
    event.preventDefault();
    if (!knownWine(known)) { setMessage("We couldn't match that to this small demo catalogue. Try Pinot Gris, Merlot, Riesling, Chardonnay, Gamay, or Prosecco, or skip this question."); return; }
    answer(known.trim());
  }
  if (!ready) return <div className="loading-page" role="status">Getting your taste journey ready...</div>;
  return <div className="discovery-page section-width"><div className="discovery-title"><Link href="/" className="back-link"><ArrowLeft size={15}/> Back to discovery</Link><button className="text-link" onClick={() => {setAnswers({});setEditing(undefined);setKnown("");setMessage("");}}><RotateCcw size={14}/> Restart</button></div>
    <div className="conversation-layout"><aside className="conversation-aside"><span className="eyebrow">FIND MY TASTE</span><h1>A little chat.<br/><em>A taste of you.</em></h1><p>Discover what you love,<br/>one question at a time.</p><div className="conversation-mark"><Sparkles size={32} strokeWidth={1}/></div><p className="small muted">Wine discovery · Usually 5–7 questions<br/>No AI, just thoughtful branching.</p>
      <div className="journey-log" aria-label="Your answers">{visibleHistory.map(id => <button key={id} onClick={() => { setEditing(id); setKnown(id === "known" ? answers[id] ?? "" : ""); setMessage(""); }}><Check size={13}/><span>{id === "known" ? answers[id] || "Skipped known wine" : questions[id].options.find(option => option[0] === answers[id])?.[1] ?? "Skipped"}</span><small>Edit</small></button>)}</div></aside>
      <section className="question-panel" aria-live="polite">
        {current ? <><div className="question-top"><span className="eyebrow">LET&apos;S FIND YOUR WINE</span><span className="small muted">{completed} answered</span></div><div className="progress-track"><span style={{width: `${Math.min(95, completed / 7 * 100)}%`}}/></div><div key={current} className="question-content"><span className="question-spark"><Sparkles size={23}/></span><h2 ref={heading} tabIndex={-1}>{questions[current].title}</h2><p className="question-hint">{questions[current].hint}</p>
        {current === "known" ? <form onSubmit={submitKnown} className="known-form"><label htmlFor="known-wine">Wine name or grape</label><input id="known-wine" value={known} onChange={event => {setKnown(event.target.value);setMessage("");}} maxLength={120} placeholder="e.g. Pinot Gris" autoComplete="off"/><Button type="submit">Use this as a starting point <ArrowRight size={17}/></Button>{message && <p className="form-message" role="alert">{message}</p>}</form> :
          <div className="answer-options">{questions[current].options.map(([value,label,hint]) => <button key={value} onClick={() => answer(value)} className="answer-option"><span><strong>{label}</strong><small>{hint}</small></span><ArrowUpRightIcon/></button>)}</div>}
        <div className="question-bottom"><Button variant="ghost" onClick={() => { if (previous) {setEditing(previous);setKnown(previous === "known" ? answers[previous] ?? "" : "");setMessage("");} }} disabled={!previous}><ArrowLeft size={14}/> Back</Button><button className="text-link small" onClick={() => answer(current === "known" ? "" : "skip")}>Skip {current === "budget" ? "(use $35 ceiling)" : "this question"}</button></div></div></> :
        <div className="taste-reveal"><span className="question-spark"><Check/></span><span className="eyebrow">A FIRST IMPRESSION, NOT A LABEL</span><h2>You might be<br/><em>{profile.title}.</em></h2><p>{Object.keys(profile.evidence).length ? "Based on what you've shared, here's a starting point for your wine discovery." : "You skipped the flavour questions, so we'll start with a broad selection, not a personalized taste claim."}</p><p className="small muted">Budget: up to ${profile.budget} CAD · {profile.colour ?? "All wine styles"}<br/>You can change your answers at any time.</p><Button onClick={() => router.push("/recommendations")}>See my discoveries <ArrowRight size={17}/></Button><Button variant="ghost" asChild><Link href="/profile">Review & edit preferences</Link></Button></div>}
      </section>
    </div>
  </div>;
}
function ArrowUpRightIcon() { return <ArrowRight size={18} aria-hidden="true"/>; }
