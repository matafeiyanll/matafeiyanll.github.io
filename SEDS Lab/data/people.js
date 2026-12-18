// PEOPLE 编辑指南：每人一个小块，按 id / 英文名搜索即可定位。
// name.zh = 中文名；name.en = 英文名。中文暂缺可留空，自动显示英文名。
// photo 只需填 assets/people/ 下的文件名，如 "li-lin.jpg"；null 使用占位图。
// current: true = 在指导学生；false = 往届学生。
// 新增成员：复制下面任意学生块，修改字段，id 不要重复。
// 保存后刷新网页；无需运行脚本。详细说明见 README.md。
window.SEDS_DATA = window.SEDS_DATA || {};

// 页面顶部的个人介绍
window.SEDS_DATA.leaders = [
  // Li Lin
  {
    id: "li-lin",
    name: {"zh":"林立","en":"Li Lin"},
    photo: "li-lin.jpg",
    school: {"zh":"浙江大学","en":"Zhejiang University"},
    links: [{"label":{"zh":"个人主页","en":"Personal website"},"url":"../index.html"},{"label":"linli1210@zju.edu.cn","url":"mailto:linli1210@zju.edu.cn"}],
  }
];

// 学生成员，显示顺序与这里的顺序相同
window.SEDS_DATA.people = [
  // Shiman Chen
  {
    id: "shiman-chen",
    name: {"zh":"陈诗曼","en":"Shiman Chen"},
    photo: "shiman-chen.jpg",
    current: true,
    school: {"en":"Xiamen University","zh":"厦门大学"},
    level: {"en":"Undergraduate student","zh":"本科生"},
    period: {"en":"Nov 2026 - Present","zh":"2026.11 — 至今"},
    research: {"en":"database security","zh":"数据库安全"},
  },

  // Huixin Xue
  {
    id: "huixin-xue",
    name: {"zh":"薛慧欣","en":"Huixin Xue"},
    photo: "huixin-xue.jpg",
    current: true,
    school: {"en":"Xiamen University","zh":"厦门大学"},
    level: {"en":"Undergraduate student","zh":"本科生"},
    period: {"en":"Sep 2026 - Present","zh":"2026.09 — 至今"},
    research: {"en":"database security","zh":"数据库安全"},
  },

  // Chongshuai Tang
  {
    id: "chongshuai-tang",
    name: {"zh":"唐崇帅","en":"Chongshuai Tang"},
    photo: "chongshuai-tang.jpg",
    current: true,
    school: {"en":"Xiamen University","zh":"厦门大学"},
    level: {"en":"Undergraduate student","zh":"本科生"},
    period: {"en":"Sep 2026 - Present","zh":"2026.09 — 至今"},
    research: {"en":"Text-to-SQL","zh":"Text-to-SQL"},
  },

  // Yichao Cheng
  {
    id: "yichao-cheng",
    name: {"zh":"程艺超","en":"Yichao Cheng"},
    photo: "yichao-chen.jpg",
    current: true,
    school: {"en":"Zhejiang University","zh":"浙江大学"},
    level: {"en":"Undergraduate student","zh":"本科生"},
    period: {"en":"July 2026 - Present","zh":"2026.07 — 至今"},
    research: {"en":"Text-to-SQL","zh":"Text-to-SQL"},
  },

  // Weiwei Su
  {
    id: "weiwei-su",
    name: {"zh":"苏玮玮","en":"Weiwei Su"},
    photo: "weiwei-su.jpg",
    current: true,
    school: {"en":"Xiamen University","zh":"厦门大学"},
    level: {"en":"Undergraduate student","zh":"本科生"},
    period: {"en":"May 2026 - Present","zh":"2026.05 — 至今"},
    research: {"en":"database security","zh":"数据库安全"},
  },

  // // Hao Li
  // {
  //   id: "hao-li",
  //   name: {"zh":"李好","en":"Hao Li"},
  //   photo: null,
  //   current: true,
  //   school: {"en":"Xiamen University","zh":"厦门大学"},
  //   level: {"en":"Undergraduate student","zh":"本科生"},
  //   period: {"en":"May 2026 - Present","zh":"2026.05 — 至今"},
  //   research: {"en":"LLM security","zh":"大模型安全"},
  // },

  // Yijie Xu
  // {
  //   id: "yijie-xu",
  //   name: {"zh":"徐一杰","en":"Yijie Xu"},
  //   photo: "yijie-xu.jpg",
  //   current: true,
  //   school: {"en":"Xiamen University","zh":"厦门大学"},
  //   level: {"en":"Undergraduate student","zh":"本科生"},
  //   period: {"en":"May 2026 - Present","zh":"2026.05 — 至今"},
  //   research: {"en":"Text-to-SQL","zh":"Text-to-SQL"},
  // },

  // Yueqi Jiang
  {
    id: "yueqi-jiang",
    name: {"zh":"蒋岳祺","en":"Yueqi Jiang"},
    photo: "yueqi-jiang.jpg",
    current: true,
    school: {"en":"Zhejiang University","zh":"浙江大学"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"Mar 2026 - Present","zh":"2026.03 — 至今"},
    research: {"en":"Text-to-SQL  & database security","zh":"Text-to-SQL & 数据库安全"},
  },

  // Yuxuan Qin
  {
    id: "yuxuan-qin",
    name: {"zh":"卿宇轩","en":"Yuxuan Qin"},
    photo: "yuxuan-qing.jpg",
    current: true,
    school: {"en":"Zhejiang University","zh":"浙江大学"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"Mar 2026 - Present","zh":"2026.03 — 至今"},
    research: {"en":"database security","zh":"数据库安全"},
  },

  // Jintai Hong
  {
    id: "jintai-hong",
    name: {"zh":"洪金泰","en":"Jintai Hong"},
    photo: "jintai-hong.jpg",
    current: true,
    school: {"en":"Xiamen University","zh":"厦门大学"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"July 2025 - Present","zh":"2025.07 — 至今"},
    research: {"en":"database security","zh":"数据库安全"},
  },

  // Peiyuan Liu
  {
    id: "peiyuan-liu",
    name: {"zh":"刘培源","en":"Peiyuan Liu"},
    photo: "peiyuan-liu.jpg",
    current: true,
    school: {"en":"Zhejiang University","zh":"浙江大学"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"June 2025 - Present","zh":"2025.06 — 至今"},
    research: {"en":"database security & LLM security","zh":"数据库安全 & 大模型安全"},
  },

  // Yaorui Fei
  {
    id: "yaorui-fei",
    name: {"zh":"费姚瑞","en":"Yaorui Fei"},
    photo: "yaorui-fei.jpg",
    current: true,
    school: {"en":"Zhejiang University (Turing Class)","zh":"浙江大学 （图灵班）"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"June 2025 - Present","zh":"2025.06 — 至今"},
    research: {"en":"database security","zh":"数据库安全"},
  },

  // LieHang Chen
  {
    id: "liehang-chen",
    name: {"zh":"陈列行","en":"LieHang Chen"},
    photo: "liehang chen.png",
    current: true,
    school: {"en":"Zhejiang University","zh":"浙江大学"},
    level: {"en":"Ph.D. student","zh":"博士"},
    period: {"en":"April 2025 -Present","zh":"2025.04 — 至今"},
    research: {"en":"database security","zh":"数据库安全"},
  },

  // Yunfeng Shen
  {
    id: "yunfeng-shen",
    name: {"zh":"沈韵沨","en":"Yunfeng Shen"},
    photo: "yunfeng-shen.png",
    current: false,
    school: {"en":"Zhejiang University","zh":"浙江大学"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"July 2025 - Sep 2026","zh":"2025.07 — 2026.09"},
    research: {"en":"Text-to-SQL & third-party library security","zh":"Text-to-SQL & 第三方库安全"},
  },


  // Jialin Ye
  {
    id: "jialin-ye",
    name: {"zh":"叶家霖","en":"Jialin Ye"},
    photo: "jialin-ye.jpg",
    current: false,
    school: {"en":"Xiamen University","zh":"厦门大学"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"Oct 2024 - Jan 2026","zh":"2024.10 — 2026.01"},
    research: {"en":"third-party library security","zh":"第三方库安全"},
  },

  // Yanlin Zhuang
  {
    id: "yanlin-zhuang",
    name: {"zh":"庄炎林","en":"Yanlin Zhuang"},
    photo: "yanlin-zhuang.jpg",
    current: false,
    school: {"en":"Xiamen University","zh":"厦门大学"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"Dec 2025 - Jan 2026","zh":"2025.12 — 2026.01"},
    research: {"en":"database security","zh":"数据库安全"},
  },

  // Qingling Zhu
  {
    id: "qingling-zhu",
    name: {"zh":"朱庆琳","en":"Qingling Zhu"},
    photo: "qinglin-zhu.png",
    current: false,
    school: {"en":"Xiamen University","zh":"厦门大学"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"Aug 2024 - Sep 2025","zh":"2024.08 — 2025.09"},
    research: {"en":"Text-to-SQL","zh":"Text-to-SQL"},
  },

  // Hongqiao Chen
  {
    id: "hongqiao-chen",
    name: {"zh":"陈宏侨","en":"Hongqiao Chen"},
    photo: "hongqiao-chen.png",
    current: false,
    school: {"en":"Xiamen University","zh":"厦门大学"},
    level: {"en":"Master's student","zh":"硕士"},
    period: {"en":"Aug 2024 - May 2025","zh":"2024.08 — 2025.05"},
    research: {"en":"SQL translation","zh":"SQL 翻译"},
  },
];
