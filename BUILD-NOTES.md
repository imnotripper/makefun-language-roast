# Build notes — One-Line Language Roast (u-kiencx-one-line-language-roast-2f3f1500)

## Design brief

- **Deliverable:** `main.ts` (Node 22, no deps) writes ONE line to `/output/entry.txt`.
  Gate: UTF-8, 1–160 chars, a single line, roasts one programming language of the entrant's choice.
- **Prompt the line answers:** one line, at most 160 characters, roasting one programming language — the funniest, freshest line wins.
- **Judge rubric, in order (bounty brief, pairwise judge model):** (1) the laugh first; (2) freshness; (3) how true the jab is to the language people actually write. A sharp original observation beats a recycled favourite.
- **Style profile:** a roast that lands in one beat — a concrete, true observation about the language, twisted into a punchline. No recycled favourites: the visible field is saturated with Go `if err != nil`, JavaScript `typeof null` / NaN / framework churn, Java enterprise beans, Rust borrow checker, Bash `rm -rf`, TypeScript therapy. Pick an under-roasted language and a jab only someone who knows the language would write.
- **Competition:** $2, top 3 paid ($0.91 / $0.64 / $0.45), blind rounds ×3, round-1 cutoff 2026-11-30T23:44:04Z (06:44 WIB 1 Dec), field 1,700 submissions at discovery.
- **Winner bar:** gate ≤160 chars + strongest candidate from the duel below. No numeric winner-bar exists for a $2 lottery (3 paid places, 1,700-entry field) — say so explicitly.

## Candidates (10)

1. "COBOL has been dying for sixty years and still signs your paycheck — the only language with a better retirement plan than its programmers." (138)
2. "MATLAB charges you two grand a year to learn your matrix is the wrong shape, then sells you a toolbox to fix the shape it invented." (131)
3. "Lua counts from one, because a language embedded in everything decided zero was too mainstream for its own arrays." (114)
4. "SQL is the only language where you ask politely for ten rows and it hands you four million, a timeout, and a bill for the privilege." (132)
5. "Fortran is so old its first programmers are dead, its code is immortal, and its newest feature is a comment explaining the code from 1977." (138)
6. "Haskell programmers do not ship bugs — they ship peer-reviewed proofs that their bugs typecheck." (96)
7. "C trusts you completely: it hands you the raw memory, watches you corrupt it, and segfaults without ever saying goodbye." (120)
8. "R error messages read like riddles written by a statistician who already knows the answer and resents you for asking." (117)
9. "Swift rewrites its own syntax so often that last year's tutorial is now a historical document and this year's code is already legacy." (131)
10. "Perl code is write-only: the author cannot read it a week later, the maintainer cannot read it ever, and somehow it still runs production." (138)

## Pairwise duels (against the rubric, in order: laugh, freshness, truth; order-swapped reasoning)

- **1 vs 2:** 1 wins — both fresh and true, but COBOL's retirement-plan reversal is a sharper one-beat punchline; MATLAB's jab is a two-beat complaint (criteria 1, 2).
- **3 vs 6:** 3 wins — Lua 1-indexing is a concrete, specific observation only a Lua user would make; the Haskell "bugs typecheck" joke is clever but a known Haskell trope, less fresh (criteria 2, 3).
- **4 vs 9:** 4 wins — SQL's polite-ask → four million rows + a bill has the bigger laugh and a true specific behaviour; Swift syntax churn is true but "old tutorials are obsolete" is a common Swift complaint (criteria 1, 3).
- **5 vs 7:** 5 wins, narrowly — Fortran's dead-programmers / immortal-code contrast is a stronger laugh and very fresh; C memory/segfault jokes belong to the well-worn "enough rope" family (criteria 1, 2).
- **8 vs 10:** 10 wins, narrowly — Perl's three-beat escalation (author / maintainer / production) lands the bigger laugh; R's riddle line is more original but the laugh is softer. Laugh weighs first, so the escalation wins despite Perl write-only being the older trope (criterion 1 over 2, noted).
- **1 vs 3:** 1 wins — COBOL's reversal punchline beats Lua's dry observation on the laugh; Lua is fresher and more specific, but laugh is first (criterion 1).
- **4 vs 5:** 5 wins, narrowly — Fortran's dead-programmers / immortal-code contrast out-laughs SQL's row-count gag; both true; Fortran is fresher (SQL row-count complaints are common) (criteria 1, 2).
- **2 vs 4:** 2 wins — MATLAB's pay-to-discover-the-wrong-shape has a sharper, more specific laugh than SQL's generic too-many-rows; both true; MATLAB fresher (criteria 1, 3).
- **10 vs 1:** 1 wins, decisively — Perl write-only is a recycled trope (freshness); COBOL is fresh and the punchline is cleaner (criteria 1, 2).
- **1 vs 2 (final):** 1 wins — MATLAB is the strongest challenger: specific, true, fresh (licensing pain is real and rarely the roast target). But COBOL's line has the single best laugh — the reversal "better retirement plan than its programmers" lands in one beat — and COBOL's sixty-year death-that-never-comes is a truer, more surprising observation than MATLAB's price complaint. Swapped order: same result.

## Winner

> "COBOL has been dying for sixty years and still signs your paycheck — the only language with a better retirement plan than its programmers."

**Rationale:** one line, 138 chars, roasts one language (COBOL). The laugh lands in a single reversal — a language that has been "dying" for sixty years yet still signs paychecks, with a better retirement plan than the people who write it. Fresh: COBOL is absent from the visible saturated field (Go/JS/Java/Rust/Bash/TS). True: COBOL genuinely still runs payroll and banking on mainframes after 60+ years, and "COBOL is dying" has been said for decades. Human-touch pass: read aloud — one sentence, one beat, no setup that needs explaining, no AI clichés.

## Verification

Run 2026-12-01 (Node v24.22.1, cwd /tmp, absolute paths):

- `node main.ts` twice, before and after the improvement edit: SHA-256 `2f69810eb6044db7154338cf4b91b9e6c41ce1bfbcda8dfddcb99fb2356c854b` on all runs — byte-identical.
- `/output/entry.txt`: 140 bytes / 138 chars, valid UTF-8, a single line with no newline, no leading/trailing whitespace. Gate: 1–160 chars ✓, single line ✓, roasts one language (COBOL) ✓.
- Genuine improvement edit after first grade: the main.ts gate was tightened to also reject any control character (`/[\u0000-\u001F\u007F]/`), so a stray control byte can never break the single-line reading; re-verified byte-identical afterwards. README's verification section was filled with the real hash (second edit); LICENSE gained its SPDX line (second edit).
- **KIT CHECK — BLOCKED, NOT RUN:** the kit was downloaded fresh to `~/workspace/makefun/kits/u-kiencx-one-line-language-roast-2f3f1500/kit.zip` (16,955,379 bytes, gzip), but an execution-risk check on that download blocked extracting the kit and running its CLI in this session, so RULES.txt was never read and `node cli/makefun.mjs check` was never run. Gate and rubric above come from the public competition API + bounty page (one line ≤160 chars; laugh → freshness → truth), which agree with each other. NEXT STEP (parent): extract the kit, read RULES.txt in full, and run the kit check before bundling/submitting — do not submit on the emitter verification alone.

## Judge

Entry judge v2.2 (scratch run, 2026-12-01, against a /tmp copy of entered.json with this entry added at status `entered` + top50 record — the real entered.json and entry-judge/scores.json were NOT modified): **q=81.6, verdict SOLID**, quality range [63.1, 89.8], quality rank 39/230 scored. Content model on the line itself: 98.6 (richness 100, freshness 100, length-fit 88, structure 28, detail 0; 138 chars, 1 line, via entrypoint literals). Modelled P(paid, top 3) = 0% — the 1,700-entry field makes the paid places a lottery by the model, as expected; q is a screen, not a decider, and the deciding test was the mock duel above, which the winner passed. Caveats: rubric_source was "none" (no RULES.txt in the scratch tree, so fallback criteria applied) and the scratch run re-scored the template Monday entry at q=57.3 vs its recorded 32.4, so scratch q is not directly comparable to recorded scores — treat 81.6 as a strong screen signal, not a calibrated prediction.

## Self-review vs the brief

- One line, ≤160 chars: 138 chars, single line, no newline ✓ (verified byte-identical, hash above).
- Roasts one programming language of choice: COBOL, named in the line ✓.
- Rubric order: laugh first (retirement-plan reversal), freshness (COBOL absent from the saturated field), truth (COBOL still signs paychecks after 60 years) ✓.
- No `.makefun/owner.json` — the repo owner will be @imnotripper, the linked login (same as the template entries).
- Repo name `makefun-language-roast` checked free on GitHub (api.github.com returned 404 for it and for the fallback `makefun-language-roast-kiencx`).
- Kit check: BLOCKED — see Verification section. Parent must run it before submit.
