---
title: "SEDS Lab 研究成果 ValScope 荣获 OSDI 2026 最佳论文奖"
date: "2026-07-17"
summary: "从集合语义走向值语义，ValScope 为数据库逻辑错误检测提供新的方法，获得 Jay Lepreau Best Paper Award。"
cover: "osdi26-award.png"
coverAlt: "ValScope 的 OSDI 2026 最佳论文奖证书"
badge: "最佳论文奖"
---

SEDS Lab 迎来一项重要研究成果：团队成员林立、陈列行参与的 ValScope 获得 OSDI 2026 Jay Lepreau Best Paper Award（最佳论文奖）。论文由林立、陈列行与吴荣鑫共同完成，吴荣鑫教授为通讯作者，研究工作完成于厦门大学。

![颁发给 Li Lin、Liehang Chen 和 Rongxin Wu 的 Jay Lepreau Best Paper Award 证书](osdi26-award.png "OSDI 2026 Jay Lepreau Best Paper Award 获奖证书。图片来源：厦门大学科技处。")

[图片来源](https://std.xmu.edu.cn/info/2501/86602.htm)

## 让“正常执行”的数据库查询也经得起检验

获奖论文题为《ValScope: Value-Semantics-Aware Metamorphic Testing for Detecting Logical Bugs in DBMSs》。数据库是许多应用的数据基础，但查询成功执行并不意味着结果正确。逻辑错误往往不触发崩溃，也不返回错误信息，而是悄然影响聚合结果、排序顺序或数值计算，使问题更难暴露。

如何知道一条复杂 SQL 查询的正确答案，是数据库测试中的核心难题。蜕变测试通过构造相关查询，并检验结果之间应满足的关系，减少对预先计算正确答案的依赖。已有方法通常围绕查询等价性或结果集合的包含关系展开，但当结果集合结构不变、其中的数值已经算错时，仅检查集合关系仍可能遗漏问题。

## 核心方法：统一近似模型与语义传播

ValScope 将集合语义与值语义纳入统一的 SQL 查询近似模型。它不仅关注返回了哪些行，也关注聚合或算术表达式的值如何随查询变换而变化。例如，一次局部变异可能使结果在值层面呈现预期的单调关系；当执行结果违反该关系时，便暴露出潜在的逻辑错误。

![ValScope 流程：生成数据库和查询、变异查询、分析近似传播、检查结果](valscope-overview.png "ValScope 方法流程，摘自论文 Figure 2（第 7 页）。")

[图片来源](../../../../paper/osdi26.pdf)

在系统实现中，ValScope 先生成语法合法、语义多样的 SQL 查询，再依据近似变异算子构造相关查询。随后，系统沿 SQL 抽象语法树分析局部变换的影响，将它传播为整个查询层面的预期关系。最后，在同一数据库系统上执行原查询和变异查询，对比执行结果与预测关系，定位值得进一步分析的异常。这个流程把查询生成、语义分析和执行验证连接起来。

## 面向真实数据库的验证

| 指标 | 数量 |
| --- | --- |
| 主流数据库系统 | 6 |
| 此前未知的逻辑错误 | 67 |
| 已获开发者确认 | 57 |

研究在 MySQL、MariaDB、OceanBase、Percona、PolarDB 和 TiDB 六个数据库系统中开展实验，发现 67 个此前未知的逻辑错误，其中 57 个已获开发者确认。相关结果说明，将值语义纳入测试关系能够补充已有检测方法，帮助发现更隐蔽的数据库正确性问题。这里的数字为获奖报道时的研究统计；持续维护的漏洞记录可在本站漏洞列表中查看。

## 继续推进可靠系统研究

OSDI 是计算机系统领域的重要国际会议，Jay Lepreau Best Paper Award 表彰当届具有突出创新性和学术价值的论文。对 SEDS Lab 而言，这项荣誉也是继续深入真实系统问题的动力。我们将围绕数据库与软件系统的可靠性，推进可复现的测试方法、系统工具及开源研究，让研究成果在实际系统中持续发挥作用。

## 相关链接

- [阅读论文](../../../../paper/osdi26.pdf)
- [ValScope 开源代码](https://github.com/linli1724647576/ValScope)
- [漏洞列表](#bugs)
- [厦门大学原报道](https://std.xmu.edu.cn/info/2501/86602.htm)
