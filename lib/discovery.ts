import { z } from "zod";
import { wines, type Attributes, type Wine } from "./catalogue";

export const questionIds = ["path", "known", "colour", "sweetness", "freshness", "body", "tannin", "fruit", "budget", "exclusions"] as const;
export type QuestionId = typeof questionIds[number];
export type Answers = Partial<Record<QuestionId, string>>;
export type Profile = {
  category: "wine";
  attributes: Attributes;
  evidence: Partial<Record<keyof Attributes, number>>;
  budget: number;
  colour?: Wine["colour"];
  exclusions: string[];
  title: string;
};
export const answerSchema = z.object({
  path: z.enum(["discover", "known", "skip"]).optional(),
  known: z.string().max(120).optional(),
  colour: z.enum(["white", "red", "rose", "sparkling", "any", "skip"]).optional(),
  sweetness: z.enum(["dry", "middle", "sweet", "skip"]).optional(),
  freshness: z.enum(["bright", "gentle", "skip"]).optional(),
  body: z.enum(["light", "full", "skip"]).optional(),
  tannin: z.enum(["soft", "bold", "skip"]).optional(),
  fruit: z.enum(["fruit", "savoury", "skip"]).optional(),
  budget: z.enum(["25", "35", "50", "100", "skip"]).optional(),
  exclusions: z.enum(["none", "no-red", "no-white", "no-sweet", "bc-only", "skip"]).optional(),
});
export const questions: Record<QuestionId, { title: string; hint: string; options: [string, string, string][] }> = {
  path: { title: "Let's start with you.", hint: "No wine vocabulary needed. There are no wrong answers.", options: [["discover","Help me discover","I'm open to a little guidance"],["known","I know what I like","Start with a wine I already enjoy"]] },
  known: { title: "What's a wine you enjoy?", hint: "Try a grape such as Pinot Gris, Merlot, or Riesling. This is a simple catalogue lookup, not AI.", options: [] },
  colour: { title: "What are you in the mood for?", hint: "Choose a style, or leave the door open.", options: [["white","White","Crisp to richly textured"],["red","Red","Light and juicy to bold"],["rose","Rose","Fresh and berry-led"],["sparkling","Sparkling","A little brightness"],["any","Surprise me","Any wine style"]] },
  sweetness: { title: "How sweet is your sweet spot?", hint: "Fruit flavours don't necessarily mean a wine is sweet.", options: [["dry","Not sweet","Think unsweetened tea"],["middle","A little sweetness","Think lightly sweetened lemonade"],["sweet","Definitely sweet","Think ripe peaches in syrup"]] },
  freshness: { title: "A squeeze of lemon, or something softer?", hint: "Food comparisons are only a gentle clue to your taste.", options: [["bright","Bring on the brightness","I enjoy tart apples and citrus"],["gentle","Keep it mellow","I prefer ripe pear to sharp lemon"]] },
  body: { title: "Light and delicate, or rich and rounded?", hint: "Think about texture, not strength. This is a loose food comparison.", options: [["light","Light & refreshing","Like the lightness of coconut water"],["full","Rich & rounded","Like the texture of a creamy soup"]] },
  tannin: { title: "How do you feel about a drying finish?", hint: "Tannin is that grippy sensation you might notice in strong black tea.", options: [["soft","Soft & smooth","Less of that drying feeling"],["bold","A little grip is good","I enjoy a structured finish"]] },
  fruit: { title: "Which flavours draw you in?", hint: "These are aromas and flavours, not added ingredients.", options: [["fruit","Fresh fruit","Berries, orchard fruit, citrus"],["savoury","Earth & spice","Herbs, pepper, earthy notes"]] },
  budget: { title: "What feels comfortable per bottle?", hint: "Illustrative Canadian dollars, before tax. We'll keep this as a firm ceiling.", options: [["25","Up to $25","Everyday discoveries"],["35","Up to $35","A little more to explore"],["50","Up to $50","Room for something different"],["100","Up to $100","A wider range"]] },
  exclusions: { title: "Anything we should leave out?", hint: "Your boundaries always come before a recommendation score. You can edit these later.", options: [["none","No exclusions","Keep my chosen style"],["no-red","No red wines","Exclude all red wines"],["no-white","No white wines","Exclude all white wines"],["no-sweet","No sweet wines","Exclude wines above off-dry"],["bc-only","BC wines only","Keep it close to home"]] },
};

export function knownWine(text: string): Wine | undefined {
  const normalized = text.trim().toLowerCase();
  if (normalized.length < 3) return;
  return wines.find(wine => wine.name.toLowerCase() === normalized || wine.grape.toLowerCase() === normalized);
}

export function buildProfile(answers: Answers): Profile {
  const a = answerSchema.parse(answers);
  const attributes: Attributes = { sweetness: 1.5, acidity: 3, body: 2.5, fruit: 3.5, tannin: 1.5 };
  const evidence: Profile["evidence"] = {};
  const known = a.path === "known" && a.known ? knownWine(a.known) : undefined;
  if (known) for (const key of Object.keys(attributes) as (keyof Attributes)[]) { attributes[key] = known.attributes[key]; evidence[key] = 0.7; }
  const assign = (key: keyof Attributes, value: number, weight: number) => { attributes[key] = value; evidence[key] = weight; };
  if (a.sweetness && a.sweetness !== "skip") assign("sweetness", { dry: 0, middle: 2, sweet: 4.5 }[a.sweetness], 1);
  if (a.freshness && a.freshness !== "skip") assign("acidity", a.freshness === "bright" ? 4.5 : 2, 0.45);
  if (a.body && a.body !== "skip") assign("body", a.body === "light" ? 1.5 : 4.5, 0.45);
  if (a.tannin && a.tannin !== "skip") assign("tannin", a.tannin === "soft" ? 1 : 4, 0.8);
  if (a.fruit && a.fruit !== "skip") assign("fruit", a.fruit === "fruit" ? 4.5 : 2, 0.8);
  const colour = a.colour && a.colour !== "any" && a.colour !== "skip" ? a.colour : undefined;
  const exclusions = a.exclusions && !["none","skip"].includes(a.exclusions) ? [a.exclusions] : [];
  return { category: "wine", attributes, evidence, budget: a.budget && a.budget !== "skip" ? Number(a.budget) : 35, colour, exclusions,
    title: attributes.sweetness >= 3.5 ? "Lush & Fruit-forward" : attributes.body >= 4 ? "Rich & Rounded" : attributes.acidity >= 3.5 ? "Fruity & Refreshing" : "Soft & Easygoing" };
}

export function nextQuestion(answers: Answers): QuestionId | undefined {
  if (!answers.path) return "path";
  if (answers.path === "known" && answers.known === undefined) return "known";
  if (!answers.colour) return "colour";
  const recognized = answers.path === "known" && answers.known && knownWine(answers.known);
  if (!recognized) {
    if (!answers.sweetness) return "sweetness";
    if (answers.colour === "red") {
      if (!answers.body) return "body";
      if (!answers.tannin) return "tannin";
    } else {
      if (!answers.freshness) return "freshness";
      if (answers.freshness === "gentle" && !answers.body) return "body";
    }
  }
  if (!answers.budget) return "budget";
  if (!answers.exclusions) return "exclusions";
}

export function answerAndTrim(answers: Answers, id: QuestionId, value: string): Answers {
  const result: Answers = {};
  let next = nextQuestion(result);
  while (next && next !== id) {
    if (answers[next] === undefined) break;
    result[next] = answers[next];
    next = nextQuestion(result);
  }
  result[id] = value;
  return result;
}

export function activeQuestionPath(answers: Answers): QuestionId[] {
  const path: QuestionId[] = [];
  const visited: Answers = {};
  for (let question = nextQuestion(visited); question; question = nextQuestion(visited)) {
    path.push(question);
    if (answers[question] === undefined) break;
    visited[question] = answers[question];
  }
  return path;
}

export function previousQuestion(answers: Answers, current: QuestionId): QuestionId | undefined {
  const path = activeQuestionPath(answers);
  const index = path.indexOf(current);
  return index > 0 ? path[index - 1] : undefined;
}

export type Recommendation = { wine: Wine; reasons: string[]; caution: string; departure?: string; score: number };
export type Ratings = Record<string, "tried" | "liked" | "disliked">;
export function refineProfile(profile: Profile, ratings: Ratings): Profile {
  const keys = Object.keys(profile.attributes) as (keyof Attributes)[];
  const liked = wines.filter(w => ratings[w.id] === "liked");
  const attributes = { ...profile.attributes };
  for (const key of keys) {
    if (liked.length) attributes[key] = attributes[key] * 0.8 + liked.reduce((sum,w) => sum + w.attributes[key], 0) / liked.length * 0.2;
  }
  return { ...profile, attributes };
}
export function recommend(profile: Profile, mode: "comfort" | "challenge", ratings: Ratings = {}): Recommendation[] {
  const keys = Object.keys(profile.attributes) as (keyof Attributes)[];
  const target = refineProfile(profile, ratings).attributes;
  return wines.filter(w => w.price <= profile.budget && (!profile.colour || w.colour === profile.colour) && ratings[w.id] !== "disliked"
    && (!profile.exclusions.includes("no-red") || w.colour !== "red")
    && (!profile.exclusions.includes("no-white") || w.colour !== "white")
    && (!profile.exclusions.includes("no-sweet") || w.attributes.sweetness <= 2)
    && (!profile.exclusions.includes("bc-only") || w.bc)).flatMap(wine => {
    const differences = keys.map(key => ({ key, distance: Math.abs(wine.attributes[key] - target[key]) })).sort((a,b) => b.distance - a.distance);
    const weighted = keys.reduce((sum,key) => sum + Math.abs(wine.attributes[key] - target[key]) * (profile.evidence[key] ?? 0.15), 0);
    const departures = differences.filter(d => d.distance >= 1.5 && (profile.evidence[d.key] ?? 0) >= 0.4);
    if (mode === "challenge" && (departures.length !== 1 || departures[0].distance > 3)) return [];
    const labels: Record<keyof Attributes,string> = { sweetness: "sweetness", acidity: "freshness", body: "body", fruit: "fruit character", tannin: "tannin" };
    const near = [...differences].reverse().filter(d => d.distance <= 1 && profile.evidence[d.key]);
    const mismatch = differences.find(d => d.distance >= 1.5 && (profile.evidence[d.key] ?? 0) >= 0.4);
    return [{ wine, score: weighted, reasons: near.slice(0,2).map(d => `Its ${labels[d.key]} is close to your preferences.`),
      caution: mismatch ? `You may notice ${wine.attributes[mismatch.key] > target[mismatch.key] ? "more" : "less"} ${labels[mismatch.key]} than you prefer.` : "A promising starting point, not a guarantee of taste.",
      departure: mode === "challenge" ? `A small step ${wine.attributes[departures[0].key] > target[departures[0].key] ? "up" : "down"} in ${labels[departures[0].key]}; your other preferences stay close.` : undefined }];
  }).sort((a,b) => a.score-b.score || a.wine.price-b.wine.price);
}
