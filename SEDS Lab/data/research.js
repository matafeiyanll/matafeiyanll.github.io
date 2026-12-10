// Research descriptions are separate from rendering. Link papers with their topics field.
// Topic IDs: database-security, text-to-sql, llm-security, third-party-library.
window.SEDS_DATA = window.SEDS_DATA || {};
window.SEDS_DATA.research = [
  {
    id: 'database-security',
    name: 'Database Security',
    subtitle: {zh:'数据库安全与可靠性',en:'Database security and reliability'},
    summary: {zh:'从逻辑正确性到运行稳定性，发现真实数据库中的隐蔽缺陷。',en:'Finding hidden defects in real database systems, from logical correctness to runtime robustness.'},
    keywords: {zh:['蜕变测试','模糊测试','逻辑错误'],en:['Metamorphic testing','Fuzzing','Logical bugs']},
    intro: [{zh:'数据库是数据存储、处理与分析的基础，其正确性与稳定性直接影响上层应用的可信运行。我们围绕数据库管理系统的安全与可靠性展开研究，重点关注查询返回错误结果、数据状态异常、系统崩溃以及性能退化等问题。面对 SQL 语法与语义约束复杂、执行结果难以预先确定、不同数据库方言差异显著等挑战，我们结合模糊测试、蜕变测试、程序分析与大语言模型，研究高质量测试输入生成、测试预言构造和跨方言适配方法，推动缺陷发现、复现与定位的自动化。团队已围绕这些问题开展 ValScope、SchemaMorph、SmartFuzz、FMU 和 DLBench 等研究，并以此为基础，致力于建设关系型数据库自动化测试平台与跨方言数据库智能测试平台。',en:'Databases underpin data storage, processing and analysis, making their correctness and stability essential to trustworthy applications. Our research on database security and reliability focuses on incorrect query results, inconsistent data states, crashes and performance degradation. Complex SQL syntax and semantic constraints, the difficulty of determining expected results, and differences between database dialects pose significant testing challenges. We combine fuzzing, metamorphic testing, program analysis and large language models to study high-quality test generation, test oracle construction and cross-dialect adaptation, advancing automated bug discovery, reproduction and localization. Building on work including ValScope, SchemaMorph, SmartFuzz, FMU and DLBench, we aim to develop a relational database automated testing platform and an intelligent cross-dialect database testing platform.'}],
    platforms: [
      {
        title:{zh:'LiLin：关系型数据库自动化测试平台',en:'LiLin: Relational Database Automated Testing Platform'},
        description:{zh:'我们致力于打造易扩展、可复用的关系型数据库自动化测试平台 LiLin，将测试目标、SQL 特征、约束关系与测试预言统一抽象为声明式测试描述，让研究者能够专注于测试思路本身。平台计划贯通用例生成、方言适配、变异调度、执行验证与反馈优化，并整合失败用例精简、缺陷去重、定位和报告生成，降低新测试方法的实现与验证成本。在此基础上，我们进一步探索从 SQL 文档中自动发现可用于结果或性能检查的行为规律，以及借助智能体完成方言适配，使新的测试预言与数据库系统能够持续接入同一套测试流程。',en:'We aim to build LiLin as an extensible, reusable platform for automated testing of relational databases. By expressing testing objectives, SQL features, constraints and test oracles through a declarative testing language, the platform is intended to let researchers focus on their testing ideas. Its planned workflow connects test generation, dialect adaptation, mutation scheduling, execution, validation and feedback, with test-case reduction, bug deduplication, localization and reporting to reduce the effort of implementing and evaluating new methods. We also explore automatically discovering behavioral rules in SQL documentation for result and performance checking, alongside agent-assisted dialect adaptation, so that new test oracles and database systems can be incorporated into a shared workflow.'},
        illustration:{
          image:'assets/research/lilin-overview.png',
          imageAlt:{zh:'LiLin 架构：声明式测试定义、测试引擎、缺陷后处理，以及测试预言发现与方言适配智能体',en:'LiLin architecture: declarative test definitions, testing engine, bug post-processing, and agents for oracle discovery and dialect adaptation'},
          caption:{zh:'LiLin 关系型数据库自动化测试平台架构设计',en:'Proposed architecture of the LiLin relational database automated testing platform'},
        },
      },
      {
        title:{zh:'DialectRanger：跨方言数据库智能测试平台',en:'DialectRanger: Intelligent Cross-Dialect Database Testing Platform'},
        description:{zh:'我们致力于打造跨方言数据库智能测试平台 DialectRanger，解决不同数据库在语法、语义和功能支持上的差异给测试用例复用与工具迁移带来的困难。平台计划从数据库测试集、SQL 文档和历史缺陷中提取并关联方言特征与缺陷知识，形成持续更新的知识库，为特征映射、用例生成和验证提供依据。在此基础上，结合 SmartFuzz 的高质量种子合成与 FMU 的生成式测试工具适配能力，探索跨数据库的测试资产复用，并融合崩溃检测、差分测试、蜕变测试与回归验证，逐步形成从知识积累、智能生成到缺陷发现与回归验证的完整流程。DLBench 的跨数据库 SQL 翻译评测研究也为方言转换能力的评估提供基础。',en:'We aim to build DialectRanger to address the syntax, semantic and feature differences that make test reuse and tool migration difficult across databases. The platform is designed to extract and connect dialect features and bug knowledge from database test suites, SQL documentation and historical failures, maintaining knowledge bases that guide feature mapping, test generation and validation. Building on SmartFuzz for high-quality seed synthesis and FMU for adapting generation-based fuzzers, we explore reuse of testing assets across databases. The planned platform combines crash detection, differential testing, metamorphic testing and regression validation into a workflow spanning knowledge accumulation, intelligent generation, bug discovery and regression checking. DLBench, our benchmark for cross-database SQL translation, also provides a foundation for evaluating dialect translation capabilities.'},
        illustration:{
          image:'assets/research/dialectranger-overview.png',
          imageAlt:{zh:'DialectRanger 架构：目标输入、方言特征建模、特征与缺陷知识库、SmartFuzz 与 FMU、多策略验证及缺陷报告',en:'DialectRanger architecture: inputs, dialect feature modeling, feature and bug knowledge bases, SmartFuzz and FMU, multi-strategy validation and bug reports'},
          caption:{zh:'DialectRanger 跨方言数据库智能测试平台架构设计',en:'Proposed architecture of the DialectRanger intelligent cross-dialect database testing platform'},
        },
      },
    ],
  },
  {
    id: 'text-to-sql',
    name: 'Text-to-SQL',
    subtitle: {zh:'自然语言驱动的数据工程',en:'Natural-language-driven data engineering'},
    summary: {zh:'让自然语言需求转化为正确、高效、可验证的数据查询与工作流。',en:'Turning natural-language requests into correct, efficient and verifiable queries and data workflows.'},
    keywords: {zh:['语义验证','查询效率','多智能体'],en:['Semantic validation','Query efficiency','Multi-agent systems']},
    intro: [{
      zh:'我们围绕 Text-to-SQL 研究如何将自然语言需求转化为正确、高效的数据查询，并进一步支持真实业务场景中的数据处理与治理。我们的目标是打造自然语言驱动的智能数据治理平台 DataLoom（数织），结合数据库结构、业务文档和项目代码，通过多智能体协作完成数据探索、SQL 生成、数据转换与结果验证，让用户能够以自然语言发起任务，并获得可执行、可验证、可追溯的数据产物。我们重点关注业务语义理解、生成结果与用户意图的一致性、查询执行效率，以及复杂数据任务中的规划与协作。目前，团队已开展 SQL 生成幻觉检测、面向效率的 Text-to-SQL 评测和跨数据库 SQL 翻译等研究，提出 MRSQLGen、EESQLBench 和 DLBench 等方法与基准，相关成果发表于 FSE、ISSTA 和 ASE，为 DataLoom 的进一步研发提供基础。',
      en:'Our Text-to-SQL research studies how to turn natural-language requests into correct, efficient database queries and extend this capability to data processing and governance in real business settings. We aim to build DataLoom, a natural-language-driven intelligent data governance platform that combines database schemas, business documentation and project code. Through multi-agent collaboration, the platform is intended to support data exploration, SQL generation, transformation and validation, enabling users to request tasks in natural language and obtain executable, verifiable and traceable data artifacts. We focus on understanding business semantics, aligning generated results with user intent, improving query efficiency, and planning and coordinating complex data tasks. Our work to date includes hallucination detection for generated SQL, efficiency-oriented Text-to-SQL evaluation and cross-database SQL translation, with methods and benchmarks such as MRSQLGen, EESQLBench and DLBench published at FSE, ISSTA and ASE. These results provide a foundation for the further development of DataLoom.',
    }],
    illustration: {
      image:'assets/research/dataloom-overview.jpg',
      crop:'dataloom',
      imageAlt:{zh:'DataLoom 架构：输入需求、动态元控制器、专业 Agent 与技能池、共享工作区及工具环境',en:'DataLoom architecture: task inputs, meta-controller, specialized and skill agents, shared workspace and tool infrastructure'},
      caption:{zh:'DataLoom 平台架构设计',en:'Proposed architecture of DataLoom'},
    },
  },
  {
    id:'llm-security',
    name:'LLM Security',
    subtitle:{zh:'新型 AI Database 安全',en:'Security of emerging AI databases'},
    summary:{zh:'关注新型 AI Database 中的提示注入、越狱攻击与数据访问安全。',en:'Studying prompt injection, jailbreak attacks and secure data access in emerging AI databases.'},
    keywords:{zh:['提示注入','越狱攻击','数据访问安全'],en:['Prompt injection','Jailbreak attacks','Data access security']},
    intro:[{zh:'我们重点研究新型 AI Database 中的安全问题，关注大语言模型与数据库融合场景下的提示注入、越狱攻击及其带来的越权访问、敏感数据泄露和非预期操作风险，探索相应的安全评估与防护方法，为智能数据系统的可信运行提供支持。',en:'Our research focuses on security in emerging AI databases, particularly prompt injection and jailbreak attacks in systems that integrate large language models with databases. We study the resulting risks of unauthorized access, sensitive data disclosure and unintended operations, and explore security evaluation and defense methods to support trustworthy intelligent data systems.'}],
  },
  {
    id:'third-party-library',
    name:'Third-party Library Security',
    subtitle:{zh:'第三方库安全',en:'Security of third-party libraries'},
    summary:{zh:'围绕未修补 API 识别、跨库调用可达性与生成代码的 API 兼容性，展示已有研究成果。',en:'Research on unpatched API identification, cross-library call reachability and API compatibility in generated code.'},
    keywords:{zh:['API 兼容性','补丁识别','可达性分析'],en:['API compatibility','Patch identification','Reachability analysis']},
    intro:[{zh:'我们围绕第三方库的安全与可靠性开展研究，关注补丁遗漏、依赖调用关系和 API 版本兼容性等问题，为软件依赖的安全维护与风险分析提供支持。相关成果发表于 IEEE Transactions on Software Engineering（TSE）和 ACM Transactions on Software Engineering and Methodology（TOSEM）。',en:'Our research on third-party library security and reliability addresses missing patches, dependency call relationships and API version compatibility, supporting secure dependency maintenance and risk analysis. Related work has appeared in IEEE Transactions on Software Engineering (TSE) and ACM Transactions on Software Engineering and Methodology (TOSEM).'}],
  },
];
