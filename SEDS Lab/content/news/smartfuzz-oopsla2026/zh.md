---
title: "SEDS Lab 的一项研究成果 SmartFuzz 获 OOPSLA 2026 录用"
date: "2026-08-06"
# 论文第 29 页明确记载 accepted 2026-08-06；优先于会议修订通知日 2026-08-07。https://doi.org/10.1145/3839476
summary: "SmartFuzz 融合数据库文档、历史崩溃特征与大语言模型，自动生成高质量 SQL 种子，在四个数据库系统中发现 61 个此前未知的缺陷。"
cover: "overview.png"
coverAlt: "SmartFuzz 的特征提取、大模型种子合成与兼容性感知变异流程"
badge: "OOPSLA 2026 录用"
---

ACM OOPSLA（International Conference on Object-Oriented Programming Systems, Languages, and Applications）是编程语言与软件系统领域的重要国际学术会议，关注程序设计语言、软件开发方法及系统实现等方向。OOPSLA 研究论文发表于 Proceedings of the ACM on Programming Languages（PACMPL），并在 SPLASH 期间进行交流。

SEDS Lab 成员参与完成的研究成果 **“SmartFuzz: Leveraging Large Language Models and Feature Composition to Generate High-Quality Seeds for Database Fuzzing”** 获 OOPSLA 2026 录用。该工作面向数据库模糊测试中初始种子质量不足的问题，提出自动化框架 **SmartFuzz**，结合数据库专用知识与大语言模型的生成能力，为现有测试工具提供兼具有效性、多样性与缺陷触发能力的 SQL 种子。

论文由林立、洪金泰、庄炎林与吴荣鑫合作完成，吴荣鑫为通讯作者。论文署名单位为厦门大学；林立在厦门大学期间启动该研究，现于浙江大学攻读博士学位。

## 研究成果概要

基于变异的模糊测试通过不断修改初始 SQL 种子，探索数据库执行路径并发现缺陷。种子的质量直接影响测试能够到达哪些功能和状态。现有工具常从单元测试或回归测试中收集种子，这些输入虽然通常能够正确执行，却可能缺少罕见 SQL 特征和复杂组合，限制后续变异的探索范围。直接让大语言模型生成 SQL 也容易得到模式相似的常见查询，难以充分覆盖容易出错的执行行为。

SmartFuzz 利用两类互补的知识来源解决这一问题。官方数据库文档描述了目标系统支持的语法、功能与使用方式，可以指导模型生成更丰富的有效输入；历史崩溃样例则蕴含曾经触发错误的关键特征，可以帮助测试聚焦容易出现缺陷的行为。框架将这些信息整理为结构化特征，再通过特征组合和提示构造，引导大语言模型合成面向目标数据库的 SQL 种子。

![SmartFuzz 总体流程：文档与崩溃特征提取、大模型驱动种子合成、兼容性感知变异集成](overview.png "SmartFuzz 总体流程，摘自论文 Figure 3。")

为使生成的种子能够接入已有模糊测试工具，SmartFuzz 进一步设计了兼容性感知的变异集成机制：对现有变异器无法处理的数据库方言片段进行临时标记，在兼容部分完成变异后恢复相关片段。这样既能利用已有工具的变异能力，又能保留目标数据库的专有语义，无需修改其变异引擎。

研究在 MonetDB、Virtuoso、DuckDB 和 ClickHouse 四个数据库系统中开展实验。论文报告，SmartFuzz 共发现 **61 个此前未知的缺陷，其中 60 个已获得开发者确认并修复**。实验还表明，融合文档知识与历史崩溃特征的种子生成能够改善代码覆盖和缺陷发现效果，为大语言模型辅助数据库测试提供可落地的技术路径。

## 论文与相关资源

- **论文题目：** SmartFuzz: Leveraging Large Language Models and Feature Composition to Generate High-Quality Seeds for Database Fuzzing
- **发表会议：** OOPSLA 2026 — International Conference on Object-Oriented Programming Systems, Languages, and Applications
- **论文刊载：** Proceedings of the ACM on Programming Languages, Vol. 10, OOPSLA2, Article 344, October 2026
- [阅读论文](../../../../paper/oopsla26.pdf)
- [ACM 论文页面](https://doi.org/10.1145/3839476)
- [SmartFuzz 开源项目](https://github.com/SmartFuzz/SmartFuzz)
- [OOPSLA 2026 官方页面](https://2026.splashcon.org/track/splash-2026/oopsla-2026)
- [团队漏洞列表](#bugs)
