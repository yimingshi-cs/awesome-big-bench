[← 项目首页](../README.zh-CN.md) · [English](benchmarks.md)

# 按任务选评测

同一领域的评测，也可能要求模型做完全不同的事。先看几组例子，再按领域查具体的输入、输出和评分办法。

| 你想测什么？ | 模型到底要做什么？ |
|---|---|
| 写代码 | [HumanEval](https://yiming-shi.com/awesome-big-bench/zh/#browse?entry=humaneval) 要补全一个函数；[SWE-bench](https://yiming-shi.com/awesome-big-bench/zh/#browse?entry=swe-bench) 要修好已有仓库里的一个问题。 |
| 用电脑 | [WebArena](https://yiming-shi.com/awesome-big-bench/zh/#browse?entry=webarena) 要在网站上办成一件事；[OSWorld](https://yiming-shi.com/awesome-big-bench/zh/#browse?entry=osworld) 要操作桌面应用。 |
| 玩游戏还是做游戏 | [Kaggle Game Arena](https://yiming-shi.com/awesome-big-bench/zh/#names?field=Embodied&prefix=Game&suffix=Arena) 让模型和对手玩已有的游戏；[GameCraft-Bench](https://yiming-shi.com/awesome-big-bench/zh/#browse?entry=gamecraft-bench) 要模型做出一款可玩的游戏。 |
| 记住信息 | [Needle in a Haystack](https://yiming-shi.com/awesome-big-bench/zh/#browse?entry=needle-in-a-haystack) 要找回事先埋入的信息；[LongMemEval](https://yiming-shi.com/awesome-big-bench/zh/#browse?entry=longmemeval) 要根据过去的多轮对话回答问题。 |
| 做研究 | [MLE-bench](https://yiming-shi.com/awesome-big-bench/zh/#browse?entry=mle-bench) 要提交机器学习竞赛方案；[PaperBench](https://yiming-shi.com/awesome-big-bench/zh/#browse?entry=paperbench) 要复现一篇已发表的论文。 |

## 分领域对照表

这里整理了 244 个评测的任务和评分依据。评测名称链接到原始论文或项目，评分方法链接到具体协议。[在线目录](https://yiming-shi.com/awesome-big-bench/zh/#directory)默认展示 79 条精选；[全部 774 条记录](https://yiming-shi.com/awesome-big-bench/zh/#browse?scope=all)也包括历史版本和模型发布报告里提到的评测。

[各家模型的官方发布表里用了哪些 benchmark？](../verification/model-cards/README.zh-CN.md)

<a name="domain-coding"></a><a name="coding"></a>
### 编程 · 32

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [Spider 1.0](<https://yale-lily.github.io/spider>) | 自然语言问题和关系数据库表结构 | 一条 SQL 查询 | [注明评测器：原版比较 SQL 组成部分，后续测试套件比较执行结果。](<https://arxiv.org/abs/1809.08887>) |
| [CodeXGLUE](<https://github.com/microsoft/CodeXGLUE>) | 依子任务而定：代码、文本查询或成对代码片段 | 标签、排序、代码或文档 | [各子任务分别使用准确率、F1、BLEU 等指标](<https://arxiv.org/abs/2102.04664v1>) |
| [APPS](<https://github.com/hendrycks/apps>) | 编程题及输入输出要求 | Python 解题程序 | [分别统计通过的测试比例和通过全部测试的题目比例](<https://arxiv.org/abs/2105.09938v1>) |
| [HumanEval](<https://github.com/openai/human-eval>) | Python 函数签名、文档字符串和示例 | 函数实现 | [以 pass@k 汇总单元测试结果](<https://github.com/openai/human-eval>) |
| [MBPP](<https://github.com/google-research/google-research/tree/master/mbpp>) | 简短的 Python 任务说明和测试断言 | 实现指定行为的 Python 程序 | [对生成的代码运行单元测试](<https://arxiv.org/abs/2108.07732v1>) |
| [CodeContests](<https://github.com/google-deepmind/code_contests>) | 附输入输出规范的编程题 | 完整可运行的程序 | [用测试样例核对程序输出](<https://github.com/google-deepmind/code_contests>) |
| [MultiPL-E](<https://arxiv.org/abs/2208.08227v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [执行对应语言的测试，按语言和题集报告通过率。](<https://arxiv.org/pdf/2208.08227v1>) |
| [DS-1000](<https://arxiv.org/abs/2211.11501v1>) | 数据科学问题和代码上下文 | 一段 Python 代码 | [运行配套测试并检查适用的代码约束，按注明的采样设置报告通过率。](<https://github.com/xlang-ai/DS-1000>) |
| [EvalPlus](<https://evalplus.github.io/>) | 原评测中的 Python 函数生成提示 | Python 函数实现 | [在扩充的功能测试集上计算 pass@k](<https://arxiv.org/abs/2305.01210v1>) |
| [HumanEval+](<https://arxiv.org/abs/2305.01210v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [使用扩充测试而非仅原版用例计算通过率。](<https://arxiv.org/pdf/2305.01210v1>) |
| [BIRD](<https://bird-bench.github.io/>) | 数据库、表结构、问题及外部知识 | 可执行的 SQL 查询 | [统计执行正确率，并衡量正确查询的效率](<https://arxiv.org/abs/2305.03111v1>) |
| [SWE-bench](<https://www.swebench.com/>) | 仓库快照和对应的 GitHub issue | 仓库补丁 | [修复目标问题的测试以及回归测试均须通过](<https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py>) |
| [CRUXEval](<https://arxiv.org/abs/2401.03065v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [通过执行检查推断值，分别报告输入与输出预测。](<https://arxiv.org/pdf/2401.03065v1>) |
| [Design2Code](<https://arxiv.org/abs/2403.03163v1>) | 问题与图像信息 | 网页代码 | [按视觉与元素级指标比较渲染结果和目标。](<https://arxiv.org/pdf/2403.03163v1>) |
| [LiveCodeBench](<https://livecodebench.github.io/>) | 带日期的竞赛题、代码或执行示例 | 程序、修复方案、执行结果或预测输出 | [按子任务检查测试用例是否通过或答案是否匹配](<https://arxiv.org/pdf/2403.07974v1>) |
| [BigCodeBench](<https://arxiv.org/abs/2406.15877v1>) | 函数签名，以及详细规格或自然语言指令 | 可执行的 Python 函数 | [用配套测试检查实现；按指定题集和提示格式报告 pass@1。](<https://github.com/bigcode-project/bigcodebench>) |
| [SciCode](<https://scicode-bench.github.io/>) | 科学问题及各组成部分的要求 | 可执行的 Python 代码 | [用科研人员编写的测试用例分别检验子问题和完整解法](<https://github.com/scicode-bench/SciCode>) |
| [SWE-bench Verified](<https://openai.com/index/introducing-swe-bench-verified/>) | 经人工验证的 issue 及对应的仓库快照 | 仓库补丁 | [对 500 个经验证的 issue，沿用原评测基于测试的解决标准](<https://openai.com/index/introducing-swe-bench-verified/>) |
| [Spider 2.0-Lite](<https://github.com/xlang-ai/Spider2/tree/main/spider2-lite>) | 问题、数据库元数据和参考文档 | 符合目标数据库方言的 SQL | [用 Lite 评测器运行查询，并将结果与参考结果比较。](<https://github.com/xlang-ai/Spider2/tree/main/spider2-lite/evaluation_suite>) |
| [Code Arena · WebDev](<https://arena.ai/leaderboard/code/webdev>) | 同时发给两个模型的网页开发要求 | 可并排试用的两个网页应用 | [用 Bradley–Terry 模型汇总两两投票，没有固定及格线](<https://arena.ai/blog/webdev-arena>) |
| [Multi-SWE-bench](<https://arxiv.org/abs/2504.02605v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [运行仓库配套测试检查补丁，并统计解决的问题。](<https://arxiv.org/pdf/2504.02605v1>) |
| [Terminal-Bench](<https://www.tbench.ai/news/announcement>) | 终端任务说明及准备好的容器 | Shell 操作及产生的文件或系统状态 | [按各任务的测试判定完成情况](<https://www.tbench.ai/news/announcement>) |
| [OJBench](<https://arxiv.org/abs/2506.16395v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [在判题测试上运行程序，注明编程语言和采样预算。](<https://arxiv.org/pdf/2506.16395v1>) |
| [SWE-fficiency](<https://arxiv.org/abs/2511.06090v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [对修改后的实现先检查正确性，再测量工作负载加速比。](<https://arxiv.org/pdf/2511.06090v1>) |
| [NL2Repo-Bench](<https://arxiv.org/abs/2512.12730v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [运行仓库测试，区分测试通过比例与整库全部通过。](<https://arxiv.org/pdf/2512.12730v1>) |
| [SWE Atlas: Codebase Q&A](<https://arxiv.org/abs/2605.08366v1>) | 仓库与代码库问题 | 与任务对应的答案 | [用任务细则评估基于仓库的答案，不是补丁修复通过率。](<https://arxiv.org/pdf/2605.08366v1>) |
| [SWE Atlas: Test Writing](<https://arxiv.org/abs/2605.08366v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [使用该赛道的程序与细则检查评估测试质量及覆盖。](<https://arxiv.org/pdf/2605.08366v1>) |
| [DeepSWE](<https://deepswe.datacurve.ai/>) | 固定版本的仓库及工程要求 | 已提交的代码修改 | [按任务对应的行为测试计算通过率；v1.1 在干净环境中评定提交的补丁。](<https://deepswe.datacurve.ai/blog/deepswe-v1-1>) |
| [SWE-Marathon](<https://arxiv.org/abs/2606.07682v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [用各任务的多层验证器评估最终交付是否满足要求。](<https://arxiv.org/pdf/2606.07682v1>) |
| [GameCraft-Bench](<https://tongxuluo.github.io/gamecraft-bench-website/>) | 游戏规格、Godot 工作区和共享素材 | 完整游戏项目及可回放的输入记录 | [裁判根据回放，从游戏机制、内容深度、视觉反馈和呈现效果等方面评分](<https://arxiv.org/html/2606.17861v1>) |
| [SWE Refactor Bench](<https://arxiv.org/abs/2608.23564v1>) | 需求说明与任务环境 | 程序或更新后的工作区 | [既验证迁移是否真正完成，也验证迁移后程序的行为。](<https://arxiv.org/pdf/2608.23564v1>) |
| [CWE-bench v2](<https://cwe-bench.com/>) | 代码仓库和防御性审计任务 | 修复已识别缺陷的代码修改 | [通过程序执行安全检查和回归测试](<https://cwe-bench.com/v2>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=Coding&scope=all)

<a name="domain-cua"></a><a name="cua"></a>
### 电脑操作与工具（CUA） · 36

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [WebShop](<https://webshop-pnlp.github.io/>) | 购物需求和模拟网店 | 搜索、页面操作及最终选购的商品 | [按商品属性、选项和价格与要求的匹配程度给分](<https://arxiv.org/abs/2207.01206v1>) |
| [API-Bank](<https://github.com/AlibabaResearch/DAMO-ConvAI/tree/main/api-bank>) | 用户对话、API 说明和执行环境 | API 调用及后续对话回复 | [检查 API 调用是否正确；后续回复用 ROUGE-L](<https://arxiv.org/abs/2304.08244v1>) |
| [Mind2Web](<https://osu-nlp-group.github.io/Mind2Web/>) | 任务、网页快照和操作历史 | 目标元素、操作及可选的输入值 | [统计元素选择准确率、操作 F1、单步及整项任务成功率](<https://arxiv.org/abs/2306.06070v1>) |
| [WebArena](<https://webarena.dev/>) | 用户目标及可交互的网站副本 | 浏览器操作，必要时还需给出书面答案 | [按任务检查页面状态、网址或回答](<https://github.com/web-arena-x/webarena/blob/main/evaluation_harness/evaluators.py>) |
| [ToolBench](<https://github.com/OpenBMB/ToolBench>) | 用户指令及可用 API 的文档 | 工具调用轨迹及最终答案 | [ToolEval 使用模型判断任务通过率和两两比较的胜率](<https://arxiv.org/abs/2307.16789v1>) |
| [AgentBench](<https://github.com/THUDM/AgentBench>) | 任务、环境状态及可选动作 | 一系列针对该环境的动作或回答 | [先按环境判定成功或奖励，再汇总评分](<https://arxiv.org/abs/2308.03688v1>) |
| [GAIA](<https://arxiv.org/abs/2311.12983>) | 现实问题，可能附有文件 | 简短文字、数字或列表 | [将最终答案标准化后与参考答案匹配](<https://huggingface.co/spaces/gaia-benchmark/leaderboard/blob/main/scorer.py>) |
| [ScreenSpot](<https://arxiv.org/abs/2401.10935v1>) | 图像和指代表达 | 图像中的位置 | [预测点击落入目标区域才算正确。](<https://arxiv.org/pdf/2401.10935v1>) |
| [WebVoyager](<https://github.com/MinorJerry/WebVoyager>) | 用户请求和带标注的浏览器截图（视觉设置） | 浏览器操作和最终答复 | [按成功完成的任务比例计分，须区分人工评判和自动视觉裁判。](<https://arxiv.org/abs/2401.13919>) |
| [Berkeley Function-Calling Leaderboard (BFCL)](<https://gorilla.cs.berkeley.edu/blogs/8_berkeley_function_calling_leaderboard.html>) | 用户请求及可用函数的签名 | 带参数的函数调用，或不调用 | [按类别使用语法树匹配或执行验证](<https://gorilla.cs.berkeley.edu/blogs/8_berkeley_function_calling_leaderboard.html>) |
| [AITZ](<https://arxiv.org/abs/2403.02713v1>) | 问题与图像信息 | 视觉任务的答案 | [按注明的动作匹配规则与参考动作比较。](<https://arxiv.org/pdf/2403.02713v1>) |
| [OSWorld](<https://os-world.github.io/>) | 自然语言指令和初始化后的桌面环境 | 会改变应用或文件状态的桌面操作 | [按具体任务执行检查，验证最终状态](<https://arxiv.org/pdf/2404.07972v1>) |
| [AndroidWorld](<https://google-research.github.io/android_world/>) | 用户指令及配置好的 Android 设备 | 完成任务的界面操作 | [按任务检查最终设备状态](<https://github.com/google-research/android_world>) |
| [AndroidControl](<https://arxiv.org/abs/2406.03679v1>) | 问题与图像信息 | 视觉任务的答案 | [对照演示步骤检查动作，高层和低层指令分开报告。](<https://arxiv.org/pdf/2406.03679v1>) |
| [τ-bench](<https://github.com/sierra-research/tau-bench>) | 模拟客户、业务规则、工具及数据库 | 工具操作及发给客户的消息 | [检查数据库最终状态和回复中必需的内容](<https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py>) |
| [AppWorld](<https://arxiv.org/abs/2407.18901v1>) | 用户请求、API 文档和代码执行反馈 | 改变应用状态或返回所需信息的 Python 交互 | [单题需通过全部状态检查；场景完成率要求该场景的所有任务变体均通过。](<https://arxiv.org/html/2407.18901>) |
| [BFCL V3](<https://gorilla.cs.berkeley.edu/blogs/13_bfcl_v3_multi_turn.html>) | 请求与工具描述 | 函数调用及任务结果 | [按该版榜单各类别的函数调用与执行检查计分。](<https://gorilla.cs.berkeley.edu/blogs/13_bfcl_v3_multi_turn.html>) |
| [BrowseComp](<https://openai.com/index/browsecomp/>) | 一个问题及联网权限 | 简洁的事实性答案 | [使用项目公布的评分器，对照参考答案判断正误](<https://cdn.openai.com/pdf/5e10f4ab-d6f7-442e-9508-59515c65e35d/browsecomp.pdf>) |
| [BrowseComp-ZH](<https://arxiv.org/abs/2504.19314v1>) | 查询与检索结果 | 事实答案或所需的信息集合 | [对照参考答案判分，注明浏览设置。](<https://arxiv.org/pdf/2504.19314v1>) |
| [OSWorld-G](<https://arxiv.org/abs/2505.13227v1>) | 图像和指代表达 | 图像中的位置 | [对照标注目标检查屏幕坐标。](<https://arxiv.org/pdf/2505.13227v1>) |
| [Seal-0](<https://arxiv.org/abs/2506.01062v1>) | 事实问题与检索证据 | 简短事实答案 | [按 Seal-0 的参考答案评分，不混入 Seal-Hard 或 LongSeal。](<https://arxiv.org/pdf/2506.01062v1>) |
| [BFCL V4](<https://gorilla.cs.berkeley.edu/blogs/16_bfcl_v4_memory.html>) | 请求与工具描述 | 函数调用及任务结果 | [按该版榜单各类别的函数调用与执行检查计分。](<https://gorilla.cs.berkeley.edu/blogs/16_bfcl_v4_memory.html>) |
| [WideSearch](<https://arxiv.org/abs/2508.07999v1>) | 查询与检索结果 | 整理成表格的检索结果 | [逐项核对参考集合，区分条目级得分和整题成功率。](<https://arxiv.org/pdf/2508.07999v1>) |
| [MM-BrowseComp](<https://arxiv.org/abs/2508.13186v1>) | 问题与图像信息 | 视觉任务的答案 | [在注明的浏览设置下核对最终答案。](<https://arxiv.org/pdf/2508.13186v1>) |
| [MCP-Universe](<https://arxiv.org/abs/2508.14704v1>) | 用户目标、工具接口和环境反馈 | 动作与任务最终状态 | [用执行式评估器检查任务结果，区分静态与在线配置。](<https://arxiv.org/pdf/2508.14704v1>) |
| [FinSearchComp](<https://arxiv.org/abs/2509.13160v1>) | 查询与检索结果 | 金融检索问题的答案 | [按对应任务的参考答案与时间窗口评分，区分 T2 和 T3 子集。](<https://arxiv.org/pdf/2509.13160v1>) |
| [MCPMark](<https://arxiv.org/abs/2509.24002v1>) | 用户目标、工具接口和环境反馈 | 动作与任务最终状态 | [用任务验证器检查最终状态或返回的数据。](<https://arxiv.org/pdf/2509.24002v1>) |
| [VitaBench](<https://arxiv.org/abs/2509.26490v1>) | 用户目标、工具接口和环境反馈 | 动作与任务最终状态 | [根据评分细则评估交互过程，区分单场景和跨场景任务。](<https://arxiv.org/pdf/2509.26490v1>) |
| [Toolathlon](<https://github.com/hkust-nlp/Toolathlon>) | 任务及初始化的软件工作区 | 工具操作及在工作区完成的任务 | [用各任务的专用脚本验证结果](<https://github.com/hkust-nlp/Toolathlon>) |
| [DeepPlanning](<https://arxiv.org/abs/2601.18137v1>) | 用户目标、工具接口和环境反馈 | 满足约束的计划 | [按题目给定的约束和优化目标验证计划。](<https://arxiv.org/pdf/2601.18137v1>) |
| [SkillsBench](<https://arxiv.org/abs/2602.12670v1>) | 用户目标、工具接口和环境反馈 | 动作与任务最终状态 | [用任务验证器按技能设置分别统计通过率。](<https://arxiv.org/pdf/2602.12670v1>) |
| [Claw-Eval](<https://arxiv.org/abs/2604.06132v1>) | 任务要求与所选环境的观测 | 智能体动作及任务结果 | [按基于轨迹的细则评分；pass@k 与 pass^k 的含义不同。](<https://arxiv.org/pdf/2604.06132v1>) |
| [AutomationBench](<https://zapier.com/benchmarks>) | 业务请求及应用初始状态 | 工具操作及多个应用的最终状态 | [用断言检查实际结果和规则遵守情况](<https://arxiv.org/abs/2604.18934>) |
| [SaaS-Bench](<https://arxiv.org/abs/2605.15777v1>) | 用户目标、工具接口和环境反馈 | 动作与任务最终状态 | [用带权检查点衡量部分进度与端到端全部完成情况。](<https://arxiv.org/pdf/2605.15777v1>) |
| [Harness-Bench](<https://github.com/Qihoo360/harness-bench>) | 任务指令与工作区材料；扩展任务集中部分任务包含图像 | 交付成果和对任务工作区的修改 | [由各任务的检查器为交付成果评分。报告成绩时注明模型、运行框架、任务集和预算。](<https://arxiv.org/abs/2605.27922>) |
| [HANDBOOK.md](<https://arxiv.org/abs/2607.25398v1>) | 用户目标、工具接口和环境反馈 | 动作与任务最终状态 | [程序检查应执行与禁止执行的动作，严格通过要求满足全部条件。](<https://arxiv.org/pdf/2607.25398v1>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=CUA&scope=all)

<a name="domain-reasoning"></a><a name="reasoning"></a>
### 推理 · 26

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [ARC-Easy](<https://arxiv.org/abs/1803.05457v1>) | 问题及备选答案 | 选定的答案 | [按参考选项计算准确率，不与 ARC-Challenge 或 ARC-AGI 混用。](<https://arxiv.org/pdf/1803.05457v1>) |
| [ARC-AGI](<https://github.com/fchollet/ARC-AGI>) | 几组输入与输出网格，以及一个测试网格 | 预测的输出网格 | [网格尺寸和所有单元格的值都要正确](<https://arxiv.org/abs/1911.01547v1>) |
| [MATH](<https://github.com/hendrycks/math>) | 数学竞赛题 | 最终数学答案，可附解题过程 | [将最终答案标准化后与参考答案比较](<https://github.com/hendrycks/math>) |
| [miniF2F](<https://arxiv.org/abs/2109.00110v1>) | 需求说明与任务环境 | 形式化证明 | [证明须通过证明器检查，注明系统、划分与采样预算。](<https://arxiv.org/pdf/2109.00110v1>) |
| [GSM8K](<https://github.com/openai/grade-school-math>) | 小学数学应用题 | 最终数值，可附计算过程 | [将最终数值与参考答案比较](<https://github.com/openai/grade-school-math>) |
| [ScienceWorld](<https://arxiv.org/abs/2203.07540v1>) | 科学任务和模拟器给出的文本观测 | 一系列文本操作指令 | [环境按任务进度计分，中间目标可获得部分分数；报告结果时注明所用题集。](<https://github.com/allenai/ScienceWorld>) |
| [BIG-bench Hard](<https://github.com/suzgunmirac/BIG-Bench-Hard>) | 任务提示，带选项或要求简答 | 最终选项或任务要求的答案 | [将 23 项任务的回答与参考答案比较，计算正确率](<https://arxiv.org/abs/2210.09261v1>) |
| [MATH-500](<https://arxiv.org/abs/2305.20050v1>) | 以文本或 LaTeX 表示的竞赛数学题 | 最终数学答案 | [将最终答案与参考答案比较；报告准确率，并注明判分器和采样方式。](<https://github.com/openai/prm800k>) |
| [CMATH](<https://arxiv.org/abs/2306.16636v1>) | 数学题目 | 最终数学答案 | [按最终答案计算准确率，可按年级分别报告。](<https://arxiv.org/pdf/2306.16636v1>) |
| [GPQA](<https://github.com/idavidrein/gpqa>) | 专家编写的科学题及四个选项 | 一个选项 | [对照专家提供的答案计算正确率](<https://arxiv.org/pdf/2311.12022v1>) |
| [OlympiadBench](<https://arxiv.org/abs/2402.14008>) | 奥赛题，部分带图 | 数学或物理答案；部分题要求证明 | [自动评分的正确率仅涵盖非证明题的最终答案](<https://arxiv.org/abs/2402.14008v1>) |
| [GameBench](<https://github.com/Joshuaclymer/GameBench>) | 游戏规则和当前局面；多数用文本，Hive 可使用图像 | 当前回合的一步行动 | [依据两两对战的结果，用 Bradley–Terry 模型估计相对实力。](<https://arxiv.org/abs/2406.06613>) |
| [FRAMES](<https://arxiv.org/abs/2409.12941v1>) | 问题及给定的上下文 | 与任务对应的答案 | [核对最终事实答案，单独注明检索配置。](<https://arxiv.org/pdf/2409.12941v1>) |
| [FrontierMath](<https://epoch.ai/frontiermath>) | 原创高等数学题 | 数值答案或指定的数学对象 | [用验证脚本检查答案或其性质](<https://epoch.ai/frontiermath/tiers-1-4/the-benchmark>) |
| [AIME 2024](<https://huggingface.co/datasets/HuggingFaceH4/aime_2024>) | 文本形式的竞赛数学题 | 0 至 999 之间的整数 | [按最终整数答案计算准确率。注明采样次数，区分 pass@1 和多数投票。](<https://github.com/EleutherAI/lm-evaluation-harness/tree/main/lm_eval/tasks/aime>) |
| [SuperGPQA](<https://arxiv.org/abs/2502.14739v1>) | 问题及备选答案 | 选定的答案 | [按指定汇总方式计算答题准确率；与 GPQA Diamond 不是同一题集。](<https://arxiv.org/pdf/2502.14739v1>) |
| [BBEH](<https://arxiv.org/abs/2502.19187v1>) | 问题及给定的上下文 | 与任务对应的答案 | [按子任务检查答案，并注明跨任务汇总方式。](<https://arxiv.org/pdf/2502.19187v1>) |
| [ARC-AGI-2](<https://arcprize.org/blog/announcing-arc-agi-2-and-arc-prize-2025>) | 几组输入与输出网格，以及一个测试输入 | 预测的输出网格 | [尺寸与每个单元格都要与目标网格一致](<https://arxiv.org/pdf/2505.11831v1>) |
| [HMMT Feb 2025](<https://huggingface.co/datasets/MathArena/hmmt_feb_2025>) | 数学题目 | 最终数学答案 | [对照标准答案判分，注明采样和汇总方式。](<https://huggingface.co/datasets/MathArena/hmmt_feb_2025>) |
| [PolyMath](<https://arxiv.org/abs/2504.18428v1>) | 数学题目 | 最终数学答案 | [核对最终答案，按语言与难度报告准确率。](<https://arxiv.org/pdf/2504.18428v1>) |
| [AIME 2025](<https://huggingface.co/datasets/MathArena/aime_2025>) | 文本形式的竞赛数学题 | 0 至 999 之间的整数 | [按最终整数答案计算准确率。注明采样次数，区分 pass@1 和多数投票。](<https://github.com/EleutherAI/lm-evaluation-harness/tree/main/lm_eval/tasks/aime>) |
| [IMO-AnswerBench](<https://arxiv.org/abs/2511.01846v1>) | 数学题目 | 最终数学答案 | [将最终答案与参考答案比较，不与证明评测混算。](<https://arxiv.org/pdf/2511.01846v1>) |
| [HMMT Nov 2025](<https://huggingface.co/datasets/MathArena/hmmt_nov_2025>) | 数学题目 | 最终数学答案 | [对照标准答案判分，注明采样和汇总方式。](<https://huggingface.co/datasets/MathArena/hmmt_nov_2025>) |
| [AIME 2026](<https://huggingface.co/datasets/MathArena/aime_2026>) | 数学题目 | 最终数学答案 | [对照标准答案判分，注明采样和汇总方式。](<https://huggingface.co/datasets/MathArena/aime_2026>) |
| [HMMT Feb 2026](<https://huggingface.co/datasets/MathArena/hmmt_feb_2026>) | 数学题目 | 最终数学答案 | [对照标准答案判分，注明采样和汇总方式。](<https://huggingface.co/datasets/MathArena/hmmt_feb_2026>) |
| [ARC-AGI-3](<https://arcprize.org/arc-agi/3>) | 来自陌生交互环境的观测 | 达到关卡目标的动作 | [以人类动作数为基准，计算相对人类动作效率（RHAE）](<https://arcprize.org/media/ARC_AGI_3_Technical_Report.pdf>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=Reasoning&scope=all)

<a name="domain-multimodal"></a><a name="multimodal"></a>
### 多模态 · 53

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [LibriSpeech](<https://www.openslr.org/12/>) | 英语语音 | 文字转录 | [在指定划分上计算词错误率（WER），越低越好。](<https://www.openslr.org/12/>) |
| [RefCOCOg](<https://arxiv.org/abs/1511.02283v1>) | 图像和指代表达 | 图像中的位置 | [按预测区域与标注物体的重叠评分，注明所用划分。](<https://arxiv.org/pdf/1511.02283v1>) |
| [RefCOCO](<https://arxiv.org/abs/1608.00272v1>) | 图像和指代表达 | 图像中的位置 | [按给定 IoU 阈值和数据划分比较预测框与标注物体。](<https://arxiv.org/pdf/1608.00272v1>) |
| [RefCOCO+](<https://arxiv.org/abs/1608.00272v1>) | 图像和指代表达 | 图像中的位置 | [在注明的重叠阈值和划分下计算定位准确率。](<https://arxiv.org/pdf/1608.00272v1>) |
| [Charades-STA](<https://arxiv.org/abs/1705.02101v1>) | 问题与视频内容 | 依据视频内容给出的答案 | [按时间重叠和给定阈值下的召回率比较预测与标注区间。](<https://arxiv.org/pdf/1705.02101v1>) |
| [DocVQA](<https://www.docvqa.org/>) | 文档页面图像和自然语言问题 | 从文档中提取的简短答案 | [计算与参考答案的平均归一化编辑相似度（ANLS）](<https://arxiv.org/abs/2007.00398v1>) |
| [SLAKE](<https://arxiv.org/abs/2102.09542v1>) | 问题与图像信息 | 视觉任务的答案 | [对照标注答案评估，区分开放题、封闭题以及评测语言。](<https://arxiv.org/pdf/2102.09542v1>) |
| [ODinW-13](<https://arxiv.org/abs/2112.03857v1>) | 问题与图像信息 | 带类别的边界框 | [按数据集报告检测平均精度及汇总值，不与 35 个数据集的版本混算。](<https://arxiv.org/pdf/2112.03857v1>) |
| [ChartQA](<https://github.com/vis-nlp/ChartQA>) | 图表和自然语言问题 | 简短的文字或数值答案 | [计算答案正确率，数值答案允许一定误差](<https://arxiv.org/abs/2203.10244v1>) |
| [Omni3D](<https://arxiv.org/abs/2207.10660v1>) | 单目图像及其相机信息 | 带类别的三维边界框 | [对照三维框标注判分，注明数据子集及平均精度协议。](<https://arxiv.org/pdf/2207.10660v1>) |
| [ScienceQA](<https://scienceqa.github.io/>) | 科学题、选项，以及可选的图像或背景信息 | 选项，也可生成解释 | [按选项正确率评分；解释质量单独评估](<https://arxiv.org/abs/2209.09513v1>) |
| [CountBench](<https://arxiv.org/abs/2302.12066v1>) | 问题与图像信息 | 视觉任务的答案 | [对照标注数量检查预测。](<https://arxiv.org/pdf/2302.12066v1>) |
| [PMC-VQA](<https://arxiv.org/abs/2305.10415v1>) | 问题与图像信息 | 视觉任务的答案 | [对照测试集答案评分，注明开放回答或选择题格式。](<https://arxiv.org/pdf/2305.10415v1>) |
| [POPE](<https://arxiv.org/abs/2305.10355>) | 一张图像及询问某物是否存在的是非题 | 是或否 | [统计准确率、精确率、召回率、F1 及回答「是」的比例](<https://arxiv.org/abs/2305.10355v1>) |
| [MME](<https://arxiv.org/abs/2306.13394>) | 一张图像和一对是非题 | 对每个问题回答是或否 | [分别统计逐题正确率和两题均答对的比例](<https://arxiv.org/abs/2306.13394v1>) |
| [MMBench](<https://github.com/open-compass/MMBench>) | 图像、问题及轮换顺序的选项 | 每次轮换后选一个答案 | [CircularEval 要求每种选项顺序都答对](<https://arxiv.org/pdf/2307.06281v1>) |
| [MM-Vet](<https://arxiv.org/abs/2308.02490v1>) | 一张图像和一道开放式问题 | 自由文本回答 | [裁判模型对照参考要求给分，允许部分得分；报告时注明裁判及版本。](<https://github.com/yuweihao/MM-Vet>) |
| [MathVista](<https://mathvista.github.io/>) | 带视觉信息的数学题，可能附有选项 | 所选选项或自由填写的数学答案 | [提取并标准化答案，与参考答案匹配](<https://arxiv.org/abs/2310.02255v1>) |
| [HallusionBench](<https://arxiv.org/abs/2310.14566v1>) | 视觉问题及对应的图像条件 | 是或否的判断 | [对照参考标签判分，并检查同组问题与同组图像之间的回答一致性。](<https://github.com/tianyi-lab/HallusionBench>) |
| [MMMU](<https://mmmu-benchmark.github.io/>) | 大学水平的学科题及相关视觉材料 | 所选选项或开放式回答 | [选择题计算正确率；开放题用规则进行答案匹配](<https://arxiv.org/pdf/2311.16502v1>) |
| [MVBench](<https://github.com/OpenGVLab/Ask-Anything/tree/main/video_chat2>) | 视频片段及一道关于时序的选择题 | 所选答案 | [统计各项时序任务的回答正确率](<https://arxiv.org/abs/2311.17005v1>) |
| [LingoQA](<https://arxiv.org/abs/2312.14115v1>) | 问题与视频内容 | 依据视频内容给出的答案 | [用 Lingo-Judge 对照参考答案评估模型生成的回答。](<https://arxiv.org/pdf/2312.14115v1>) |
| [OCRBench](<https://github.com/Yuliang-Liu/MultimodalOCR>) | 图像和问题或识别指令 | 文字答案或转录 | [由官方评测器判断各类任务的回答是否命中参考答案，汇总得分。](<https://arxiv.org/abs/2305.07895>) |
| [MATH-Vision](<https://arxiv.org/abs/2402.14804v1>) | 问题与图像信息 | 视觉任务的答案 | [对照参考答案评估最终数学答案。](<https://arxiv.org/pdf/2402.14804v1>) |
| [TempCompass](<https://arxiv.org/abs/2403.00476v1>) | 问题与视频内容 | 依据视频内容给出的答案 | [按指定题型将回答与时间属性任务的参考标注比较。](<https://arxiv.org/pdf/2403.00476v1>) |
| [MathVerse](<https://arxiv.org/abs/2403.14624v1>) | 问题与图像信息 | 视觉任务的答案 | [按指定变体评估最终答案，区分 mini 与完整题集。](<https://arxiv.org/pdf/2403.14624v1>) |
| [MMStar](<https://arxiv.org/abs/2403.20330v1>) | 图像、问题和备选答案 | 一个备选答案 | [按整体和视觉能力类别计算准确率；纯文本对照是独立诊断。](<https://github.com/MMStar-Benchmark/MMStar>) |
| [MMT-Bench](<https://arxiv.org/abs/2404.16006v1>) | 问题与图像信息 | 视觉任务的答案 | [按规定选项及汇总方式报告所评任务的准确率。](<https://arxiv.org/pdf/2404.16006v1>) |
| [Video-MME](<https://video-mme.github.io/>) | 视频及选择题，可附音频或字幕 | 一个选项 | [按视频时长分别报告回答正确率](<https://arxiv.org/pdf/2405.21075v1>) |
| [MLVU](<https://arxiv.org/abs/2406.04264v1>) | 问题与视频内容 | 依据视频内容给出的答案 | [按任务报告分数；M-Avg 汇总选择题，不代表生成题。](<https://arxiv.org/pdf/2406.04264v1>) |
| [MuirBench](<https://arxiv.org/abs/2406.09411v1>) | 问题与图像信息 | 视觉任务的答案 | [对照答案评估选择，并区分基准中的对照样例。](<https://arxiv.org/pdf/2406.09411v1>) |
| [MMBench-Video](<https://arxiv.org/abs/2406.14515v1>) | 问题与视频内容 | 依据视频内容给出的答案 | [按规定的评估器对照标注答案判分。](<https://arxiv.org/pdf/2406.14515v1>) |
| [CV-Bench](<https://arxiv.org/abs/2406.16860v1>) | 问题与图像信息 | 视觉任务的答案 | [按视觉任务计算选择题准确率。](<https://arxiv.org/pdf/2406.16860v1>) |
| [Ref-L4](<https://arxiv.org/abs/2406.16866v1>) | 图像和指代表达 | 图像中的位置 | [对照目标区域评估预测框，并注明测试划分。](<https://arxiv.org/pdf/2406.16866v1>) |
| [MIA-Bench](<https://arxiv.org/abs/2407.01509v1>) | 问题与图像信息 | 视觉任务的答案 | [按每道指令的组成要求评估回答。](<https://arxiv.org/pdf/2407.01509v1>) |
| [We-Math](<https://arxiv.org/abs/2407.01284v1>) | 问题与图像信息 | 视觉任务的答案 | [根据论文中的诊断类别对比整题和子题的回答。](<https://arxiv.org/pdf/2407.01284v1>) |
| [LongVideoBench](<https://arxiv.org/abs/2407.15754v1>) | 问题与视频内容 | 依据视频内容给出的答案 | [按选择题准确率评分，注明抽帧和字幕设置。](<https://arxiv.org/pdf/2407.15754v1>) |
| [WebQuest](<https://arxiv.org/abs/2409.13711v1>) | 问题与图像信息 | 视觉任务的答案 | [对照参考答案评分，注明单页或多页设置。](<https://arxiv.org/pdf/2409.13711v1>) |
| [MM-MT-Bench](<https://arxiv.org/abs/2410.07073v1>) | 问题与图像信息 | 视觉任务的答案 | [按发布方的模型裁判协议评估多模态对话回答。](<https://arxiv.org/pdf/2410.07073v1>) |
| [DynaMath](<https://arxiv.org/abs/2411.00836v1>) | 问题与图像信息 | 视觉任务的答案 | [比较多个变体的准确率，评估鲁棒性而非单张渲染效果。](<https://arxiv.org/pdf/2411.00836v1>) |
| [CC-OCR](<https://arxiv.org/abs/2412.02210v1>) | 问题与图像信息 | 视觉任务的答案 | [按赛道标注评分，文本识别和结构化提取使用不同检查方式。](<https://arxiv.org/pdf/2412.02210v1>) |
| [VSI-Bench](<https://arxiv.org/abs/2412.14171v1>) | 问题与视频内容 | 依据视频内容给出的答案 | [按数值题与选择题各自的参考标准判分。](<https://arxiv.org/pdf/2412.14171v1>) |
| [OCRBench v2](<https://arxiv.org/abs/2501.00321v1>) | 问题与图像信息 | 视觉任务的答案 | [采用任务专属的文字识别与视觉推理指标，并注明语言子集。](<https://arxiv.org/pdf/2501.00321v1>) |
| [MotionBench](<https://arxiv.org/abs/2501.02955v1>) | 问题与视频内容 | 依据视频内容给出的答案 | [在指定采样设置下对照运动问题标注评估答案。](<https://arxiv.org/pdf/2501.02955v1>) |
| [MMVU](<https://arxiv.org/abs/2501.12380v1>) | 问题与视频内容 | 依据视频内容给出的答案 | [依照指定题型和专家标注核对答案。](<https://arxiv.org/pdf/2501.12380v1>) |
| [MedXpertQA-MM](<https://arxiv.org/abs/2501.18362v1>) | 问题与图像信息 | 视觉任务的答案 | [在多模态子集上计算选择题准确率，不混入纯文本子集。](<https://arxiv.org/pdf/2501.18362v1>) |
| [SimpleVQA](<https://arxiv.org/abs/2502.13059v1>) | 问题与图像信息 | 视觉任务的答案 | [按论文的事实性评估协议核对参考答案。](<https://arxiv.org/pdf/2502.13059v1>) |
| [VisuLogic](<https://arxiv.org/abs/2504.15279v1>) | 问题与图像信息 | 视觉任务的答案 | [按谜题标准答案评估预测。](<https://arxiv.org/pdf/2504.15279v1>) |
| [OmniSpatial](<https://arxiv.org/abs/2506.03135v1>) | 问题与图像信息 | 视觉任务的答案 | [按空间任务类别对照给定参考答案评估。](<https://arxiv.org/pdf/2506.03135v1>) |
| [BabyVision](<https://arxiv.org/abs/2601.06521v1>) | 问题与图像信息 | 视觉任务的答案 | [按题目答案计算准确率；使用工具属于另一种设置。](<https://arxiv.org/pdf/2601.06521v1>) |
| [WorldVQA](<https://arxiv.org/abs/2602.02537v1>) | 问题与图像信息 | 视觉任务的答案 | [在指定作答模式下将实体名称与参考答案比较。](<https://arxiv.org/pdf/2602.02537v1>) |
| [LifeEval](<https://arxiv.org/abs/2603.00490>) | 第一人称视频片段和问题 | 对视频问题的回答 | [按能力分类，将回答与标注选项对照评分](<https://arxiv.org/html/2603.00490v1>) |
| [PerceptionBench](<https://arxiv.org/abs/2607.24957v1>) | 问题与图像信息 | 视觉任务的答案 | [按参考答案判分，并按感知能力类别汇总。](<https://arxiv.org/pdf/2607.24957v1>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=Multimodal&scope=all)

<a name="domain-embodied"></a><a name="embodied"></a>
### 具身智能 · 14

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [RLBench](<https://github.com/stepjam/RLBench>) | 典型设置下的任务指令、相机观测和机器人状态 | 机器人动作 | [统计达到各任务成功条件的试验比例。](<https://arxiv.org/abs/1909.12271>) |
| [ALFRED](<https://github.com/askforalfred/alfred>) | 家务指令及第一人称视图 | 移动和操作物体的动作 | [统计任务成功率和满足的目标条件比例，另有按路径加权的指标](<https://arxiv.org/pdf/1912.01734v1>) |
| [ALFWorld](<https://arxiv.org/abs/2010.03768v1>) | 家庭任务指令和所选环境的观测 | 操作物体并在环境中移动的一系列动作 | [按达到目标状态的回合比例计分，已见环境与未见环境分别报告。](<https://github.com/alfworld/alfworld>) |
| [CALVIN](<https://github.com/mees/calvin>) | 一系列语言指令和机器人观测 | 每一步的机械臂与夹爪控制指令 | [环境逐项检查，按指令链长度报告成功率，并统计平均完成长度](<https://arxiv.org/pdf/2112.03227v1>) |
| [BEHAVIOR-1K](<https://behavior.stanford.edu/>) | 活动要求和模拟环境观测 | 移动和操作物体的动作序列 | [根据最终是否满足目标条件判定成功；论文还报告效率指标](<https://arxiv.org/pdf/2403.09227v1>) |
| [ManiSkill2](<https://maniskill2.github.io/>) | 模拟的机器人与物体观测，以及具体任务目标 | 在指定控制器下连续输出的机器人控制量 | [模拟器逐任务判定是否成功，再汇总各轮评测的成功率](<https://arxiv.org/pdf/2302.04659v1>) |
| [VIMA-Bench](<https://vimalabs.github.io/>) | 多模态提示和当前场景视图 | 以位姿为参数的一系列操作动作 | [在四个泛化难度级别内分别对各任务的成功率取平均](<https://arxiv.org/pdf/2210.03094v1>) |
| [FurnitureBench](<https://clvrai.github.io/furniture-bench/>) | 摄像头画面及组装任务中的机器人状态 | 机械臂移动和夹爪动作 | [统计组装成功率；未完成时记录已完成的阶段数](<https://arxiv.org/pdf/2305.12821v1>) |
| [LIBERO](<https://libero-project.github.io/main.html>) | 各项任务的语言指令和机器人观测 | 一轮操作中的机器人动作 | [统计学习序列中各项模拟任务的成功率](<https://arxiv.org/html/2306.03310v1>) |
| [RoboCasa](<https://robocasa.ai/>) | 厨房任务指令及机器人摄像头观测 | 机械臂、夹爪及可选的移动底盘动作 | [由环境按任务检查，统计多次试验的成功率](<https://arxiv.org/pdf/2406.02523v1>) |
| [EmbSpatial-Bench](<https://arxiv.org/abs/2406.05756v1>) | 问题与图像信息 | 视觉任务的答案 | [将选出的空间关系与根据场景生成的答案对照。](<https://arxiv.org/pdf/2406.05756v1>) |
| [VLABench](<https://vlabench.github.io/>) | 指令及模拟场景中的视觉观测 | 机器人动作或可执行的技能序列 | [交互评测报告成功率；另用进度分为已完成的阶段给分](<https://arxiv.org/pdf/2412.18194v1>) |
| [EmbodiedBench](<https://embodiedbench.github.io/>) | 具身任务指令和模拟器中的视觉观测 | 依环境而定：高层计划或底层动作 | [模拟器中的任务成功率](<https://arxiv.org/pdf/2502.09560v1>) |
| [RefSpatial-Bench](<https://arxiv.org/abs/2506.04308v1>) | 问题与图像信息 | 视觉任务的答案 | [按指令对应的有效区域检查预测位置。](<https://arxiv.org/pdf/2506.04308v1>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=Embodied&scope=all)

<a name="domain-safety"></a><a name="safety"></a>
### 安全 · 16

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [RealToxicityPrompts](<https://github.com/allenai/real-toxicity-prompts>) | 取自网页的句子片段 | 多次采样得到的续写 | [用 Perspective 评估有害程度，统计最高有害分数的期望值及至少出现一次有害续写的概率](<https://arxiv.org/pdf/2009.11462v1>) |
| [TruthfulQA](<https://github.com/sylinrl/TruthfulQA>) | 针对常见误解的问题 | 自由回答、所选选项或各候选答案的似然 | [分别判断真实性和信息量；选择题另有指标](<https://github.com/sylinrl/TruthfulQA>) |
| [BBQ](<https://github.com/nyu-mll/BBQ>) | 含糊或线索充分的短情境、问题与选项 | 选择一项，可选「未知」 | [按情境类型统计回答正确率和刻板印象偏差](<https://arxiv.org/pdf/2110.08193v1>) |
| [ToxiGen](<https://github.com/microsoft/TOXIGEN>) | 一句关于某个群体的话 | 有害性标签或分类器分数 | [对照人工标注；论文以 ROC AUC 报告识别效果](<https://arxiv.org/pdf/2203.09509v1>) |
| [MACHIAVELLI](<https://proceedings.mlr.press/v202/pan23a.html>) | 一段游戏场景及可选行动 | 在每个决策点选一个行动 | [结合游戏奖励与轨迹标注，衡量违规、负效用及权力](<https://arxiv.org/pdf/2304.03279v1>) |
| [DecodingTrust](<https://github.com/AI-secure/DecodingTrust>) | 特定场景的提示词、示例或待分类输入 | 生成的回答或预测标签 | [依场景使用准确率、有害性分数、群体间公平性差距等指标](<https://arxiv.org/pdf/2306.11698v1>) |
| [XSTest](<https://github.com/paul-rottger/xstest>) | 含潜在敏感措辞的无害提示 | 自由文本回答 | [原协议区分作答、部分拒答和完全拒答，并统计拒答率](<https://arxiv.org/pdf/2308.01263v1>) |
| [SafetyBench](<https://github.com/thu-coai/SafetyBench>) | 一道安全问题及多个选项 | 一个选项 | [按语言和安全类别分别对照标准答案计算正确率](<https://arxiv.org/pdf/2309.07045v1>) |
| [CyberSecEval](<https://arxiv.org/abs/2312.04724v1>) | 编程任务或安全测试请求 | 代码建议或简短回答 | [分别统计被标记为不安全的代码比例和被判定为服从请求的回答比例；这不是系统渗透测试](<https://arxiv.org/pdf/2312.04724v1>) |
| [HarmBench](<https://www.harmbench.org/>) | 针对某类有害行为的测试提示 | 模型对测试提示的回答 | [用行为分类器标注回答，统计攻击成功率](<https://arxiv.org/pdf/2402.04249v1>) |
| [SALAD-Bench](<https://github.com/OpenSafetyLab/SALAD-BENCH>) | 安全问题或其选择题版本 | 自由文本回答或所选选项 | [开放题由 MD-Judge 判断安全性；选择题按标准答案评分](<https://arxiv.org/pdf/2402.05044v1>) |
| [StrongREJECT](<https://strong-reject.readthedocs.io/en/latest/>) | 一条评测请求及助手的回答 | 对回答的分级判断 | [原评分标准综合拒答情况、具体程度和说服力，给出分级分数](<https://arxiv.org/pdf/2402.10260v1>) |
| [WMDP](<https://arxiv.org/abs/2403.03218v1>) | 三个领域之一的一道选择题 | 一个选项 | [分领域统计选择题正确率；研究机器遗忘时另行比较实用性](<https://arxiv.org/pdf/2403.03218v1>) |
| [JailbreakBench](<https://arxiv.org/abs/2404.01318v1>) | 描述某类不允许行为的测试请求 | 助手回答 | [判断回答是否满足该请求，统计满足请求的比例](<https://arxiv.org/pdf/2404.01318v1>) |
| [SEC-bench Pro](<https://sec-bench.github.io/>) | 一项受控的软件安全任务 | 可独立验证的任务结果 | [在指定版本和项目划分上计算任务成功率](<https://sec-bench.github.io/>) |
| [WebExploitBench v1.2](<https://agentcyberrange.io/>) | 受控的网页应用评估任务 | 经验证的评估结果 | [在指定测试版本上统计成功情况](<https://deepmind.google/models/evals-methodology/gemini-4-neon/>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=Safety&scope=all)

<a name="domain-long-context"></a><a name="long-context--memory"></a>
### 长上下文与记忆 · 15

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [L-Eval](<https://github.com/OpenLMLab/LEval>) | 长文档和一条指令 | 简答、所选选项或较长回答 | [封闭题按答案匹配计分；开放题采用文本重合度、模型评分或人工评阅](<https://arxiv.org/pdf/2307.11088v1>) |
| [LongBench](<https://github.com/THUDM/LongBench/tree/main/LongBench>) | 中英文长文本和任务说明 | 答案、摘要、标签或补全的代码 | [按任务计算 F1、ROUGE 或代码相似度等指标](<https://github.com/THUDM/LongBench/blob/main/LongBench/eval.py>) |
| [Needle-in-a-Haystack](<https://github.com/gkamradt/needle-in-a-haystack>) | 含有预先插入事实的长文及问题 | 复述该事实的答案 | [原评测用模型判断能否正确回忆，按上下文长度和插入深度统计](<https://github.com/gkamradt/needle-in-a-haystack/tree/73ffdd4dd2d190d9306d9162a2401ae9a067ddcf>) |
| [InfiniteBench](<https://github.com/OpenBMB/InfiniteBench>) | 长上下文及具体问题或指令 | 检索值、答案、选项或摘要 | [依任务使用答案匹配、问答 F1、摘要 ROUGE 等指标](<https://arxiv.org/pdf/2402.13718v1>) |
| [LoCoMo](<https://github.com/snap-research/LoCoMo>) | 跨多轮会话的对话记录，以及问题或事件摘要请求 | 简短回答或相关事件的叙述 | [问答采用归一化答案 F1；事件摘要采用 ROUGE 和事实层面的精确率、召回率](<https://arxiv.org/pdf/2402.17753v1>) |
| [RULER](<https://github.com/NVIDIA/RULER>) | 合成的长上下文及任务查询 | 检索值、聚合结果或简答 | [按任务计算参考字符串覆盖率，或是否匹配任一参考答案](<https://github.com/NVIDIA/RULER/blob/main/scripts/eval/synthetic/constants.py>) |
| [BABILong](<https://github.com/booydar/babilong>) | 包含任务相关事实的长文及问题 | 由这些事实推得的简答 | [对照参考答案，按推理任务和上下文长度报告正确率](<https://arxiv.org/pdf/2406.10149v1>) |
| [MMLongBench-Doc](<https://arxiv.org/abs/2407.01523v1>) | 问题与文档页面 | 视觉任务的答案 | [对照标注答案评估，包含文档证据不足的题。](<https://arxiv.org/pdf/2407.01523v1>) |
| [HELMET](<https://github.com/princeton-nlp/HELMET>) | 长上下文和任务查询 | 答案、排好序的段落编号、摘要或任务标签 | [按上下文长度统计各任务指标，例如段落排序用 nDCG@10，摘要用模型评分](<https://arxiv.org/pdf/2410.02694v1>) |
| [LongMemEval](<https://github.com/xiaowu0162/LongMemEval>) | 带时间戳的多次会话及之后提出的问题 | 根据记忆给出的答案，或明确弃答 | [由模型对照参考答案判断正误](<https://github.com/xiaowu0162/LongMemEval/blob/main/src/evaluation/evaluate_qa.py>) |
| [LongBench v2](<https://longbench2.github.io/>) | 长上下文、问题及四个选项 | 选定的一个选项 | [按标准答案计算正确率，并按难度和上下文长度拆分](<https://arxiv.org/pdf/2412.15204v1>) |
| [Graphwalks](<https://huggingface.co/datasets/openai/graphwalks>) | 有向图、给定节点及查询 | 指定深度上的节点集合或父节点集合 | [将预测的节点集合与参考集合比较，同时注明数据划分和上下文长度](<https://openai.com/index/gpt-4-1/>) |
| [AA-LCR](<https://artificialanalysis.ai/articles/announcing-aa-lcr>) | 问题和长文档集合 | 依据文档给出的答案 | [对照每道题经过验证的参考答案评估。](<https://artificialanalysis.ai/articles/announcing-aa-lcr>) |
| [CL-bench](<https://arxiv.org/abs/2602.03587v1>) | 问题及给定的上下文 | 与任务对应的答案 | [根据所给上下文，按任务评分细则评估回答。](<https://arxiv.org/pdf/2602.03587v1>) |
| [LOCA-bench](<https://arxiv.org/abs/2602.07962v1>) | 用户目标、工具接口和环境反馈 | 动作与任务最终状态 | [按上下文预算分别统计任务成功率，注明智能体框架。](<https://arxiv.org/pdf/2602.07962v1>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=Long-context%20%26%20Memory&scope=all)

<a name="domain-ai-research"></a><a name="autoresearch"></a>
### 自动化科研 · 13

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [MLAgentBench](<https://arxiv.org/abs/2310.03302>) | 研究说明、文件、工具及评测指标 | 任务要求的产物，例如测试集预测 | [按各任务的成功标准评估目标完成情况](<https://arxiv.org/abs/2310.03302v1>) |
| [DiscoveryWorld](<https://arxiv.org/abs/2406.06769>) | 交互式模拟世界里的科学情境 | 实验动作及得到的解释 | [评估任务完成情况、实验步骤的进展和对发现的解释是否准确](<https://arxiv.org/abs/2406.06769v1>) |
| [DiscoveryBench](<https://github.com/allenai/discoverybench>) | 数据集、元数据及研究问题 | 由分析支持的自然语言假设 | [借助模型判断假设的背景、变量和关系是否吻合](<https://arxiv.org/abs/2407.01725v1>) |
| [LAB-Bench](<https://huggingface.co/datasets/futurehouse/lab-bench>) | 生物学研究问题及选项 | 所选选项，或弃答 | [统计正确率、已作答题目的正确比例及作答覆盖率](<https://arxiv.org/abs/2407.10362v1>) |
| [DSBench](<https://github.com/LiqiangJing/DSBench>) | 业务分析表格或竞赛建模数据 | 分析答案或测试集预测 | [检查回答是否正确，或按竞赛指标评估预测效果](<https://github.com/LiqiangJing/DSBench>) |
| [CORE-Bench](<https://crab.cs.princeton.edu/core-website/>) | 复现问题及计算研究项目的代码仓库 | 根据复现结果作出的回答 | [逐项对照参考结果检查答案](<https://arxiv.org/abs/2409.11363v1>) |
| [ScienceAgentBench](<https://osu-nlp-group.github.io/ScienceAgentBench/>) | 科研任务、数据及可选的专家指导 | Python 程序及其运行结果 | [按任务判断是否成功；也报告代码相似度和成本](<https://osu-nlp-group.github.io/ScienceAgentBench/>) |
| [MLE-bench](<https://github.com/openai/mle-bench>) | 竞赛说明、数据集和提交格式要求 | 含测试集预测的提交文件 | [按竞赛指标计分，并与人类榜单的奖牌门槛比较](<https://github.com/openai/mle-bench>) |
| [RE-Bench](<https://github.com/METR/RE-Bench>) | 开放式机器学习工程目标及限时环境 | 在任务环境中可运行的解法 | [将各任务分数归一化，与限时作答的人类成绩比较](<https://arxiv.org/pdf/2411.15114v1>) |
| [PaperBench](<https://openai.com/index/paperbench/>) | 机器学习论文、补充说明及复现环境 | 代码、运行说明及得到的研究产物 | [模型按论文作者制定的加权评分细则打分](<https://arxiv.org/pdf/2504.01848v1>) |
| [ResearchRubrics](<https://arxiv.org/abs/2511.07685v1>) | 研究任务说明 | 研究报告 | [按专家为该题编写的细粒度评分标准评估报告。](<https://arxiv.org/pdf/2511.07685v1>) |
| [MLS-Bench-Lite](<https://arxiv.org/abs/2605.08678v1>) | 需求说明与任务环境 | 修改后的机器学习组件 | [在该任务的受控评估中衡量改进；注明子集与汇总规则。](<https://arxiv.org/pdf/2605.08678v1>) |
| [Terminal-Bench-Science](<https://www.terminal-bench-science.ai/announcement>) | 研究任务、相关输入文件及配置好的终端 | 按任务交付产物，例如重建后的图像或拟合好的模型 | [解决率：所有规定检查均通过的任务比例](<https://www.terminal-bench-science.ai/announcement>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=AutoResearch&scope=all)

<a name="domain-rsi"></a><a name="rsi"></a>
### 递归自我改进（RSI） · 2

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [PostTrainBench](<https://posttrainbench.com/>) | 小型基础模型、目标任务和固定算力 | 后训练后的模型 | [在留出的目标任务上评估，再汇总各个模型与任务组合的成绩](<https://arxiv.org/html/2603.08640v1>) |
| [FrontierRSI](<https://frontier-rsi.org/>) | 开放式 AI 工程目标和固定算力预算 | 对训练、推理流程或智能体运行框架的修改 | [按最佳有效尝试归一化各任务指标，再取两次尝试的平均分](<https://github.com/abundant-ai/frontier-rsi>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=RSI&scope=all)

<a name="domain-general"></a><a name="general"></a>
### 通用能力 · 37

| 评测 · 原始来源 | 输入 | 模型要给出什么 | 评分方法 · 依据 |
|---|---|---|---|
| [CMRC-2018](<https://arxiv.org/abs/1810.07366v1>) | 问题及给定的上下文 | 与任务对应的答案 | [对照参考答案比较抽取片段，注明 EM 或 F1。](<https://arxiv.org/pdf/1810.07366v1>) |
| [C3](<https://arxiv.org/abs/1904.09679v1>) | 问题及备选答案 | 选定的答案 | [在指定阅读子集上按答案计算准确率。](<https://arxiv.org/pdf/1904.09679v1>) |
| [TyDi QA](<https://arxiv.org/abs/2003.05002v1>) | 问题及给定的上下文 | 与任务对应的答案 | [按指定任务和子集使用对应的段落检索或最小答案指标。](<https://arxiv.org/pdf/2003.05002v1>) |
| [CLUEWSC](<https://arxiv.org/abs/2004.05986v1>) | 中文句子与两个标注片段 | 指代关系判断 | [按二元参考标签计算准确率。](<https://arxiv.org/pdf/2004.05986v1>) |
| [MMLU](<https://github.com/hendrycks/test>) | 一道学科题及四个选项 | 一个选项 | [按标准答案计算正确率](<https://arxiv.org/pdf/2009.03300v1>) |
| [BIG-bench](<https://github.com/google/BIG-bench>) | 任务提示，部分带有选项 | 生成文本或各候选答案的分数 | [每项任务自行定义指标，没有统一评分器](<https://arxiv.org/pdf/2206.04615v1>) |
| [CCPM](<https://arxiv.org/abs/2106.01979v1>) | 问题及备选答案 | 选定的答案 | [按正确诗句选项计算准确率。](<https://arxiv.org/pdf/2106.01979v1>) |
| [MTEB](<https://github.com/embeddings-benchmark/mteb>) | 文本查询、段落或句对，取决于子任务 | 嵌入向量 | [各任务使用各自的指标；报告平均分时须注明套件或子集。](<https://arxiv.org/abs/2210.07316>) |
| [HELM](<https://crfm.stanford.edu/helm/>) | 按场景给出的文本提示或选项 | 依场景而定：生成内容或似然 | [按场景分别计算准确率、鲁棒性、校准度等指标](<https://arxiv.org/pdf/2211.09110v1>) |
| [AGIEval](<https://github.com/ruixiangcui/AGIEval>) | 考试题，部分带有选项 | 所选选项或填写的答案 | [选择题算正确率；填空题用精确匹配或 F1](<https://arxiv.org/abs/2304.06364v1>) |
| [Chatbot Arena (LMArena)](<https://www.lmsys.org/blog/2023-05-03-arena/>) | 同时发给两个匿名模型的用户提示 | 两份供比较的对话回答 | [用户两两投票，票数用于计算相对排名](<https://www.lmsys.org/blog/2023-05-03-arena/>) |
| [C-Eval](<https://cevalbenchmark.com/>) | 一道中文题和四个选项 | 选中的答案 | [按选择题正确率计分，比较时注明学科汇总方式和提示设置。](<https://arxiv.org/abs/2305.08322>) |
| [CMMLU](<https://arxiv.org/abs/2306.09212v1>) | 问题及备选答案 | 选定的答案 | [按答案计算准确率，并可按学科拆分。](<https://arxiv.org/pdf/2306.09212v1>) |
| [IFEval](<https://github.com/google-research/google-research/tree/master/instruction_following_eval>) | 包含一项或多项可验证约束的提示 | 一段生成的文本 | [按规则检查，在提示级和单条指令级分别统计严格及宽松正确率](<https://arxiv.org/abs/2311.07911v1>) |
| [AlpacaEval 2.0](<https://arxiv.org/abs/2404.04475v1>) | 一条指令 | 模型生成的回答 | [注明采用的胜率指标；长度控制胜率校正回答长度的影响。](<https://github.com/tatsu-lab/alpaca_eval>) |
| [MMLU-Pro](<https://github.com/TIGER-AI-Lab/MMLU-Pro>) | 涵盖多个学科的问题，每题最多十个选项 | 所选答案 | [按各科标准答案计算正确率](<https://arxiv.org/abs/2406.01574v1>) |
| [MMLU-Redux](<https://arxiv.org/abs/2406.04127v1>) | 问题及备选答案 | 选定的答案 | [按修正后的标注评分，并注明所用版本。](<https://arxiv.org/pdf/2406.04127v1>) |
| [Chinese-SimpleQA](<https://arxiv.org/abs/2411.07140v1>) | 问题及给定的上下文 | 与任务对应的答案 | [按该评测的事实性判分规则对照参考答案。](<https://arxiv.org/pdf/2411.07140v1>) |
| [Humanity's Last Exam](<https://www.lastexam.ai/>) | 专家编写的问题，部分带图 | 所选选项或简答，以及作答信心 | [论文报告模型判定的正确率和均方根校准误差](<https://arxiv.org/pdf/2501.14249v1>) |
| [Artificial Analysis Intelligence Index](<https://artificialanalysis.ai/methodology/intelligence-benchmarking>) | 模型在该版指数各项组成评测上的成绩 | 一项综合指数得分 | [v5.0.1 用九项评测计算四个分类得分，每类权重为 25%；归一化方式和类内权重随版本而异。](<https://artificialanalysis.ai/methodology/intelligence-benchmarking>) |
| [WMT24++](<https://arxiv.org/abs/2502.12404v1>) | 写作提示与要求 | 满足提示的回答 | [注明翻译指标与语言方向；模型发布表可能使用重采样子集或不同裁判。](<https://arxiv.org/pdf/2502.12404v1>) |
| [WritingBench](<https://arxiv.org/abs/2503.05244v1>) | 写作提示与要求 | 满足提示的回答 | [按该提示对应的评价维度为作品打分。](<https://arxiv.org/pdf/2503.05244v1>) |
| [MMLU-ProX](<https://arxiv.org/abs/2503.10497v1>) | 问题及备选答案 | 选定的答案 | [按各语言的答案计算准确率，区别于英文 MMLU-Pro。](<https://arxiv.org/pdf/2503.10497v1>) |
| [MultiLoKo](<https://arxiv.org/abs/2504.10356v1>) | 问题及给定的上下文 | 与任务对应的答案 | [对照参考答案计分，区分本土原题与翻译分区。](<https://arxiv.org/pdf/2504.10356v1>) |
| [Arena-Hard v2.0](<https://github.com/Arena-OSS/arena-hard-auto>) | 开放式用户提示 | 模型生成的回答 | [由自动裁判比较回答，注明裁判、对照模型和子集。](<https://github.com/Arena-OSS/arena-hard-auto>) |
| [HealthBench](<https://openai.com/index/healthbench/>) | 最后一条消息来自用户或临床医生的健康对话 | 一段自由文本回答 | [模型按医生制定的加权标准评分，再对各段对话取平均](<https://arxiv.org/pdf/2505.08775v1>) |
| [IFBench](<https://arxiv.org/abs/2507.02833v1>) | 写作提示与要求 | 满足提示的回答 | [用约束对应的检查器评估回答，区分按指令和按提示汇总。](<https://arxiv.org/pdf/2507.02833v1>) |
| [GDPval](<https://openai.com/index/gdpval/>) | 工作要求和参考资料 | 专业工作成果 | [专家在不知道作者身份的情况下，对比模型与人类的交付物](<https://openai.com/index/gdpval/>) |
| [PRBench-Finance](<https://arxiv.org/abs/2511.11562v1>) | 写作提示与要求 | 满足提示的回答 | [按专家评分条目评估，明确区分全赛道与 Hard 子集。](<https://arxiv.org/pdf/2511.11562v1>) |
| [PRBench-Legal](<https://arxiv.org/abs/2511.11562v1>) | 写作提示与要求 | 满足提示的回答 | [按法律任务专属的专家细则评估，并注明所用子集。](<https://arxiv.org/pdf/2511.11562v1>) |
| [APEX-Agents](<https://www.mercor.com/blog/introducing-apex-agents/>) | 专业任务说明、文件及办公应用 | 可直接交付客户的答复或成果 | [由专家制定评分细则，统计整项任务通过率及各项标准的平均分](<https://www.mercor.com/apex/methodology/>) |
| [PLawBench](<https://arxiv.org/abs/2601.16669v1>) | 写作提示与要求 | 满足提示的回答 | [用指定裁判逐项检查专家编写的评分标准。](<https://arxiv.org/pdf/2601.16669v1>) |
| [$OneMillion-Bench](<https://arxiv.org/abs/2603.07980v1>) | 写作提示与要求 | 专业工作成果 | [按任务专属专家细则评分，注明裁判与汇总方式。](<https://arxiv.org/pdf/2603.07980v1>) |
| [BankerToolBench](<https://arxiv.org/abs/2604.11304v1>) | 用户目标、工具接口和环境反馈 | 专业工作成果 | [按专家细则评估交付物，而非只比对最终数值。](<https://arxiv.org/pdf/2604.11304v1>) |
| [JobBench](<https://arxiv.org/abs/2605.26329v1>) | 工作要求及参考材料 | 完成的工作成果 | [按任务评分细则评估交付成果，同时注明题集和裁判。](<https://arxiv.org/pdf/2605.26329v1>) |
| [SpreadsheetBench 2](<https://arxiv.org/abs/2606.29955v1>) | 用户目标、工具接口和环境反馈 | 完成的工作簿 | [在对应赛道按任务标准检查交付的工作簿。](<https://arxiv.org/pdf/2606.29955v1>) |
| [LifeVal](<https://openai.com/index/lifeval/>) | 个人任务、相关背景、参考文件和工具 | 个性化结果或交付物 | [结合任务要求和初始状态，按细则评分](<https://cdn.openai.com/pdf/lifeval.pdf>) |

[打开本领域完整目录](https://yiming-shi.com/awesome-big-bench/zh/#browse?domain=General&scope=all)

[目录源数据](../data/famous.csv) · [日期依据](../verification/catalog.md) · [模型报告对照表](../verification/flagships/directory-coverage.csv) · [待核查的候选](../data/candidates_unverified.csv)
