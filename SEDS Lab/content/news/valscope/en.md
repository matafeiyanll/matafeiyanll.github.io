---
title: "SEDS Lab research ValScope wins the OSDI 2026 Best Paper Award"
date: "2026-07-17"
summary: "ValScope extends database testing from set semantics to value semantics, receiving the Jay Lepreau Best Paper Award."
cover: "osdi26-award.png"
coverAlt: "ValScope OSDI 2026 Best Paper Award certificate"
badge: "BEST PAPER"
---

SEDS Lab celebrates an important research achievement: ValScope, co-authored by team members Li Lin and Liehang Chen, received the OSDI 2026 Jay Lepreau Best Paper Award. The paper was authored with Rongxin Wu, the corresponding author, and the work was conducted at Xiamen University.

![Jay Lepreau Best Paper Award certificate presented to Li Lin, Liehang Chen and Rongxin Wu](osdi26-award.png "OSDI 2026 Jay Lepreau Best Paper Award certificate. Image: Xiamen University.")

[Image source](https://std.xmu.edu.cn/info/2501/86602.htm)

## When successful execution still produces a wrong answer

The paper is titled “ValScope: Value-Semantics-Aware Metamorphic Testing for Detecting Logical Bugs in DBMSs”. Databases underpin many applications, yet successful query execution does not guarantee a correct answer. Logical bugs can silently corrupt aggregation, ordering or numerical computations without triggering a crash or an error message.

Knowing the correct answer to a complex SQL query is a central testing challenge. Metamorphic testing reduces dependence on a precomputed answer by constructing related queries and checking expected relationships between their results. Existing techniques often focus on equivalence or set inclusion. These checks can miss incorrect computations when the structure of the result set remains unchanged.

## A unified approximation model with semantic propagation

ValScope combines set and value semantics in a unified SQL query approximation model. It considers both which rows are returned and how aggregated or computed values should change after a query mutation. A local transformation may imply an expected monotonic relationship at the value level; a violation of that relationship signals a potential logical bug.

![ValScope pipeline: populate tables, generate and mutate queries, analyze approximation propagation, and check results](valscope-overview.png "ValScope workflow, reproduced from Figure 2 on page 7 of the paper.")

[Image source](../../../../paper/osdi26.pdf)

The implementation generates syntactically valid, semantically diverse SQL queries and applies approximation mutators to produce related queries. It then analyzes how local transformations propagate through the SQL abstract syntax tree to establish a query-level relationship. Both queries run on the target database, and their outputs are checked against that prediction. The workflow connects query generation, semantic analysis and execution-based verification.

## Evaluation on real database systems

| Metric | Count |
| --- | --- |
| Database systems | 6 |
| Previously unknown logical bugs | 67 |
| Developer-confirmed bugs | 57 |

The evaluation covered MySQL, MariaDB, OceanBase, Percona, PolarDB and TiDB. It uncovered 67 previously unknown logical bugs, 57 of which were confirmed by developers. The results demonstrate how value-semantic relationships complement existing testing techniques. These numbers reflect the study at the time of the award report; the site’s bug tracker contains the maintained records.

## Continuing research on reliable systems

OSDI is a major international systems conference, and the Jay Lepreau Best Paper Award recognizes outstanding innovation and research value. For SEDS Lab, this recognition motivates further work on reliability in databases and software systems through reproducible testing methods, practical tools and open research.

## Related links

- [Read the paper](../../../../paper/osdi26.pdf)
- [ValScope source code](https://github.com/linli1724647576/ValScope)
- [Bug tracker](#bugs)
- [Xiamen University coverage](https://std.xmu.edu.cn/info/2501/86602.htm)
