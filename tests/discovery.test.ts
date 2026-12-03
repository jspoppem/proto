import { strict as assert } from "node:assert";
import { test } from "node:test";
import { activeQuestionPath, answerAndTrim, answerSchema, buildProfile, knownWine, nextQuestion, previousQuestion, recommend, refineProfile, type Answers } from "../lib/discovery";
import { wines } from "../lib/catalogue";

test("the conversation branches on style and gentle versus bright food clues", () => {
  const start: Answers = { path: "discover", colour: "white", sweetness: "dry" };
  assert.equal(nextQuestion(start), "freshness");
  assert.equal(nextQuestion({ ...start, freshness: "bright" }), "budget");
  assert.equal(nextQuestion({ ...start, freshness: "gentle" }), "body");
  assert.equal(nextQuestion({ ...start, colour: "red" }), "body");
  assert.equal(nextQuestion({ ...start, colour: "red", body: "full" }), "tannin");
});

test("known catalogue tastes shorten discovery; unsupported input never supplies evidence", () => {
  assert.equal(knownWine("  pINot GRis  ")?.grape, "Pinot Gris");
  assert.equal(knownWine("pin"), undefined);
  assert.equal(knownWine("something expensive and nice"), undefined);
  const answers: Answers = { path: "known", known: "Merlot", colour: "red", sweetness: "dry" };
  assert.equal(nextQuestion(answers), "budget");
  assert.equal(buildProfile(answers).attributes.body, 4);
  assert.equal(buildProfile({ ...answers, known: "anything" }).evidence.body, undefined);
  assert.equal(nextQuestion({ ...answers, known: "" }), "body");
});

test("white and red discovery paths finish in six or seven questions", () => {
  for (const colour of ["white","red"] as const) {
    let answers: Answers = {};
    let count = 0;
    const values: Answers = { path: "discover", colour, sweetness: "dry", freshness: "bright", body: "full", tannin: "soft", budget: "35", exclusions: "none" };
    for (let question = nextQuestion(answers); question; question = nextQuestion(answers)) {
      answers = answerAndTrim(answers, question, values[question]!);
      count++;
      assert.ok(count <= 7);
    }
    assert.equal(count, colour === "white" ? 6 : 7);
  }
});

test("editing an early answer removes downstream evidence, constraints, and stale branches", () => {
  const old: Answers = { path: "discover", colour: "red", sweetness: "dry", body: "full", tannin: "bold", budget: "25", exclusions: "bc-only" };
  const updated = answerAndTrim(old, "colour", "white");
  assert.deepEqual(updated, { path: "discover", colour: "white" });
  assert.equal(nextQuestion(updated), "sweetness");
  assert.equal(buildProfile(updated).attributes.tannin, 1.5);
  assert.equal(buildProfile(updated).evidence.tannin, undefined);
  assert.equal(buildProfile(updated).budget, 35);
  assert.deepEqual(buildProfile(updated).exclusions, []);
  const reset = answerAndTrim({ path: "known", known: "Merlot", colour: "red" }, "path", "discover");
  assert.deepEqual(reset, { path: "discover" });
});

test("Back follows the active predecessor while editing completed answers", () => {
  const answers: Answers = { path:"discover", colour:"red", sweetness:"dry", body:"full", tannin:"bold", budget:"35", exclusions:"none" };
  assert.equal(previousQuestion(answers,"colour"),"path");
  assert.equal(previousQuestion(answers,"sweetness"),"colour");
  assert.equal(previousQuestion(answers,"path"),undefined);
  assert.equal(previousQuestion(answers,"budget"),"tannin");
  assert.equal(previousQuestion(answers,"freshness"),undefined);
  assert.deepEqual(activeQuestionPath(answers),["path","colour","sweetness","body","tannin","budget","exclusions"]);
  const reordered: Answers = {exclusions:"none", budget:"35", colour:"white", path:"discover", freshness:"bright", sweetness:"dry"};
  assert.equal(previousQuestion(reordered,"budget"),"freshness");
});

test("skips are neutral and a complete skipped journey terminates", () => {
  let answers: Answers = {};
  for (let i = 0; i < 12; i++) {
    const question = nextQuestion(answers);
    if (!question) break;
    answers = answerAndTrim(answers, question, "skip");
  }
  assert.equal(nextQuestion(answers), undefined);
  assert.deepEqual(buildProfile(answers).evidence, {});
  assert.equal(buildProfile(answers).budget, 35);
  assert.equal(buildProfile(answers).category, "wine");
  assert.equal(answerSchema.safeParse({ colour: "beer" }).success, false);
});

test("hard budget, style, exclusions and disliked wines apply in both recommendation modes", () => {
  const profile = buildProfile({ path: "discover", colour: "red", sweetness: "dry", body: "light", tannin: "soft", budget: "25", exclusions: "bc-only" });
  for (const mode of ["comfort","challenge"] as const) {
    for (const {wine} of recommend(profile, mode, { "wild-raspberry": "disliked" })) {
      assert.ok(wine.price <= 25);
      assert.equal(wine.colour, "red");
      assert.equal(wine.bc, true);
      assert.notEqual(wine.id, "wild-raspberry");
    }
  }
  assert.ok(recommend(buildProfile({colour:"white",budget:"25"}), "comfort").length > 0);
  assert.deepEqual(recommend(buildProfile({colour:"red",exclusions:"no-red"}), "comfort"), []);
  assert.ok(recommend(buildProfile({exclusions:"no-sweet"}),"comfort").every(r => r.wine.attributes.sweetness <= 2));
  assert.ok(recommend(buildProfile({exclusions:"no-white"}),"comfort").every(r => r.wine.colour !== "white"));
});

test("challenge is exactly one controlled departure and never silently relaxes constraints", () => {
  const profile = buildProfile({colour:"white",sweetness:"dry",freshness:"bright",budget:"35",exclusions:"bc-only"});
  const results = recommend(profile, "challenge");
  assert.ok(results.length > 0, "fixture should exercise actual challenge candidates");
  for (const result of results) {
    const distances = Object.entries(profile.evidence).map(([key]) => Math.abs(result.wine.attributes[key as keyof typeof profile.attributes] - profile.attributes[key as keyof typeof profile.attributes]));
    assert.equal(distances.filter(value => value >= 1.5).length, 1);
    assert.ok(Math.max(...distances) <= 3);
    assert.ok(result.departure);
    assert.equal(result.wine.bc,true);
    assert.equal(result.wine.colour,"white");
    assert.ok(result.wine.price <= 35);
  }
  assert.deepEqual(recommend(buildProfile({}),"challenge"), []);
});

test("likes gently tune attributes, tried is neutral, and removing feedback restores the baseline", () => {
  const profile = buildProfile({sweetness:"dry",body:"light"});
  const liked = wines.find(wine => wine.id === "velvet-hills")!;
  const adjusted = refineProfile(profile, { [liked.id]:"liked" });
  assert.equal(adjusted.attributes.body, profile.attributes.body * .8 + liked.attributes.body * .2);
  assert.equal(adjusted.budget,profile.budget);
  assert.deepEqual(adjusted.exclusions,profile.exclusions);
  assert.deepEqual(refineProfile(profile, { [liked.id]:"tried" }),profile);
  assert.deepEqual(refineProfile(profile, {}),profile);
  assert.equal(recommend(profile,"comfort",{[liked.id]:"disliked"}).some(result => result.wine.id === liked.id),false);
  assert.equal(buildProfile({sweetness:"dry"}).attributes.sweetness,0);
});
