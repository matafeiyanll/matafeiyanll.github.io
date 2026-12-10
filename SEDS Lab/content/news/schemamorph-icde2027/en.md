---
title: "SchemaMorph, a research contribution from SEDS Lab, accepted at ICDE 2027"
date: "2026-09-10"
# Uses the official first-round notification date (listed as approximate): https://icde2027.github.io/important-dates.html
summary: "SchemaMorph introduces state-induced approximate metamorphic testing and discovers 21 previously unknown state-related logical bugs across five database systems, all confirmed by developers."
cover: "overview.png"
coverAlt: "SchemaMorph workflow: initial state generation, state mutation, observation and verification"
badge: "ICDE 2027 ACCEPT"
---

IEEE ICDE, the IEEE International Conference on Data Engineering, is a major international forum for data management and data engineering research. It brings together work on the design, implementation, management and evaluation of data-intensive systems. The 43rd edition will take place in Copenhagen, Denmark, in May 2027.

The paper **“State-Induced Approximate Metamorphic Testing for Detecting Logical Bugs in DBMSs,”** co-authored by SEDS Lab members, has been accepted at ICDE 2027. The work introduces state-induced approximate metamorphic testing and implements **SchemaMorph**, a framework that exposes database correctness issues by constructing related database states and checking the semantic relationships between their observable outcomes.

The authors are Li Lin, Yaorui Fei, Lingfeng Bao, Rongxin Wu and Dongxiang Zhang. The work is a collaboration between Zhejiang University and Xiamen University, with Lingfeng Bao as the corresponding author.

## Research overview

Database correctness depends on more than the execution of individual SQL statements. A database must also correctly maintain and interpret schemas, data instances, constraints and metadata. Interactions among data distributions, indexes, type conversions and query optimization can silently produce incorrect results without causing a crash or an explicit error. Detecting these state-related logical bugs requires both carefully constructed database states and a reliable way to determine whether their observable behavior is correct.

Existing testing techniques commonly transform queries over a fixed state or require transformed states to remain semantically equivalent. SchemaMorph instead uses structured state transformations to establish directional approximation relations. For example, adding records while preserving existing tuples should preserve the original results for observations that satisfy the required semantic conditions. An outcome that violates this expected relationship can reveal a logical bug.

![SchemaMorph pipeline with initial state generation, state mutation, DQL/DML observation and relation verification](overview.png "Overview of SchemaMorph, reproduced from Figure 3 of the paper.")

The framework combines two mutation strategies. Tuple-based mutation appends records to change the size and distribution of the data. Admissibility-based mutation relaxes schema constraints and replays a shared workload to construct a state that can admit additional tuples. SchemaMorph then applies the same relation-preserving DQL or DML observation to both states and checks whether the query results or state effects preserve the induced approximation relation. Data-distribution shaping, statistics refresh and query-plan feedback further help exercise state-dependent reasoning paths.

The evaluation covers MySQL, MariaDB, Percona, PolarDB and OceanBase. SchemaMorph discovers **21 previously unknown state-related logical bugs, all confirmed by developers**. The findings show that testing relationships derived from database states and their semantic evolution can complement query-transformation approaches and expose additional correctness problems in widely used systems.

## Paper and resources

- **Title:** State-Induced Approximate Metamorphic Testing for Detecting Logical Bugs in DBMSs
- **Venue:** ICDE 2027 — In Proceedings of the 43rd IEEE International Conference on Data Engineering, May, 2027
- [Read the paper](../../../../paper/icde27.pdf)
- [SchemaMorph source code](https://github.com/SchemaMorph/SchemaMorph)
- [ICDE accepted papers](https://icde2027.github.io/accepted-papers.html)
- [ICDE important dates](https://icde2027.github.io/important-dates.html)
- [Lab bug tracker](#bugs)
