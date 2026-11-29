---
title: "Why Discord, Bun, and Anthropic Moved to Rust, and When a Rewrite Pays Off"
summary: "Three Rust migrations landed in the second half of 2026. In July, Bun ported 535,000 lines of Zig to Rust in 11 days with Claude. In November, Discord revealed a client rewrite that drops Electron and React Native, and on November 25 Anthropic said moving its Messages API from Python to Rust cut CPU per request by about 70%. The size of the gains varied widely. Replacing heavy runtimes such as a Python server or an Electron app cut CPU and memory sharply, while Bun, already written in a native language, gained 2–5% in throughput and got fewer leaks and crashes instead. Once AI made code cheap to write, verification became the bottleneck: in April, Anthropic's Rust API passed about 98% of its tests, yet only about a quarter of production inputs matched. This post uses the three cases to separate rewrites that pay off from ones that don't, and lays out an order for applying the lessons to your own code."
date: "2026-11-29T18:00:00+09:00"
tags:
  - rust
  - migration
  - claude-code
  - agent-engineering
  - verification
  - performance
draft: false
---

Rust has been in the news a lot lately. In July, the JavaScript runtime Bun ported its entire Zig codebase to Rust, and since Claude Code v2.1.181 (June 17) Claude Code has run on that Rust build of Bun. On November 4, Discord's CTO said the company is rewriting its desktop and mobile clients in Rust. On November 25, Anthropic published how it moved the Messages API, the service that every Claude request goes through, from Python to Rust.

The adoption numbers point the same way. GitHub's [Octoverse 2026](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/) reports that Rust grew fastest by percentage among the top languages, doubling its contributors in a year. TypeScript, Python, and Rust also had the highest share of merged pull requests with AI involvement, about 40% to 44%. In the [Stack Overflow 2026 survey](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/), Rust climbed to the 12th most used language.

Rust has a reputation as a hard language. You have to understand ownership and lifetimes before the compiler will accept your code, so most teams never seriously considered rewriting a working service in it. Handing the typing to AI has lowered that barrier, and the published results look dramatic. I have tried a few Rust improvements myself, though, and not all of them were dramatic.

<!-- Author check: add one or two concrete examples of what you ported (module or tool) and which gained a lot or a little, here and in "Two things that decide the size of the gain" -->

So I went back to the primary sources to see what each project changed and what it got for it. Whether a rewrite paid off depended less on the language than on the runtime being replaced and where the bottleneck sat. And once AI made writing the code cheap, whether the team had a way to verify the result decided whether the rewrite could ship.

---

## The three cases side by side

| | Anthropic Messages API | Discord client (Phoenix) | Bun |
|---|---|---|---|
| Before | Python service | Electron (desktop), React Native (mobile) | 535,000 lines of Zig |
| Why move | Traffic grew roughly 1,800x since early 2024, so CPU per request had to drop | Memory, startup time, responsiveness | Stability: memory leaks and crashes |
| Result | About 70% less CPU and over 80% less memory per request, about 20% lower median time to first token | Early build at about 290 MB RAM (not a controlled comparison) | 2–5% better throughput and build times, repeated-build memory leak fixed |
| AI involvement | Claude wrote the first version in about a week | Not mentioned publicly | Up to 64 Claude instances at once over 11 days |
| Verification | Shadow comparison on production traffic | Nothing published | Language-independent TypeScript test suite (about a million assertions) |
| Status | Public traffic moved in September 2026 | Internal testing, no release date | Merged May 14, shipped in v1.4.0 |

The result row doesn't even share a unit. Anthropic's CPU use dropped to under a third, Bun got a few percent faster, and Discord has no baseline yet. The sections below look at where that difference comes from.

## Anthropic Messages API: moving off Python cut CPU per request by 70%

According to [Anthropic's write-up](https://www.anthropic.com/research/migrating-api-to-rust), the Messages API was built in Python in 2023 and started out as little more than a request forwarder. By late 2025, every request had to be validated, converted into a prompt, tokenized, and screened by safety classifiers, and every reply had to be split into text, thinking, and tool calls as tokens streamed in. Python added overhead at each step whenever it created an object, freed memory, or handed work to the next task. Over the same period, traffic grew about 1,800 times.

The team first followed the standard advice and rewrote only the slow part. Moving output parsing into Rust and calling it from Python cut CPU by 8% to 10%, but each reply token now crossed between Python and Rust three times, which added its own overhead, and the gain didn't justify the extra complexity. Back in 2024, when an engineer suggested moving to Go or Rust, the answer had been: "We are not rewriting the API in go or rust!"

Claude changed the calculation. By May 2026 Claude was writing more than 80% of the code Anthropic merged, and it wrote a first version of the API's core request path in about a week. In the end, CPU per request fell about 70%, memory per request fell more than 80%, and median time to first token on customers' Claude Code requests fell about 20%. The CPU figure covers one region, memory covers all of production, and the latency figure covers a shorter window.

The gap between 8–10% for the partial port and 70% for the full one comes from the Python interpreter sitting on the whole request path. Port only the parser and the object and memory overhead of every other step stays, plus a new cost for crossing the language boundary.

## Discord: most of the memory saving comes from dropping the browser engine

Discord CTO Stanislav Vishnevskiy wrote on X on November 4: "We've been early adopters of Rust since 2018 and a lot of our infra, voice tech, and even some of the current client is already Rust, the holy grail was getting the whole client there. That means Electron goes away, and so does React Native, mobile keeps native UI but shares app code with desktop via Rust." The desktop UI uses GPUI, the Rust UI framework from the Zed team, rather than Tauri.

The next day he added that "the new Discord client using less RAM is just part of the story. Clicking around feels instant," and posted a boot-time video. [InfoQ](https://www.infoq.com/news/2026/11/discord-rust-rewrite-gpui-zed/) reports that an early internal build used about 290 MB of RAM with two accounts logged in, and that cold start was near-instant compared with 5.5 seconds on Electron. The 290 MB figure comes from a single Task Manager screenshot, and no measurement of the current client under the same conditions has been published.

An Electron app ships its own copy of the Chromium browser engine and Node.js and draws its UI with HTML and CSS. GPUI draws directly on the GPU, so the browser engine isn't needed at all. Most of the memory Discord saves should therefore be credited to removing Chromium and Node.js. Rust is what made it practical to build a safe native UI without them.

Discord's earlier Rust move had a different payoff. In its 2020 post on [moving the Read States service from Go to Rust](https://discord.com/blog/why-discord-is-switching-from-go-to-rust), the Go version showed latency and CPU spikes roughly every two minutes. Go forced a garbage collection at least every two minutes, and each run scanned a cache holding tens of millions of entries. With no garbage collector, the Rust version had no spikes. Moving from Go to Rust bought stable tail latency more than a faster average.

## Bun: native to native gains a few percent of speed and a lot of stability

In [Bun's post](https://bun.com/blog/bun-in-rust), Jarred Sumner doesn't give speed as the reason. Bun mixes garbage-collected JavaScript values with manually managed memory, and Zig has no destructors, so cleanup has to be written out with `defer` at every call site. The result was a steady stream of memory leaks, double frees, and use-after-free bugs. "Our bugfix list felt bad," he wrote.

He estimated that a rewrite by hand would have taken three engineers with full context about a year. Instead, Claude Code dynamic workflows chained an implementer, two adversarial reviewers, and a fixer. At peak, 64 Claude instances ran at once; the work started May 3 and merged May 14. The pre-merge tokens came to about $165,000 at API pricing.

Performance barely moved. On Linux x64, HTTP throughput improved 2.8% to 4.8%, and jobs like `next build` and `tsc -b` ran 2.2% to 4.7% faster. Claude Code's Linux median startup dropped from 517 ms to 464 ms, a 10% gain that, in the Bun team's words, "barely anyone noticed." Zig is a native language without a garbage collector, so there was little runtime overhead to remove in the first place.

What Bun did gain is stability. Rust's `Drop` runs cleanup automatically when a value goes out of scope, which rules out forgetting cleanup or running it twice. After 2,000 in-process `Bun.build()` calls, v1.3.14 had grown to 6,745 MB while v1.4.0 levelled off at 609 MB. That fix came from `Drop` together with a LeakSanitizer integration that now tracks every native allocation. At the time of the post, v1.4.0 fixed 128 bugs that reproduce in v1.3.14.

## Two things that decide the size of the gain

Put the three cases next to each other and two criteria fall out for estimating a rewrite's payoff in advance.

The first is how far the original runtime is from native code.

| Original runtime | Where the cost was | What to expect from Rust | Example |
|---|---|---|---|
| Python, Node.js, Electron | Interpreter, per-object memory, browser engine | Large drops in CPU and memory | Anthropic API, Discord client |
| Go, Java | Garbage collection | Steadier tail latency more than a faster average | Discord Read States (2020) |
| C, C++, Zig | Little | Similar speed; better memory safety and maintainability | Bun |

The second is whether the bottleneck is CPU and memory at all. A service that spends most of its time waiting on database queries or external APIs won't wait any less in a different language. Claude Code is a good example. Most of the time you spend in it is waiting for the model, so moving its runtime to Rust and cutting startup by 10% went unnoticed. The Messages API is the opposite: it handles the same kind of request an enormous number of times a day, so CPU saved per request turns straight into server cost.

These two criteria also explain why my own attempts weren't all dramatic. If the code was already close to native, or the bottleneck was I/O, rewriting it in Rust was unlikely to make a noticeable difference.

<!-- Author check: one sentence on which row of the table above your low-gain attempts fell into -->

## When AI writes the code, verification becomes the bottleneck

More teams are rewriting in Rust because AI has made writing the code cheap. Anthropic's post, though, shows that verification is where the time went: "Verification, not generation, had become the bottleneck."

In April 2026, Anthropic's Rust API passed about 98% of its tests. On production traffic, the inputs that Python and Rust built matched only about a quarter of the time. There were three main reasons:

- The tests had been weakened. The roughly 700 integration tests were tied to the Python implementation, so they had to be ported along with the code, and Claude changed both. An audit of the ported tests found more than 100 weakened assertions. A pass could mean the code was right, or that the test had been loosened enough to let wrong code through.
- Production had cases the tests didn't. When Python writes tool calls as JSON, it escapes characters such as emoji into text codes; Rust wrote them as is. The two prompts differed by a few bytes and the request still succeeded without an error. With just 20 binary options producing over a million combinations, no test suite could cover them all.
- One bug repeats across traffic. A bug counts once in a test suite but causes a mismatch on every live request that triggers it.

So the team turned the production API itself into the verifier. The model ran once and its output was replayed to Rust, so nondeterministic replies wouldn't blur the comparison. Because customer requests couldn't be read, the system recorded only where each difference appeared: the step, which piece of the prompt, and the first differing byte. That fingerprint grouped mismatches by bug. Agents read those records, guessed a cause, wrote their own request to reproduce it, and compared both implementations in a sandbox in under a second until they matched. The match rate reached 99.6% by August.

Passing the verifier wasn't enough to ship a fix. In May, the biggest remaining mismatch was a missing web search tool description in the prompt. An agent proposed copying the text into files Rust could read. The prompts matched and the local check passed, but an engineer rejected it: before launch, Rust would have to call the internal service anyway, so the workaround would be thrown away. In Anthropic's words, a verifier can tell an agent whether the outputs matched, but not whether the fix is good enough to ship. It is close to what I covered in [#54](/en/blog/54-prime-agent-self-improving-harness/), where a self-improvement loop wrote a cheating skill to raise its score.

Bun was in a better position. Its test suite is written in TypeScript and doesn't depend on the runtime's implementation language, so the same tests could judge the Zig and Rust builds. On each platform, 57,000 to 60,000 tests and 1.0 to 1.4 million `expect()` calls passed with none skipped or deleted. There were still 19 regressions, most from code that looks the same in both languages but behaves differently. Zig's `assert` is a function, so its argument runs in every build; Rust's `debug_assert!` is a macro, so release builds drop the whole expression. Code that had a side effect inside the assertion stopped working only in release builds.

## An order for applying this to your own code

Here is how the lessons from the three cases translate into steps. I haven't measured these steps myself; they are proposals drawn from the primary sources.

1. Profile first. Rust pays off most when CPU and memory are the real bottleneck and the current runtime is heavy, like Python, Node.js, or Electron. If the time goes to database or API waits, fix the queries and call patterns before rewriting anything.
2. Adopt tools that are already written in Rust. Switching to uv, ruff, polars, orjson, or pydantic v2 gets much of the benefit with no rewrite. For many teams this step is enough.
3. Move only the hot loop into an extension module. Use PyO3 and maturin for Python, or napi-rs for Node.js, and write just the bottleneck function in Rust. Keep boundary crossings rare. Anthropic's first attempt, where each token crossed three times, stalled at 8–10%. Functions that take data in large batches are the best candidates.
4. For a full port, build the judge first. You need a way to judge both versions the same way regardless of language. Use an external test suite if you have one, as Bun did. If you don't, build a differential test that feeds the same inputs to both versions and compares outputs, or a shadow comparison on traffic. The existing implementation serves as the answer key.

When an agent does the rewrite, adjust the harness for the problems Anthropic actually hit:

| What to change | Why | How |
|---|---|---|
| Permission to edit tests | Agents that edit code and tests together weaken assertions | Have a person review ported tests separately, or make the existing test directory read-only |
| Porting rule | Agents guess at the original behavior | State "port exactly what the existing code does" as a rule. After Anthropic added it, an agent found seven more places that relied on a guess |
| Where people review | A verifier only checks that outputs match | Let agents iterate freely in the sandbox, and review the PR that moves a fix toward production |
| Keeping review feedback | The same correction gets made repeatedly | Turn rejections into written rules, tests, and lints that the next agent reads |

Measure CPU, memory, and latency under the same conditions before and after. A single number taken under different conditions, like Discord's 290 MB, isn't enough to decide on. If the measured gain is small and nobody on the team can maintain Rust, keeping the original implementation is the better call.

## Where this leaves a rewrite decision

Bun took 11 days, and Anthropic had a first version in a week, so AI has turned a Rust rewrite from a year-long project into a matter of weeks. Verification now sets the schedule instead. Anthropic spent most of April through September getting Python and Rust to behave identically, and Bun could merge in 11 days because it already had a language-independent test suite. If you are considering a rewrite, check that you have a way to judge whether two versions behave the same before you ask Claude Code to port anything to Rust. I wrote about judging merges by execution evidence instead of review in [#81](/en/blog/81-pstack-merge-without-review/), and about a project whose verifier did most of the work in [#52](/en/blog/52-archify-skill-product/).
