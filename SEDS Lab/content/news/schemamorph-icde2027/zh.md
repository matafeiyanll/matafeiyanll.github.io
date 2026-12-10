---
title: "SEDS Lab 的一项研究成果 SchemaMorph 获 ICDE 2027 录用"
date: "2026-09-10"
# 日期采用 ICDE 2027 第一轮官方通知日（官网标注通知日期为近似安排）：https://icde2027.github.io/important-dates.html
summary: "SchemaMorph 提出状态诱导的近似蜕变测试，在五个数据库系统中发现 21 个此前未知的状态相关逻辑错误，均已获开发者确认。"
cover: "overview.png"
coverAlt: "SchemaMorph 的初始状态生成、状态变异、观测与验证流程"
badge: "ICDE 2027 录用"
---

IEEE ICDE（IEEE International Conference on Data Engineering，国际数据工程会议）是数据管理与数据工程领域的重要国际学术会议，关注数据密集型系统的设计、实现、管理与评估，为数据库系统及相关应用研究提供学术交流平台。第 43 届 ICDE 将于 2027 年 5 月在丹麦哥本哈根举行。

SEDS Lab 参与完成的研究成果 **“State-Induced Approximate Metamorphic Testing for Detecting Logical Bugs in DBMSs”** 获 ICDE 2027 录用。该工作提出状态诱导的近似蜕变测试方法，并实现数据库逻辑错误检测框架 **SchemaMorph**，通过构造具有可验证语义关系的数据库状态，发现仅靠查询变换难以暴露的正确性问题。

论文由浙江大学的林立、费姚瑞、鲍凌峰、张东祥与厦门大学的吴荣鑫合作完成，鲍凌峰为通讯作者。

## 研究成果概要

数据库的正确性不仅取决于单条 SQL 语句的执行，还取决于表结构、数据实例、约束和元数据等状态信息是否被正确维护与使用。当数据分布、索引、类型转换与查询优化发生复杂交互时，数据库可能在没有崩溃或报错的情况下返回错误结果。此类状态相关逻辑错误具有隐蔽性，也给自动化测试带来了挑战：测试工具既需要构造能够触发问题的状态，又需要判断执行结果是否正确。

已有方法通常在固定数据库状态下变换查询，或要求变换前后的数据库状态保持语义等价。SchemaMorph 从状态变化本身出发，以具有方向性的近似关系放宽等价约束。例如，在保留原有记录的基础上追加数据，对于满足特定语义条件的查询，原有结果应当继续被保留。如果数据库在状态变化后违反这种预期关系，就可能暴露隐藏的逻辑错误。

![SchemaMorph 框架流程：初始状态生成、状态变异、DQL/DML 观测与关系验证](overview.png "SchemaMorph 总体流程，摘自论文 Figure 3。")

框架包含两种互补的状态变异策略：一是基于元组的变异，通过追加记录改变数据规模与分布；二是基于可接纳性的变异，通过放宽表结构约束，并在相关表上重放相同工作负载，构造能够接纳更多记录的状态。在此基础上，SchemaMorph 对原始状态和变异状态执行相同的、满足关系保持条件的 DQL/DML 观测，比较查询结果或状态变化是否符合预期的近似关系。系统还结合数据分布塑造、统计信息刷新和执行计划反馈，增加触发深层状态推理错误的机会。

研究在 MySQL、MariaDB、Percona、PolarDB 和 OceanBase 五个数据库系统上开展评估，共发现 **21 个此前未知的状态相关逻辑错误，均已获得开发者确认**。这些结果表明，从数据库状态及其语义演化出发构造测试关系，能够补充现有查询变换方法，为提高数据库系统可靠性提供新的检测路径。

## 论文与相关资源

- **论文题目：** State-Induced Approximate Metamorphic Testing for Detecting Logical Bugs in DBMSs
- **发表会议：** ICDE 2027 — In Proceedings of the 43rd IEEE International Conference on Data Engineering, May, 2027
- [阅读论文](../../../../paper/icde27.pdf)
- [SchemaMorph 开源项目](https://github.com/SchemaMorph/SchemaMorph)
- [ICDE 官方录用论文列表](https://icde2027.github.io/accepted-papers.html)
- [ICDE 官方日程](https://icde2027.github.io/important-dates.html)
- [团队漏洞列表](#bugs)
