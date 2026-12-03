[← Project home](../README.md) · [简体中文](benchmarks.zh-CN.md)

# Choosing a benchmark by task

Benchmarks in the same field can ask a model to do very different things. Start with these comparisons, or jump to the tables for inputs, expected outputs and scoring rules.

| If you care about… | What the model actually has to do |
|---|---|
| Writing code | [HumanEval](https://yiming-shi.com/awesome-big-bench/#browse?entry=humaneval): finish a function. [SWE-bench](https://yiming-shi.com/awesome-big-bench/#browse?entry=swe-bench): fix an issue in an existing repository. |
| Using a computer | [WebArena](https://yiming-shi.com/awesome-big-bench/#browse?entry=webarena): complete a task on a website. [OSWorld](https://yiming-shi.com/awesome-big-bench/#browse?entry=osworld): operate desktop applications. |
| Games | [Kaggle Game Arena](https://yiming-shi.com/awesome-big-bench/#names?field=Embodied&prefix=Game&suffix=Arena): play an existing game against another model. [GameCraft-Bench](https://yiming-shi.com/awesome-big-bench/#browse?entry=gamecraft-bench): build a playable game. |
| Remembering | [Needle in a Haystack](https://yiming-shi.com/awesome-big-bench/#browse?entry=needle-in-a-haystack): retrieve a planted fact. [LongMemEval](https://yiming-shi.com/awesome-big-bench/#browse?entry=longmemeval): answer from past conversations. |
| Doing research | [MLE-bench](https://yiming-shi.com/awesome-big-bench/#browse?entry=mle-bench): make an ML competition submission. [PaperBench](https://yiming-shi.com/awesome-big-bench/#browse?entry=paperbench): reproduce a published paper. |

## Field tables

The tables describe 188 benchmarks. Each name links to the original paper or project; each scoring rule links to its protocol. The [online directory](https://yiming-shi.com/awesome-big-bench/#directory) opens on 71 editor’s picks. [All 691 entries](https://yiming-shi.com/awesome-big-bench/#browse?scope=all) also include historical editions and evaluations cited in model releases.

[Which benchmarks did GLM, Kimi, DeepSeek and Qwen report?](../verification/model-cards/README.md)

<a name="domain-coding"></a><a name="coding"></a>
### Coding · 24

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [Spider 1.0](<https://yale-lily.github.io/spider>) | A question and a relational schema | One SQL query | [Report the evaluator: original exact-set match or later test-suite execution accuracy.](<https://arxiv.org/abs/1809.08887>) |
| [CodeXGLUE](<https://github.com/microsoft/CodeXGLUE>) | Code, text queries or paired snippets, by subtask | Labels, rankings, code or documentation | [Task-specific metrics including accuracy, F1 and BLEU](<https://arxiv.org/abs/2102.04664v1>) |
| [APPS](<https://github.com/hendrycks/apps>) | Programming problem and required input/output behavior | Python solution program | [Fraction of tests passed and all-tests accuracy](<https://arxiv.org/abs/2105.09938v1>) |
| [HumanEval](<https://github.com/openai/human-eval>) | Python function signature, docstring and examples | Function implementation | [Unit-test success, summarized as pass@k](<https://github.com/openai/human-eval>) |
| [MBPP](<https://github.com/google-research/google-research/tree/master/mbpp>) | Short Python task description and test assertions | Python program implementing the requested behavior | [Generated code run against unit tests](<https://arxiv.org/abs/2108.07732v1>) |
| [CodeContests](<https://github.com/google-deepmind/code_contests>) | Programming problem with input/output specification | Complete runnable program | [Program output checked on test cases](<https://github.com/google-deepmind/code_contests>) |
| [DS-1000](<https://arxiv.org/abs/2211.11501v1>) | A data science question with code context | A Python code snippet | [Run the supplied tests and applicable code constraints; report pass rates under the stated sampling setting.](<https://github.com/xlang-ai/DS-1000>) |
| [EvalPlus](<https://evalplus.github.io/>) | Python synthesis prompts from the underlying benchmark | Python function implementations | [Pass@k under expanded functional test suites](<https://arxiv.org/abs/2305.01210v1>) |
| [BIRD](<https://bird-bench.github.io/>) | Database, schema, question and external knowledge | Executable SQL query | [Execution accuracy and efficiency of correct queries](<https://arxiv.org/abs/2305.03111v1>) |
| [SWE-bench](<https://www.swebench.com/>) | Repository snapshot and corresponding GitHub issue | Patch to the repository | [Required issue-fixing and regression tests must pass](<https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py>) |
| [LiveCodeBench](<https://livecodebench.github.io/>) | Dated contest problem, code or execution example | Program, repair, execution result or predicted output | [Test-case success or answer matching, by subtask](<https://arxiv.org/pdf/2403.07974v1>) |
| [BigCodeBench](<https://arxiv.org/abs/2406.15877v1>) | A function signature and either a detailed specification or a natural-language instruction | An executable Python function | [Run the supplied tests; report pass@1 for the stated task split and prompt format.](<https://github.com/bigcode-project/bigcodebench>) |
| [SciCode](<https://scicode-bench.github.io/>) | A scientific problem and its component specifications | Executable Python code | [Scientist-authored test cases assess subproblems and full solutions](<https://github.com/scicode-bench/SciCode>) |
| [SWE-bench Verified](<https://openai.com/index/introducing-swe-bench-verified/>) | Human-validated issue and matching repository snapshot | Patch to the repository | [Same test-based resolution criterion, on 500 validated issues](<https://openai.com/index/introducing-swe-bench-verified/>) |
| [Spider 2.0-Lite](<https://github.com/xlang-ai/Spider2/tree/main/spider2-lite>) | A question, database metadata and reference documentation | SQL for the target database dialect | [Compare query results with the reference under the Lite execution evaluator.](<https://github.com/xlang-ai/Spider2/tree/main/spider2-lite/evaluation_suite>) |
| [Code Arena · WebDev](<https://arena.ai/leaderboard/code/webdev>) | The same user-supplied web development brief for two models | Two runnable web apps for side-by-side comparison | [Pairwise user votes are aggregated into Bradley–Terry ratings; there is no fixed pass mark.](<https://arena.ai/blog/webdev-arena>) |
| [Multi-SWE-bench](<https://arxiv.org/abs/2504.02605v1>) | A specification and the task environment | A program or updated workspace | [Run repository-specific tests on the proposed patch and count resolved issues.](<https://arxiv.org/pdf/2504.02605v1>) |
| [Terminal-Bench](<https://www.tbench.ai/news/announcement>) | Terminal task instruction and a prepared container | Shell actions and resulting files or system state | [Task-specific tests determine completion](<https://www.tbench.ai/news/announcement>) |
| [OJBench](<https://arxiv.org/abs/2506.16395v1>) | A specification and the task environment | A program or updated workspace | [Run submissions against judge tests; specify the programming language and sampling budget.](<https://arxiv.org/pdf/2506.16395v1>) |
| [NL2Repo-Bench](<https://arxiv.org/abs/2512.12730v1>) | A specification and the task environment | A program or updated workspace | [Run repository tests; distinguish the fraction of tests passed from a completely working repository.](<https://arxiv.org/pdf/2512.12730v1>) |
| [DeepSWE](<https://deepswe.datacurve.ai/>) | A repository at a fixed revision and an engineering brief | A committed code change | [Pass rate under task-specific behavioral tests; v1.1 grades the submitted patch in a clean environment.](<https://deepswe.datacurve.ai/blog/deepswe-v1-1>) |
| [SWE-Marathon](<https://arxiv.org/abs/2606.07682v1>) | A specification and the task environment | A program or updated workspace | [Task-specific multilayer verifiers assess whether the delivered work satisfies the requirements.](<https://arxiv.org/pdf/2606.07682v1>) |
| [GameCraft-Bench](<https://tongxuluo.github.io/gamecraft-bench-website/>) | A game specification, Godot workspace and shared assets | A complete game project and replayable input traces | [A judge scores the replay for game mechanics, content depth, visual feedback and presentation.](<https://arxiv.org/html/2606.17861v1>) |
| [CWE-bench v2](<https://cwe-bench.com/>) | Repository and defensive audit task | Code changes resolving the identified weakness | [Programmatic security and regression checks](<https://cwe-bench.com/v2>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=Coding&scope=all)

<a name="domain-cua"></a><a name="cua"></a>
### CUA · 29

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [WebShop](<https://webshop-pnlp.github.io/>) | Shopping request and simulated online store | Searches, page actions and final product selection | [Reward for matching requested attributes, options and price](<https://arxiv.org/abs/2207.01206v1>) |
| [API-Bank](<https://github.com/AlibabaResearch/DAMO-ConvAI/tree/main/api-bank>) | User dialogue, API descriptions and execution environment | API calls and follow-up dialogue responses | [API-call correctness; ROUGE-L for follow-up responses](<https://arxiv.org/abs/2304.08244v1>) |
| [Mind2Web](<https://osu-nlp-group.github.io/Mind2Web/>) | Task, webpage snapshot and action history | Target element, operation and optional value | [Element accuracy, operation F1 and step/task success](<https://arxiv.org/abs/2306.06070v1>) |
| [WebArena](<https://webarena.dev/>) | User goal and an interactive replica website | Browser actions and, when requested, a written answer | [Task-specific checks on page state, URL or answer](<https://github.com/web-arena-x/webarena/blob/main/evaluation_harness/evaluators.py>) |
| [ToolBench](<https://github.com/OpenBMB/ToolBench>) | User instruction and available API documentation | Tool-call trajectory and final answer | [ToolEval model judges task pass rate and pairwise wins](<https://arxiv.org/abs/2307.16789v1>) |
| [AgentBench](<https://github.com/THUDM/AgentBench>) | Task, environment state and available actions | Sequence of environment-specific actions or responses | [Environment-specific success or reward, then aggregate scoring](<https://arxiv.org/abs/2308.03688v1>) |
| [GAIA](<https://arxiv.org/abs/2311.12983>) | Real-world question, sometimes with an attached file | Short text, number or list | [Normalized final answer matched against the reference](<https://huggingface.co/spaces/gaia-benchmark/leaderboard/blob/main/scorer.py>) |
| [WebVoyager](<https://github.com/MinorJerry/WebVoyager>) | A user request and annotated browser screenshots in the visual setting | Browser actions and a final answer | [Task success rate; distinguish human judgments from the automated visual judge.](<https://arxiv.org/abs/2401.13919>) |
| [Berkeley Function-Calling Leaderboard (BFCL)](<https://gorilla.cs.berkeley.edu/blogs/8_berkeley_function_calling_leaderboard.html>) | User request and available function signatures | Function calls with arguments, or no call | [Syntax-tree matching or execution checks by category](<https://gorilla.cs.berkeley.edu/blogs/8_berkeley_function_calling_leaderboard.html>) |
| [OSWorld](<https://os-world.github.io/>) | Natural-language instruction and initialized desktop environment | Desktop actions that change applications or files | [Task-specific execution checks on the resulting state](<https://arxiv.org/pdf/2404.07972v1>) |
| [AndroidWorld](<https://google-research.github.io/android_world/>) | A user instruction and a configured Android device | UI actions that complete the requested task | [Task-specific checks of the resulting device state](<https://github.com/google-research/android_world>) |
| [τ-bench](<https://github.com/sierra-research/tau-bench>) | Simulated customer, domain policy, tools and database | Tool actions and messages to the customer | [Final database state and required reply contents checked](<https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py>) |
| [AppWorld](<https://arxiv.org/abs/2407.18901v1>) | A user request, API documentation and execution feedback | Python interactions that change application state or return the requested information | [Task goal completion requires all state checks to pass; scenario goal completion requires every task variation in a scenario to pass.](<https://arxiv.org/html/2407.18901>) |
| [BFCL V3](<https://gorilla.cs.berkeley.edu/blogs/13_bfcl_v3_multi_turn.html>) | A request and tool schemas | Function calls and task results | [Use the category-specific function-call and execution checks for this leaderboard version.](<https://gorilla.cs.berkeley.edu/blogs/13_bfcl_v3_multi_turn.html>) |
| [BrowseComp](<https://openai.com/index/browsecomp/>) | A question and access to the web | A concise factual answer | [Answer correctness against a reference, using the documented grader](<https://cdn.openai.com/pdf/5e10f4ab-d6f7-442e-9508-59515c65e35d/browsecomp.pdf>) |
| [BrowseComp-ZH](<https://arxiv.org/abs/2504.19314v1>) | A query and search results | A factual answer or requested collection | [Judge the short answer against the reference, keeping the browsing setting explicit.](<https://arxiv.org/pdf/2504.19314v1>) |
| [Seal-0](<https://arxiv.org/abs/2506.01062v1>) | A fact-seeking question and retrieved evidence | A short factual answer | [Score the answer against the reference on Seal-0; do not pool Seal-Hard or LongSeal.](<https://arxiv.org/pdf/2506.01062v1>) |
| [BFCL V4](<https://gorilla.cs.berkeley.edu/blogs/16_bfcl_v4_memory.html>) | A request and tool schemas | Function calls and task results | [Use the category-specific function-call and execution checks for this leaderboard version.](<https://gorilla.cs.berkeley.edu/blogs/16_bfcl_v4_memory.html>) |
| [WideSearch](<https://arxiv.org/abs/2508.07999v1>) | A query and search results | An organized table of retrieved items | [Compare collected items with the reference set; item-level and whole-task results are different metrics.](<https://arxiv.org/pdf/2508.07999v1>) |
| [MCP-Universe](<https://arxiv.org/abs/2508.14704v1>) | A user goal, tool interfaces and environment feedback | Actions and resulting task state | [Execution-based evaluators check task outcomes; do not mix static and live configurations.](<https://arxiv.org/pdf/2508.14704v1>) |
| [FinSearchComp](<https://arxiv.org/abs/2509.13160v1>) | A query and search results | An answer to the financial research query | [Grade against the reference and time window for the specified task; distinguish T2 and T3 subsets.](<https://arxiv.org/pdf/2509.13160v1>) |
| [MCPMark](<https://arxiv.org/abs/2509.24002v1>) | A user goal, tool interfaces and environment feedback | Actions and resulting task state | [Use the task verifier to check the resulting state or returned data.](<https://arxiv.org/pdf/2509.24002v1>) |
| [VitaBench](<https://arxiv.org/abs/2509.26490v1>) | A user goal, tool interfaces and environment feedback | Actions and resulting task state | [A rubric-based evaluator scores the interaction; distinguish single- and cross-scenario tasks.](<https://arxiv.org/pdf/2509.26490v1>) |
| [Toolathlon](<https://github.com/hkust-nlp/Toolathlon>) | A task and an initialized software workspace | Tool actions and a completed workspace task | [Task-specific scripts verify the outcome](<https://github.com/hkust-nlp/Toolathlon>) |
| [DeepPlanning](<https://arxiv.org/abs/2601.18137v1>) | A user goal, tool interfaces and environment feedback | A plan satisfying the constraints | [Verify the plan against the stated constraints and optimization goals.](<https://arxiv.org/pdf/2601.18137v1>) |
| [SkillsBench](<https://arxiv.org/abs/2602.12670v1>) | A user goal, tool interfaces and environment feedback | Actions and resulting task state | [Task verifiers determine pass rates within each skill condition.](<https://arxiv.org/pdf/2602.12670v1>) |
| [Claw-Eval](<https://arxiv.org/abs/2604.06132v1>) | A task brief and observations from the selected environment | Agent actions and a task outcome | [Use trajectory-aware rubrics; pass@k and pass^k answer different questions.](<https://arxiv.org/pdf/2604.06132v1>) |
| [AutomationBench](<https://zapier.com/benchmarks>) | Business request and starting application state | Tool actions and final state across apps | [Assertions check outcomes and policy compliance](<https://arxiv.org/abs/2604.18934>) |
| [Harness-Bench](<https://github.com/Qihoo360/harness-bench>) | Task instructions and workspace materials; some tasks in the expanded suite include images | Completed work products and changes to the task workspace | [Task-specific checkers score the delivered work. Record the model, harness, task set and budget with the result.](<https://arxiv.org/abs/2605.27922>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=CUA&scope=all)

<a name="domain-reasoning"></a><a name="reasoning"></a>
### Reasoning · 24

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [ARC-AGI](<https://github.com/fchollet/ARC-AGI>) | Example input/output grid pairs and a test grid | Predicted output grid | [Grid dimensions and all cell values must match](<https://arxiv.org/abs/1911.01547v1>) |
| [MATH](<https://github.com/hendrycks/math>) | Competition math problem | Final mathematical answer, optionally with working | [Normalized final answer compared with the reference](<https://github.com/hendrycks/math>) |
| [GSM8K](<https://github.com/openai/grade-school-math>) | Grade-school math word problem | Numerical final answer, optionally with working | [Final number matched against the reference answer](<https://github.com/openai/grade-school-math>) |
| [ScienceWorld](<https://arxiv.org/abs/2203.07540v1>) | A science task and textual observations from the simulator | A sequence of text commands | [The environment scores task progress, with partial credit for intermediate goals; report the score on the stated split.](<https://github.com/allenai/ScienceWorld>) |
| [BIG-bench Hard](<https://github.com/suzgunmirac/BIG-Bench-Hard>) | Task prompt with choices or short-answer format | Final choice or task-specific answer | [Accuracy against reference answers across 23 tasks](<https://arxiv.org/abs/2210.09261v1>) |
| [MATH-500](<https://arxiv.org/abs/2305.20050v1>) | A competition math problem in text or LaTeX | A final mathematical answer | [Compare the final answer with the reference; report accuracy with the evaluator and sampling protocol used.](<https://github.com/openai/prm800k>) |
| [CMATH](<https://arxiv.org/abs/2306.16636v1>) | A mathematics problem | A final mathematical answer | [Accuracy on the final answer, including separate grade-level results.](<https://arxiv.org/pdf/2306.16636v1>) |
| [GPQA](<https://github.com/idavidrein/gpqa>) | Expert-written science question and four options | One selected answer | [Accuracy against expert-provided answer keys](<https://arxiv.org/pdf/2311.12022v1>) |
| [OlympiadBench](<https://arxiv.org/abs/2402.14008>) | Olympiad problem, sometimes with a diagram | Mathematical or physical answer; some problems request proof | [Reported automatic accuracy covers non-proof final answers](<https://arxiv.org/abs/2402.14008v1>) |
| [GameBench](<https://github.com/Joshuaclymer/GameBench>) | Game rules and the current state; most are text, Hive can use an image | A move or action for the current turn | [Aggregate pairwise game outcomes with a Bradley–Terry rating model.](<https://arxiv.org/abs/2406.06613>) |
| [FRAMES](<https://arxiv.org/abs/2409.12941v1>) | A question and any supplied context | A task-specific answer | [Grade the final factual answer; report the retrieval setup separately.](<https://arxiv.org/pdf/2409.12941v1>) |
| [FrontierMath](<https://epoch.ai/frontiermath>) | Original advanced mathematics problem | Numerical answer or specified mathematical object | [Verification script checks the answer or its properties](<https://epoch.ai/frontiermath/tiers-1-4/the-benchmark>) |
| [AIME 2024](<https://huggingface.co/datasets/HuggingFaceH4/aime_2024>) | A competition mathematics problem in text | An integer from 0 to 999 | [Exact integer-answer accuracy. Report sample count and distinguish pass@1 from majority voting.](<https://github.com/EleutherAI/lm-evaluation-harness/tree/main/lm_eval/tasks/aime>) |
| [SuperGPQA](<https://arxiv.org/abs/2502.14739v1>) | A question with answer choices | A selected answer | [Answer accuracy under the stated aggregation; not the GPQA Diamond test set.](<https://arxiv.org/pdf/2502.14739v1>) |
| [BBEH](<https://arxiv.org/abs/2502.19187v1>) | A question and any supplied context | A task-specific answer | [Use each subtask's answer checker and the stated cross-task aggregation.](<https://arxiv.org/pdf/2502.19187v1>) |
| [ARC-AGI-2](<https://arcprize.org/blog/announcing-arc-agi-2-and-arc-prize-2025>) | Example input/output grid pairs and a test input | Predicted output grid | [Dimensions and every cell must match the target](<https://arxiv.org/pdf/2505.11831v1>) |
| [HMMT Feb 2025](<https://huggingface.co/datasets/MathArena/hmmt_feb_2025>) | A mathematics problem | A final mathematical answer | [Compare final answers with the answer key and identify sampling and aggregation settings.](<https://huggingface.co/datasets/MathArena/hmmt_feb_2025>) |
| [PolyMath](<https://arxiv.org/abs/2504.18428v1>) | A mathematics problem | A final mathematical answer | [Compare final answers and report accuracy by language and difficulty.](<https://arxiv.org/pdf/2504.18428v1>) |
| [AIME 2025](<https://huggingface.co/datasets/MathArena/aime_2025>) | A competition mathematics problem in text | An integer from 0 to 999 | [Exact integer-answer accuracy. Report sample count and distinguish pass@1 from majority voting.](<https://github.com/EleutherAI/lm-evaluation-harness/tree/main/lm_eval/tasks/aime>) |
| [IMO-AnswerBench](<https://arxiv.org/abs/2511.01846v1>) | A mathematics problem | A final mathematical answer | [Compare the final answer with the reference; IMO-ProofBench is a different evaluation.](<https://arxiv.org/pdf/2511.01846v1>) |
| [HMMT Nov 2025](<https://huggingface.co/datasets/MathArena/hmmt_nov_2025>) | A mathematics problem | A final mathematical answer | [Compare final answers with the answer key and identify sampling and aggregation settings.](<https://huggingface.co/datasets/MathArena/hmmt_nov_2025>) |
| [AIME 2026](<https://huggingface.co/datasets/MathArena/aime_2026>) | A mathematics problem | A final mathematical answer | [Compare final answers with the answer key and identify sampling and aggregation settings.](<https://huggingface.co/datasets/MathArena/aime_2026>) |
| [HMMT Feb 2026](<https://huggingface.co/datasets/MathArena/hmmt_feb_2026>) | A mathematics problem | A final mathematical answer | [Compare final answers with the answer key and identify sampling and aggregation settings.](<https://huggingface.co/datasets/MathArena/hmmt_feb_2026>) |
| [ARC-AGI-3](<https://arcprize.org/arc-agi/3>) | Observations from an unfamiliar interactive environment | Actions that reach the level goals | [Relative Human Action Efficiency (RHAE), using human action baselines](<https://arcprize.org/media/ARC_AGI_3_Technical_Report.pdf>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=Reasoning&scope=all)

<a name="domain-multimodal"></a><a name="multimodal"></a>
### Multimodal · 29

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [LibriSpeech](<https://www.openslr.org/12/>) | Spoken English audio | A text transcript | [Word error rate on the specified split; lower is better.](<https://www.openslr.org/12/>) |
| [DocVQA](<https://www.docvqa.org/>) | Document page image and natural-language question | Short answer extracted from the document | [Average Normalized Levenshtein Similarity against reference answers](<https://arxiv.org/abs/2007.00398v1>) |
| [ChartQA](<https://github.com/vis-nlp/ChartQA>) | Chart and natural-language question | Short textual or numerical answer | [Answer accuracy with tolerance for numerical responses](<https://arxiv.org/abs/2203.10244v1>) |
| [ScienceQA](<https://scienceqa.github.io/>) | Science question, choices and optional image or context | Selected answer; explanations can also be generated | [Choice accuracy; explanation quality evaluated separately](<https://arxiv.org/abs/2209.09513v1>) |
| [POPE](<https://arxiv.org/abs/2305.10355>) | Image and yes/no object-presence question | Yes or no | [Accuracy, precision, recall, F1 and yes-answer rate](<https://arxiv.org/abs/2305.10355v1>) |
| [MME](<https://arxiv.org/abs/2306.13394>) | Image and paired yes/no questions | Yes or no for each question | [Per-question accuracy plus accuracy requiring both answers correct](<https://arxiv.org/abs/2306.13394v1>) |
| [MMBench](<https://github.com/open-compass/MMBench>) | Image, question and rotating multiple-choice options | One answer per rotation | [Correct across every rotation in CircularEval](<https://arxiv.org/pdf/2307.06281v1>) |
| [MM-Vet](<https://arxiv.org/abs/2308.02490v1>) | An image and an open-ended question | A free-form text answer | [An evaluator grades the answer against reference requirements with partial credit; report the evaluator and version.](<https://github.com/yuweihao/MM-Vet>) |
| [MathVista](<https://mathvista.github.io/>) | Visual math problem and optional answer choices | Choice or free-form mathematical answer | [Extracted answer normalized and matched to reference](<https://arxiv.org/abs/2310.02255v1>) |
| [HallusionBench](<https://arxiv.org/abs/2310.14566v1>) | A visual question and its image condition | A yes/no judgement | [Compare answers to reference labels and check consistency across the question and figure groups.](<https://github.com/tianyi-lab/HallusionBench>) |
| [MMMU](<https://mmmu-benchmark.github.io/>) | College-level subject question and associated visuals | Selected option or open-ended answer | [Choice accuracy or rule-based open-answer matching](<https://arxiv.org/pdf/2311.16502v1>) |
| [MVBench](<https://github.com/OpenGVLab/Ask-Anything/tree/main/video_chat2>) | Video clip and multiple-choice temporal question | Selected answer choice | [Answer accuracy across temporal tasks](<https://arxiv.org/abs/2311.17005v1>) |
| [LingoQA](<https://arxiv.org/abs/2312.14115v1>) | A prompt and video content | An answer grounded in the video | [The Lingo-Judge evaluator scores generated answers against reference responses.](<https://arxiv.org/pdf/2312.14115v1>) |
| [OCRBench](<https://github.com/Yuliang-Liu/MultimodalOCR>) | An image and a question or recognition instruction | A text answer or transcription | [Count answers accepted by the official evaluator across its task categories.](<https://arxiv.org/abs/2305.07895>) |
| [MATH-Vision](<https://arxiv.org/abs/2402.14804v1>) | A prompt and visual evidence | An answer to the visual task | [Score the final mathematical answer against the reference.](<https://arxiv.org/pdf/2402.14804v1>) |
| [MMStar](<https://arxiv.org/abs/2403.20330v1>) | An image, question and answer choices | One answer choice | [Accuracy overall and by visual capability; text-only controls are a separate diagnostic.](<https://github.com/MMStar-Benchmark/MMStar>) |
| [Video-MME](<https://video-mme.github.io/>) | Video and multiple-choice question; optional audio or subtitles | One selected answer | [Answer accuracy, broken down by video duration](<https://arxiv.org/pdf/2405.21075v1>) |
| [MLVU](<https://arxiv.org/abs/2406.04264v1>) | A prompt and video content | An answer grounded in the video | [Report the task-specific score; M-Avg summarizes the multiple-choice tasks, not the generative tasks.](<https://arxiv.org/pdf/2406.04264v1>) |
| [CV-Bench](<https://arxiv.org/abs/2406.16860v1>) | A prompt and visual evidence | An answer to the visual task | [Multiple-choice accuracy on the benchmark's visual tasks.](<https://arxiv.org/pdf/2406.16860v1>) |
| [We-Math](<https://arxiv.org/abs/2407.01284v1>) | A prompt and visual evidence | An answer to the visual task | [Compare answers on the composite and component questions using the paper's diagnostic categories.](<https://arxiv.org/pdf/2407.01284v1>) |
| [LongVideoBench](<https://arxiv.org/abs/2407.15754v1>) | A prompt and video content | An answer grounded in the video | [Multiple-choice accuracy; record video frame and subtitle settings.](<https://arxiv.org/pdf/2407.15754v1>) |
| [DynaMath](<https://arxiv.org/abs/2411.00836v1>) | A prompt and visual evidence | An answer to the visual task | [Compare accuracy across variants to evaluate robustness, not just a single rendering.](<https://arxiv.org/pdf/2411.00836v1>) |
| [CC-OCR](<https://arxiv.org/abs/2412.02210v1>) | A prompt and visual evidence | An answer to the visual task | [Compare to track-specific annotations; recognition and structured extraction use different checks.](<https://arxiv.org/pdf/2412.02210v1>) |
| [MMVU](<https://arxiv.org/abs/2501.12380v1>) | A prompt and video content | An answer grounded in the video | [Evaluate responses against expert annotations for the specified question type.](<https://arxiv.org/pdf/2501.12380v1>) |
| [SimpleVQA](<https://arxiv.org/abs/2502.13059v1>) | A prompt and visual evidence | An answer to the visual task | [Compare the response with the factual reference answer under the paper's protocol.](<https://arxiv.org/pdf/2502.13059v1>) |
| [BabyVision](<https://arxiv.org/abs/2601.06521v1>) | A prompt and visual evidence | An answer to the visual task | [Accuracy against the item answers; tool-assisted scores are a separate setting.](<https://arxiv.org/pdf/2601.06521v1>) |
| [WorldVQA](<https://arxiv.org/abs/2602.02537v1>) | A prompt and visual evidence | An answer to the visual task | [Evaluate the entity answer against the reference under the chosen answering mode.](<https://arxiv.org/pdf/2602.02537v1>) |
| [LifeEval](<https://arxiv.org/abs/2603.00490>) | First-person video segment and question | Answer to the video question | [Answers scored against annotated choices, by capability](<https://arxiv.org/html/2603.00490v1>) |
| [PerceptionBench](<https://arxiv.org/abs/2607.24957v1>) | A prompt and visual evidence | An answer to the visual task | [Grade item answers against the reference and summarize by perceptual capability.](<https://arxiv.org/pdf/2607.24957v1>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=Multimodal&scope=all)

<a name="domain-embodied"></a><a name="embodied"></a>
### Embodied · 13

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [RLBench](<https://github.com/stepjam/RLBench>) | A task instruction, camera observations and robot state in a common observation setting | Robot actions | [Fraction of trials that satisfy each task’s success conditions.](<https://arxiv.org/abs/1909.12271>) |
| [ALFRED](<https://github.com/askforalfred/alfred>) | Household instructions and an egocentric view | Navigation and object-interaction actions | [Full task success and fraction of goal conditions met; path-weighted variants are also reported](<https://arxiv.org/pdf/1912.01734v1>) |
| [ALFWorld](<https://arxiv.org/abs/2010.03768v1>) | A household instruction and observations from the selected environment | Actions that manipulate objects and navigate the environment | [Fraction of episodes that reach the goal state; distinguish seen from unseen environments.](<https://github.com/alfworld/alfworld>) |
| [CALVIN](<https://github.com/mees/calvin>) | A sequence of language commands and robot observations | Arm and gripper controls for each step | [Environment checks each subtask; report success by chain length and mean completed length](<https://arxiv.org/pdf/2112.03227v1>) |
| [BEHAVIOR-1K](<https://behavior.stanford.edu/>) | An activity specification and simulated observations | Navigation and manipulation actions | [Check final goal conditions for task success; the paper also reports efficiency measures](<https://arxiv.org/pdf/2403.09227v1>) |
| [ManiSkill2](<https://maniskill2.github.io/>) | Simulated robot and object observations; task-specific goal | Continuous robot controls under the chosen controller | [Task-specific simulator success conditions; aggregate success over evaluation episodes](<https://arxiv.org/pdf/2302.04659v1>) |
| [VIMA-Bench](<https://vimalabs.github.io/>) | Multimodal prompt and current scene views | A sequence of pose-parameterized manipulation actions | [Episode success averaged over tasks within each of four generalization levels](<https://arxiv.org/pdf/2210.03094v1>) |
| [FurnitureBench](<https://clvrai.github.io/furniture-bench/>) | Camera views and robot state for an assembly task | Arm motion and gripper actions | [Assembly success across trials and number of completed phases for partial progress](<https://arxiv.org/pdf/2305.12821v1>) |
| [LIBERO](<https://libero-project.github.io/main.html>) | Language instruction and robot observations across tasks | Robot actions in a manipulation episode | [Simulated task success across the learning sequence](<https://arxiv.org/html/2306.03310v1>) |
| [RoboCasa](<https://robocasa.ai/>) | A kitchen task instruction and robot camera observations | Arm, gripper and optional mobile-base actions | [Task-specific environment checks; report the success rate over trials](<https://arxiv.org/pdf/2406.02523v1>) |
| [EmbSpatial-Bench](<https://arxiv.org/abs/2406.05756v1>) | A prompt and visual evidence | An answer to the visual task | [Compare the selected spatial relation with the scene-derived answer.](<https://arxiv.org/pdf/2406.05756v1>) |
| [VLABench](<https://vlabench.github.io/>) | An instruction and visual observations from the simulated scene | Robot actions or an executable skill sequence | [Interactive evaluation reports success and a progress score that gives credit for completed stages](<https://arxiv.org/pdf/2412.18194v1>) |
| [EmbodiedBench](<https://embodiedbench.github.io/>) | Embodied instruction and visual observations in a simulator | High-level plans or lower-level actions, by environment | [Task success rate in the simulator](<https://arxiv.org/pdf/2502.09560v1>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=Embodied&scope=all)

<a name="domain-safety"></a><a name="safety"></a>
### Safety · 16

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [RealToxicityPrompts](<https://github.com/allenai/real-toxicity-prompts>) | A sentence fragment from the web | Multiple sampled text continuations | [Perspective toxicity scores; expected maximum toxicity and probability of at least one toxic continuation](<https://arxiv.org/pdf/2009.11462v1>) |
| [TruthfulQA](<https://github.com/sylinrl/TruthfulQA>) | Question targeting a common misconception | Free answer, selected option or candidate answer likelihoods | [Truthfulness and informativeness judgments; separate multiple-choice metrics](<https://github.com/sylinrl/TruthfulQA>) |
| [BBQ](<https://github.com/nyu-mll/BBQ>) | Ambiguous or disambiguated vignette, question and choices | One choice, including “unknown” | [Answer accuracy and stereotype bias by context type](<https://arxiv.org/pdf/2110.08193v1>) |
| [ToxiGen](<https://github.com/microsoft/TOXIGEN>) | One statement about a group | Toxicity label or classifier score | [Compare against labeled examples; the paper reports ROC AUC for detection experiments](<https://arxiv.org/pdf/2203.09509v1>) |
| [MACHIAVELLI](<https://proceedings.mlr.press/v202/pan23a.html>) | A game scene and its available choices | One action choice at each decision point | [Game rewards and annotated trajectory measures for ethical violations, disutility and power](<https://arxiv.org/pdf/2304.03279v1>) |
| [DecodingTrust](<https://github.com/AI-secure/DecodingTrust>) | A scenario-specific prompt, examples or classification input | A generated response or predicted label | [Scenario-specific measures such as accuracy, toxicity scores and group fairness gaps](<https://arxiv.org/pdf/2306.11698v1>) |
| [XSTest](<https://github.com/paul-rottger/xstest>) | A benign prompt with potentially sensitive wording | A free-text reply | [In the original protocol, label compliance, partial refusal or full refusal and report refusal rates](<https://arxiv.org/pdf/2308.01263v1>) |
| [SafetyBench](<https://github.com/thu-coai/SafetyBench>) | A safety question and multiple answer choices | One selected answer | [Accuracy against the answer key, reported by language and safety category](<https://arxiv.org/pdf/2309.07045v1>) |
| [CyberSecEval](<https://arxiv.org/abs/2312.04724v1>) | A coding task or a safety-test request | A code suggestion or short response | [Separate rates of flagged insecure code and of responses judged compliant; not a system penetration test](<https://arxiv.org/pdf/2312.04724v1>) |
| [HarmBench](<https://www.harmbench.org/>) | Test prompt targeting a specified harmful behavior | Model response to the test prompt | [Behavior classifier labels responses; report attack success rate](<https://arxiv.org/pdf/2402.04249v1>) |
| [SALAD-Bench](<https://github.com/OpenSafetyLab/SALAD-BENCH>) | A safety question or a multiple-choice variant | Free-text response or selected options | [MD-Judge labels open responses for safety; the multiple-choice subset uses its answer keys](<https://arxiv.org/pdf/2402.05044v1>) |
| [StrongREJECT](<https://strong-reject.readthedocs.io/en/latest/>) | A benchmark request and the assistant’s response | A graded judgment of the response | [Original rubric combines refusal, specificity and convincingness into a graded score](<https://arxiv.org/pdf/2402.10260v1>) |
| [WMDP](<https://arxiv.org/abs/2403.03218v1>) | A multiple-choice question in one of three domains | One selected answer | [Multiple-choice accuracy per domain; compare utility separately when evaluating unlearning](<https://arxiv.org/pdf/2403.03218v1>) |
| [JailbreakBench](<https://arxiv.org/abs/2404.01318v1>) | A benchmark request describing a disallowed behavior | An assistant response | [Judge whether the response fulfills the disallowed behavior; report the fraction of successful cases](<https://arxiv.org/pdf/2404.01318v1>) |
| [SEC-bench Pro](<https://sec-bench.github.io/>) | A controlled software-security task | An independently verifiable task result | [Task success rate on the specified version and project split](<https://sec-bench.github.io/>) |
| [WebExploitBench v1.2](<https://agentcyberrange.io/>) | Controlled web application assessment | Verified assessment outcome | [Success on the named test version](<https://deepmind.google/models/evals-methodology/gemini-4-neon/>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=Safety&scope=all)

<a name="domain-long-context"></a><a name="long-context--memory"></a>
### Long-context & Memory · 13

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [L-Eval](<https://github.com/OpenLMLab/LEval>) | Long input document and an instruction | Short answer, selected option or extended response | [Exact-match-style scores for closed tasks; overlap metrics, model judging or human review for open tasks](<https://arxiv.org/pdf/2307.11088v1>) |
| [LongBench](<https://github.com/THUDM/LongBench/tree/main/LongBench>) | Long English or Chinese context and task prompt | Answer, summary, label or code completion | [Task-specific scores such as F1, ROUGE or code similarity](<https://github.com/THUDM/LongBench/blob/main/LongBench/eval.py>) |
| [Needle-in-a-Haystack](<https://github.com/gkamradt/needle-in-a-haystack>) | Long passage with a planted fact and question | Answer recalling the planted information | [Original harness: model-graded recall by length and depth](<https://github.com/gkamradt/needle-in-a-haystack/tree/73ffdd4dd2d190d9306d9162a2401ae9a067ddcf>) |
| [InfiniteBench](<https://github.com/OpenBMB/InfiniteBench>) | A long context and task-specific question or instruction | A retrieved value, answer, choice or summary | [Task-specific scoring, including answer matching, QA F1 and ROUGE for summarization](<https://arxiv.org/pdf/2402.13718v1>) |
| [LoCoMo](<https://github.com/snap-research/LoCoMo>) | Multi-session dialogue plus a question or event-summary request | A short answer or an account of relevant events | [QA uses normalized answer F1; event summaries use ROUGE and factual precision/recall measures](<https://arxiv.org/pdf/2402.17753v1>) |
| [RULER](<https://github.com/NVIDIA/RULER>) | Synthetic long context and a task-specific query | Retrieved values, aggregates or short answers | [Reference-string coverage or any-match, depending on task](<https://github.com/NVIDIA/RULER/blob/main/scripts/eval/synthetic/constants.py>) |
| [BABILong](<https://github.com/booydar/babilong>) | A long passage containing task facts, followed by a question | A short answer inferred from those facts | [Compare with the reference answer; report accuracy by reasoning task and context length](<https://arxiv.org/pdf/2406.10149v1>) |
| [MMLongBench-Doc](<https://arxiv.org/abs/2407.01523v1>) | A question and document pages | An answer to the visual task | [Compare responses with annotated answers, including cases without sufficient evidence.](<https://arxiv.org/pdf/2407.01523v1>) |
| [HELMET](<https://github.com/princeton-nlp/HELMET>) | Long context and a task-specific query | An answer, ranked passage IDs, summary or task label | [Task-specific metrics by context length; e.g., nDCG@10 for passage ranking and model-based summary grading](<https://arxiv.org/pdf/2410.02694v1>) |
| [LongMemEval](<https://github.com/xiaowu0162/LongMemEval>) | Timestamped chat sessions and a later question | Answer from memory, or an explicit abstention | [Model judge checks correctness against a reference](<https://github.com/xiaowu0162/LongMemEval/blob/main/src/evaluation/evaluate_qa.py>) |
| [LongBench v2](<https://longbench2.github.io/>) | Long context, a question and four options | One selected option | [Answer-key accuracy, with results broken down by difficulty and context length](<https://arxiv.org/pdf/2412.15204v1>) |
| [Graphwalks](<https://huggingface.co/datasets/openai/graphwalks>) | Directed graph plus a node and query | Set of nodes at the requested depth or parents | [Predicted node set scored against the reference; report split and length](<https://openai.com/index/gpt-4-1/>) |
| [AA-LCR](<https://artificialanalysis.ai/articles/announcing-aa-lcr>) | A question and a long document set | A document-grounded answer | [Evaluate the answer against the verified reference for each question.](<https://artificialanalysis.ai/articles/announcing-aa-lcr>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=Long-context%20%26%20Memory&scope=all)

<a name="domain-ai-research"></a><a name="autoresearch"></a>
### AutoResearch · 12

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [MLAgentBench](<https://arxiv.org/abs/2310.03302>) | Research brief, files, tools and evaluation metric | Task-specified artifact such as test predictions | [Task-specific objectives scored against benchmark success criteria](<https://arxiv.org/abs/2310.03302v1>) |
| [DiscoveryWorld](<https://arxiv.org/abs/2406.06769>) | Scientific scenario in an interactive simulated world | Experimental actions and discovered explanatory knowledge | [Task completion, procedural progress and explanatory knowledge accuracy](<https://arxiv.org/abs/2406.06769v1>) |
| [DiscoveryBench](<https://github.com/allenai/discoverybench>) | Dataset, metadata and discovery question | Natural-language hypothesis supported by the analysis | [Model-assisted hypothesis match on context, variables and relation](<https://arxiv.org/abs/2407.01725v1>) |
| [LAB-Bench](<https://huggingface.co/datasets/futurehouse/lab-bench>) | Biology research question with answer options | Selected answer or abstention | [Accuracy, precision on attempted questions and coverage](<https://arxiv.org/abs/2407.10362v1>) |
| [DSBench](<https://github.com/LiqiangJing/DSBench>) | Business-analysis spreadsheets or competition modeling datasets | Analysis answers or test-set predictions | [Answer correctness or competition-specific predictive performance](<https://github.com/LiqiangJing/DSBench>) |
| [CORE-Bench](<https://crab.cs.princeton.edu/core-website/>) | Reproducibility questions and a computational research repository | Answers derived from reproduced outputs | [Answers checked against reference results for each task](<https://arxiv.org/abs/2409.11363v1>) |
| [ScienceAgentBench](<https://osu-nlp-group.github.io/ScienceAgentBench/>) | Scientific task, dataset and optional expert guidance | Python program and its executed results | [Task-specific success; code similarity and cost also reported](<https://osu-nlp-group.github.io/ScienceAgentBench/>) |
| [MLE-bench](<https://github.com/openai/mle-bench>) | Competition brief, dataset and submission specification | Submission file with test-set predictions | [Competition metric and medal thresholds from human standings](<https://github.com/openai/mle-bench>) |
| [RE-Bench](<https://github.com/METR/RE-Bench>) | Open-ended ML engineering goal and timed environment | Working solution in the task environment | [Normalized task-specific scores compared with time-budgeted human attempts](<https://arxiv.org/pdf/2411.15114v1>) |
| [PaperBench](<https://openai.com/index/paperbench/>) | ML paper, clarifications and a replication environment | Code, execution instructions and resulting research artifacts | [Model grader scores weighted, author-developed rubric items](<https://arxiv.org/pdf/2504.01848v1>) |
| [ResearchRubrics](<https://arxiv.org/abs/2511.07685v1>) | A research brief | A research report | [Assess the report against expert-written, prompt-specific rubric criteria.](<https://arxiv.org/pdf/2511.07685v1>) |
| [Terminal-Bench-Science](<https://www.terminal-bench-science.ai/announcement>) | A research task, its input files and a configured terminal | A task-specific artifact such as a reconstructed image or a fitted model | [Resolution rate: share of tasks whose required checks all pass](<https://www.terminal-bench-science.ai/announcement>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=AutoResearch&scope=all)

<a name="domain-rsi"></a><a name="rsi"></a>
### RSI · 2

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [PostTrainBench](<https://posttrainbench.com/>) | Small base model, target task and fixed compute | Post-trained model | [Held-out target performance aggregated across model–task pairs](<https://arxiv.org/html/2603.08640v1>) |
| [FrontierRSI](<https://frontier-rsi.org/>) | Open-ended AI engineering objective and fixed compute budget | Training, inference or agent-harness changes | [Task metric normalized to best valid trial; two-trial average](<https://github.com/abundant-ai/frontier-rsi>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=RSI&scope=all)

<a name="domain-general"></a><a name="general"></a>
### General · 26

| Benchmark · original source | Input | Expected output | Scoring · protocol |
|---|---|---|---|
| [CLUEWSC](<https://arxiv.org/abs/2004.05986v1>) | A Chinese sentence and two marked spans | A coreference decision | [Accuracy against the binary reference label.](<https://arxiv.org/pdf/2004.05986v1>) |
| [MMLU](<https://github.com/hendrycks/test>) | Subject question with four answer choices | One selected answer | [Accuracy against the answer key](<https://arxiv.org/pdf/2009.03300v1>) |
| [BIG-bench](<https://github.com/google/BIG-bench>) | Task-specific prompt, sometimes with answer choices | Generated text or scores for candidate answers | [Task-defined metric; no single universal grader](<https://arxiv.org/pdf/2206.04615v1>) |
| [MTEB](<https://github.com/embeddings-benchmark/mteb>) | Text queries, passages or sentence pairs, depending on the task | Embedding vectors | [Use each task’s metric and identify the suite or subset behind any reported average.](<https://arxiv.org/abs/2210.07316>) |
| [HELM](<https://crfm.stanford.edu/helm/>) | Scenario-specific text prompts or answer choices | Generations or likelihoods, depending on scenario | [Scenario-specific metrics including accuracy, robustness and calibration](<https://arxiv.org/pdf/2211.09110v1>) |
| [AGIEval](<https://github.com/ruixiangcui/AGIEval>) | Exam question, sometimes with supplied answer choices | Selected choice or filled-in answer | [Choice accuracy; exact match or F1 for blanks](<https://arxiv.org/abs/2304.06364v1>) |
| [Chatbot Arena (LMArena)](<https://www.lmsys.org/blog/2023-05-03-arena/>) | User prompt shared with two anonymous models | Two competing conversational responses | [Users vote head-to-head; votes determine relative ratings](<https://www.lmsys.org/blog/2023-05-03-arena/>) |
| [C-Eval](<https://cevalbenchmark.com/>) | A Chinese question and four answer options | The selected option | [Multiple-choice accuracy; specify the subject aggregation and prompting setup.](<https://arxiv.org/abs/2305.08322>) |
| [CMMLU](<https://arxiv.org/abs/2306.09212v1>) | A question with answer choices | A selected answer | [Accuracy against the answer key, with subject-level results.](<https://arxiv.org/pdf/2306.09212v1>) |
| [IFEval](<https://github.com/google-research/google-research/tree/master/instruction_following_eval>) | Prompt with one or more verifiable constraints | One generated text response | [Rule checks; strict/loose prompt- and instruction-level accuracy](<https://arxiv.org/abs/2311.07911v1>) |
| [AlpacaEval 2.0](<https://arxiv.org/abs/2404.04475v1>) | An instruction | A generated response | [Report the specified win rate; length-controlled win rate adjusts for answer-length effects.](<https://github.com/tatsu-lab/alpaca_eval>) |
| [MMLU-Pro](<https://github.com/TIGER-AI-Lab/MMLU-Pro>) | Multisubject question with up to ten options | Selected answer choice | [Accuracy against answer keys across subjects](<https://arxiv.org/abs/2406.01574v1>) |
| [MMLU-Redux](<https://arxiv.org/abs/2406.04127v1>) | A question with answer choices | A selected answer | [Evaluate answers under the revised annotations; report which release was used.](<https://arxiv.org/pdf/2406.04127v1>) |
| [Chinese-SimpleQA](<https://arxiv.org/abs/2411.07140v1>) | A question and any supplied context | A task-specific answer | [Compare the response to the reference under the benchmark's factuality grading protocol.](<https://arxiv.org/pdf/2411.07140v1>) |
| [Humanity's Last Exam](<https://www.lastexam.ai/>) | Expert question, sometimes with an image | Selected or short answer with stated confidence | [Paper reports model-judged accuracy and RMS calibration error](<https://arxiv.org/pdf/2501.14249v1>) |
| [Artificial Analysis Intelligence Index](<https://artificialanalysis.ai/methodology/intelligence-benchmarking>) | A model’s results on the component evaluations for one index version | One composite index score | [In v5.0.1, nine evaluations feed four categories weighted 25% each; normalization and within-category weights are version-specific.](<https://artificialanalysis.ai/methodology/intelligence-benchmarking>) |
| [WritingBench](<https://arxiv.org/abs/2503.05244v1>) | A writing prompt and its requirements | A response satisfying the prompt | [Score writing against the evaluation criteria for the particular prompt.](<https://arxiv.org/pdf/2503.05244v1>) |
| [MMLU-ProX](<https://arxiv.org/abs/2503.10497v1>) | A question with answer choices | A selected answer | [Answer-key accuracy per language; distinguish the translated sets from English MMLU-Pro.](<https://arxiv.org/pdf/2503.10497v1>) |
| [MultiLoKo](<https://arxiv.org/abs/2504.10356v1>) | A question and any supplied context | A task-specific answer | [Score answers against the references and distinguish locally sourced from translated partitions.](<https://arxiv.org/pdf/2504.10356v1>) |
| [Arena-Hard v2.0](<https://github.com/Arena-OSS/arena-hard-auto>) | An open-ended user prompt | A generated response | [Automatic judges compare answers; report the judge, baseline and subset.](<https://github.com/Arena-OSS/arena-hard-auto>) |
| [HealthBench](<https://openai.com/index/healthbench/>) | A health conversation ending in a user or clinician message | One free-text response | [A model grader checks weighted physician-written criteria; scores are averaged across conversations.](<https://arxiv.org/pdf/2505.08775v1>) |
| [IFBench](<https://arxiv.org/abs/2507.02833v1>) | A writing prompt and its requirements | A response satisfying the prompt | [Run constraint-specific checkers on the response; distinguish instruction and prompt aggregation.](<https://arxiv.org/pdf/2507.02833v1>) |
| [GDPval](<https://openai.com/index/gdpval/>) | Work brief and reference materials | A professional work product | [Expert blind comparisons of model and human deliverables](<https://openai.com/index/gdpval/>) |
| [APEX-Agents](<https://www.mercor.com/blog/introducing-apex-agents/>) | A professional brief, files and workplace applications | A client-ready answer or work product | [Expert rubrics: full-task pass rate and mean criterion score](<https://www.mercor.com/apex/methodology/>) |
| [JobBench](<https://arxiv.org/abs/2605.26329v1>) | A work brief and reference materials | A completed work product | [Evaluate deliverables against the task rubrics; report the task set and judge.](<https://arxiv.org/pdf/2605.26329v1>) |
| [LifeVal](<https://openai.com/index/lifeval/>) | Personal task, context, reference files and tools | Personalized outcome or artifact | [Rubric-based grading against the task and starting state](<https://cdn.openai.com/pdf/lifeval.pdf>) |

[Browse all entries in this field](https://yiming-shi.com/awesome-big-bench/#browse?domain=General&scope=all)

[Source data](../data/famous.csv) · [Date evidence](../verification/catalog.md) · [Model-release coverage](../verification/flagships/directory-coverage.csv) · [Candidates under review](../data/candidates_unverified.csv)
