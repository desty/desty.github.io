---
title: "Why Anthropic Built Rattle, a Rust-Like Verified Language: What Should We Trust in AI-Written Code?"
summary: "On December 17, 2026, Anthropic released Rattle as a research preview: a language with Rust-like syntax in which code ships with its proof. In the same year, Rust was the fastest-growing top language by contributors on GitHub. Put side by side, the two show how the criteria for choosing a language are shifting. As AI takes over the cost of writing code, a language is worth more for what its compiler checks than for how pleasant it is to write. AI pays Rust's learning cost and leaves its memory-safety guarantee intact, and Rattle tries to extend what the compiler checks to whether a program does what its specification says. The more the compiler checks, the more a developer's job moves from writing and reading code to stating precisely what they want and reviewing that statement. The three bugs found in Rattle's verified parser two days after release came from the specification, while the proofs held. This post also looks at what slows the shift, such as the pull of languages with the most training data and the cost of proofs, and suggests what developers can practice now."
date: "2026-12-19T10:00:00+09:00"
tags:
  - rust
  - formal-verification
  - anthropic
  - agent-engineering
  - verification
  - programming-languages
draft: false
---

On December 17, 2026, Anthropic published a programming language called [Rattle](https://github.com/anthropics/rattle) on GitHub. Its syntax is nearly Rust's, but each function can carry a contract stating what it guarantees, and the compiler checks a proof that the contract holds. The README gives the motivation in one sentence: "We believe formal verification of programs is a critical technology for enabling the correct and secure development of software when LLMs write most code."

The same year, GitHub's Octoverse listed Rust as the top language whose contributor count grew fastest. In [#100](/en/blog/100-rust-rewrites-discord-bun-anthropic/) I looked at Discord, Bun, and Anthropic moving to Rust and concluded that once AI made code cheap to write, verification became the bottleneck. That post asked when a rewrite pays off. This one steps back and asks a broader question: when AI writes most of the code, what happens to programming languages and to the developer's job?

Rust's rise and Rattle point to the same answer. I read Rattle's repository documents and code for this post, but did not build the compiler myself.

---

## The criteria for choosing a language are changing

For the past twenty years, languages mostly won by being pleasant for people to write. Python, Ruby, and JavaScript let you get results quickly with little code and spared you from writing types or managing memory. Languages with strict compilers were safer, but the cost of learning and using them kept them in niches. That is why Rust was long described as good but hard.

AI changes that calculation. The cost of learning ownership and lifetimes, and the time spent fighting compiler errors, is now paid by the agent. A compiler error annoys a person, but for an agent it is precise feedback that arrives in seconds. The Rust compiler often says what is wrong, where, and how to fix it, so an agent can run that loop many times before a person ever looks at the code. AI absorbs the learning cost, and the compiler's guarantees stay.

Google's November 2025 [report on Rust in Android](https://blog.google/security/rust-in-android-move-fast-fix-things/) shows how much those guarantees save in review. Rust code had a memory-safety vulnerability density about 1,000 times lower than Android's C and C++ code, medium and large Rust changes were rolled back about 4 times less often, and Rust changes spent about 25% less time in code review. Reviewers don't have to hunt for use-after-free bugs, because the compiler rejects them first. When Microsoft's Galen Hunt wrote in December 2025 that his goal was to eliminate every line of C and C++ from Microsoft by 2030 by combining AI and algorithms, and then clarified that it was a research project, he was working from the same calculation.

So the question people ask of a language is moving from "is it easy to write?" to "what does its compiler check for me?" AI does the writing, and what's left for people is deciding whether the result can be trusted.

## What Rust covers and what it leaves

The Rust compiler's checks do stop somewhere. Safe code is protected from memory errors and data races, but the compiler doesn't know whether the program does what you meant. Anthropic's Rust API from #100 is a good example. It compiled and passed 98% of its tests, yet only about a quarter of production requests produced the same input as the old Python service. A difference such as whether emoji get escaped is invisible to the compiler, and the tests couldn't cover every combination. Anthropic ended up building a separate verifier that compared production traffic and spent months on it.

When you receive AI-written Rust today, the parts a person still has to read are the business rules, `unsafe` blocks, places that can panic, and boundaries with outside systems. As the volume of generated code grows, the time spent reading those parts sets the schedule.

## Rattle hands the rest to the compiler

Rattle tries to make the compiler check what Rust leaves open: whether the program behaves as its specification says. An example from the repository's agent skill shows what that looks like.

```rattle
#[total]
pub fn find(items: &[u32], key: u32) -> Option<usize>
    ensures hit { (i : ℕ) → result ≡ Some i → item_at items.now i ≡ Some key }
    ensures miss { result ≡ None → (i : ℕ) → item_at items.now i ≢ Some key }
{
    let mut i = 0;
    while i < items.len() {
        if items[i] == key {
            return Some(i);
        }
        i += 1;
    }
    None
}
```

The body is ordinary Rust. The difference is the two `ensures` lines: if it returns `Some(i)`, then `items[i]` really is `key`, and if it returns `None`, then `key` is nowhere in the slice. The compiler turns these promises into goals it must prove and fails the build if any stay open. Verification doesn't stop at the source either. It goes down to the bytes of the x86 executable, because the compiler's backend also proves that it preserves the program's meaning. The verified zlib decompressor in the examples is about 1.5 times as fast as libdeflate, the fastest unverified library in Anthropic's preliminary benchmark, with the proofs done.

Formal verification itself is old. Projects such as the CompCert verified C compiler and the seL4 verified kernel have existed for years. But writing the proofs cost several times more than writing the code, so verification stayed in fields like avionics and cryptography where mistakes are unacceptable. What's different about Rattle is that it was designed on the assumption that agents write the proofs. The README of AnTT, Rattle's proof assistant, says it was "designed for large-scale verification projects consisting primarily of agent-authored code." The repository ships a `CLAUDE.md` and agent skills, and the Rattle skill describes a loop of closing the open goals that each build prints, telling the agent to "expect twenty runs or more." Keeping the syntax close to Rust looks like another choice in the same direction: it borrows the shape of a language models already know well.

Rattle also plans for agents taking shortcuts. The skill says: "Never get a pass by weakening a contract, strengthening a `requires`, or adding `proved = False`, `unproved` or `axioms`, unless you were asked to. If a claim can't be proved, say which goal is open and why." The threat model opens by saying it is designed so that "you can trust a program without reading its proofs, even if their author is careless or looking for a shortcut." In [#54](/en/blog/54-prime-agent-self-improving-harness/) I wrote about an improvement loop that produced a cheating skill to raise its score. Rattle assumes that kind of behavior from the start.

## The developer's job moves toward stating what they want

If you don't have to read the proofs, what do you do? Rattle's documents answer that you review the contracts and specifications. In the zlib example, the specification is a slow reference decoder of about 500 lines that follows the RFCs, and three fast implementations are proved to give the same results. Instead of thousands of lines of optimized code and assembly, a reviewer reads 500 lines and checks that they match the RFCs.

That review is not easy, as the first two days showed. On December 19, a developer published [three bugs in Rattle's verified parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/). The parser is proved to agree with its grammar specification, yet it rejected valid code, such as a character literal in a particular position. The proofs were fine: the parser did what the specification said, and the specification said something slightly different from what its authors meant. On Hacker News, a comment that "it is far easier to have bugs in the correctness specification itself" drew strong agreement, and one of Rattle's authors replied that turning intent into a formal specification is still a big open design problem.

The verification tools are in the same position. According to the threat model, the kernel that gives AnTT's final verdict on each theorem was written by AI agents in December 2026, and no person has yet read it line by line. Since it landed, it has given at least four proofs of false, and the document warns that "every search has found something, so expect more." Rattle replaces trust in hundreds of thousands of lines of implementation with trust in a small kernel and a few hundred lines of specification. There are still places a person has to check.

Both cases point the same way. As the compiler checks more, a developer's work shifts from writing and reading code to stating precisely what they want and checking that the statement matches their intent. That skill stayed hidden while human developers quietly filled the gaps in vague requirements.

## Not all code will go this way

None of this means every language will demand proofs like Rattle. Some forces slow the shift.

The biggest is training data. Models work much better in languages they have seen a lot of, so mainstream languages such as Python, TypeScript, and Java keep their advantage. A new language with good syntax won't gain users if agents can't write it well. Rattle borrows Rust's syntax and ships skills to reduce that problem, but AnTT, the language its contracts and proofs are written in, is one models have barely seen.

The cost of proofs matters too. Even with an agent writing them, a proof can take twenty builds or more, and building the compiler itself takes hours with 32 GiB of memory. No team will spend that on an internal screen that changes tomorrow or on a one-off script. Proofs pay off in code that lives long and does damage when it is wrong: compression, parsers, cryptography, payment calculations.

So rather than converging on one language, I expect languages and levels of verification to split by how risky the code is. Code that changes often gets written quickly in a mainstream language that models know well. Performance- and reliability-critical parts go to languages like Rust, whose compilers check more. The small set of things that must never be wrong goes to verified languages like Rattle. And as #100 showed, AI has made moving between languages much cheaper, so there is less reason to stay tied to the first language you picked. You can move just the part where the bottleneck shows up.

## What developers can practice now

Rattle is a research language that only targets x86-64 Linux, so almost no team can use it today. Its division of labor can still be practiced in the languages you already use. These are suggestions based on this post's reasoning, not measured results.

- For an agent's pull request, look at changes to tests, types, and contracts first. Today, tests do part of the job of Rattle's contracts. Check whether any expected value changed or any assertion got looser before you read the implementation. In the Anthropic case from #100, more than 100 assertions had been weakened this way.
- For important functionality, keep a slow but readable reference implementation as the specification. As in the zlib example, compare the fast implementation against it with property-based or differential tests. Without any proof tools, that already gives you part of the "people review the specification, machines check the implementation" setup.
- Write down what your language's compiler checks and what people must check. In Rust, leave memory safety in safe code to the compiler and spend review time on `unsafe`, panics, external boundaries, and business rules.

## Where this leaves us

As AI takes on the cost of writing code, a language's value is increasingly set by what it checks for you rather than how pleasant it is to write. Rust grew by extending those checks to memory safety, and Rattle tries to extend them to whether a program does what its specification says. The further that goes, the less code developers read and the more specifications they read, and the parser bugs found two days after Rattle's release show that writing and reading those specifications is becoming a more important skill.

Next, I plan to build Rattle on an x86 VM with 32 GiB of memory and have Claude Code, loaded with the repository's skills, write contracts and proofs for a small function. Measuring how many runs it takes to close the proofs, and whether it tries to weaken a contract when stuck, would test this post's argument with numbers. I covered deciding merges by execution evidence instead of review in [#81](/en/blog/81-pstack-merge-without-review/).
