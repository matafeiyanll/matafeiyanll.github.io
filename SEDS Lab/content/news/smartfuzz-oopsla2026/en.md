---
title: "SmartFuzz, a research contribution from SEDS Lab, accepted at OOPSLA 2026"
date: "2026-08-06"
# Page 29 records accepted 2026-08-06; this paper-specific date takes precedence over the scheduled revision notification on 2026-08-07. https://doi.org/10.1145/3839476
summary: "SmartFuzz combines database documentation, historical crash features and large language models to generate high-quality SQL seeds, discovering 61 previously unknown bugs across four database systems."
cover: "overview.png"
coverAlt: "SmartFuzz workflow: feature extraction, LLM-driven seed synthesis and compatibility-aware mutation"
badge: "OOPSLA 2026 ACCEPT"
---

ACM OOPSLA, the International Conference on Object-Oriented Programming Systems, Languages, and Applications, is a major international venue for research on programming languages and software systems. Its scope includes language design, software development methods and system implementation. OOPSLA research papers are published in the Proceedings of the ACM on Programming Languages (PACMPL) and presented at SPLASH.

The paper **“SmartFuzz: Leveraging Large Language Models and Feature Composition to Generate High-Quality Seeds for Database Fuzzing,”** co-authored by SEDS Lab members, has been accepted at OOPSLA 2026. It introduces **SmartFuzz**, an automated framework that combines database-specific knowledge with large language models to supply existing fuzzers with valid, diverse SQL seeds that exercise bug-prone behavior.

The authors are Li Lin, Jintai Hong, Yanlin Zhuang and Rongxin Wu, with Rongxin Wu as the corresponding author. The paper lists Xiamen University as the authors' affiliation. Li Lin began the work at Xiamen University and is now a Ph.D. student at Zhejiang University.

## Research overview

Mutation-based fuzzing repeatedly modifies initial SQL seeds to explore database execution paths and uncover bugs. The quality of those seeds determines which features and states the testing process can reach. Existing tools often collect seeds from unit tests or regression suites. Although these inputs are usually executable, they may underrepresent rare SQL features and complex combinations. Directly prompting a large language model can also produce repetitive, common query patterns that leave bug-prone behavior unexplored.

SmartFuzz draws on two complementary sources of knowledge. Official database documentation describes supported syntax, features and usage patterns, helping guide the generation of diverse, valid inputs. Historical crash-triggering inputs capture characteristics associated with faulty behavior. The framework organizes this information into structured features and composes them into prompts, guiding a large language model to synthesize seeds for a specific target database.

![SmartFuzz pipeline with documentation and crash feature extraction, LLM-driven seed synthesis and compatibility-aware mutation integration](overview.png "The overall workflow of SmartFuzz, reproduced from Figure 3 of the paper.")

To integrate the generated seeds with existing fuzzers, SmartFuzz also introduces a compatibility-aware mutation mechanism. Database-specific fragments that a fuzzer cannot handle are temporarily marked, allowing mutation to operate on compatible portions of a query. The fragments are then restored. This preserves target-specific semantics while using existing mutation capabilities without modifying the fuzzer's mutation engine.

The evaluation covers MonetDB, Virtuoso, DuckDB and ClickHouse. The paper reports **61 previously unknown bugs, of which 60 have been confirmed and fixed by developers**. The experiments also show improvements in code coverage and bug discovery. These results demonstrate a practical way to combine documentation knowledge, historical failure characteristics and language-model generation for database testing.

## Paper and resources

- **Title:** SmartFuzz: Leveraging Large Language Models and Feature Composition to Generate High-Quality Seeds for Database Fuzzing
- **Conference:** OOPSLA 2026 — International Conference on Object-Oriented Programming Systems, Languages, and Applications
- **Publication:** Proceedings of the ACM on Programming Languages, Vol. 10, OOPSLA2, Article 344, October 2026
- [Read the paper](../../../../paper/oopsla26.pdf)
- [ACM publication](https://doi.org/10.1145/3839476)
- [SmartFuzz source code](https://github.com/SmartFuzz/SmartFuzz)
- [OOPSLA 2026 official page](https://2026.splashcon.org/track/splash-2026/oopsla-2026)
- [Lab bug tracker](#bugs)
