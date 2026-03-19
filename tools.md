# AutoData 工具清单

本文档记录AutoData Agent集成的所有数据处理工具。

## 目录

- [综合分布式流水线](#综合分布式流水线)
- [视觉与图文预处理](#视觉与图文预处理)
- [质量审计与高维去重](#质量审计与高维去重)
- [视频场景与安全清洗](#视频场景与安全清洗)
- [音频信号与时序对齐](#音频信号与时序对齐)
- [对齐度量与评估系统](#对齐度量与评估系统)
- [标注生态与主动学习](#标注生态与主动学习)

---

## 综合分布式流水线

| 工具名称 | 描述 | GitHub |
|---------|------|--------|
| **Data-Juicer** | 提供200多种算子，支持云原生分布式多模态数据清洗、去重，并首创"数据-模型协同开发沙箱" | [datajuicer/data-juicer](https://github.com/datajuicer/data-juicer) |
| **NeMo Curator** | 深度集成GPU加速技术(RAPIDS)，支持处理PB级文本、图像、视频和音频的极速模糊去重与质量过滤 | [NVIDIA/NeMo-Curator](https://github.com/NVIDIA/NeMo-Curator) |
| **Data-Prep-Kit** | IBM开源的企业级合规处理工具，提供自动化PII隐私信息过滤，原生支持大规模Parquet格式数据 | [data-prep-kit/data-prep-kit](https://github.com/data-prep-kit/data-prep-kit) |
| **DataFlow** | 引入智能体编排(Agentic Workflows)动态生成清洗逻辑，极度适用于多源PDF到复杂视觉QA的结构化转换 | [OpenDCAI/DataFlow](https://github.com/OpenDCAI/DataFlow) |
| **ms-swift** | 魔搭(ModelScope)社区的对齐全链路框架，内置150多套数据集预处理管道，支持多模态人类偏好微调 | [modelscope/ms-swift](https://github.com/modelscope/ms-swift) |
| **Easy Dataset** | 轻量级智能文档构建工具，可利用LLM接口将PDF/Word智能分块并自动生成单轮与多轮QA问答集 | [ConardLi/easy-dataset](https://github.com/ConardLi/easy-dataset) |

---

## 视觉与图文预处理

| 工具名称 | 描述 | GitHub |
|---------|------|--------|
| **MinerU** | 打破常规规则引擎，采用混合VLM架构高保真提取复杂PDF文档，可自动保留阅读顺序并解析复杂公式与表格 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) |
| **img2dataset** | 高并发的网络图像抓取底座，自动执行尺寸缩放并将数据打包为极低I/O延迟的WebDataset格式文件 | [rom1504/img2dataset](https://github.com/rom1504/img2dataset) |

---

## 质量审计与高维去重

| 工具名称 | 描述 | GitHub |
|---------|------|--------|
| **CleanVision** | 自动化审计图像数据集底层的物理病态特征，极速检测模糊、极度曝光、异常尺寸及低信息熵冗余样本 | [cleanlab/cleanvision](https://github.com/cleanlab/cleanvision) |
| **Cleanlab** | 框架无关的自动化置信学习系统，通过预测概率分布自动发掘并修正跨模态数据集中的标注错误及异常值 | [cleanlab/cleanlab](https://github.com/cleanlab/cleanlab) |
| **SemDeDup** | 基于模型提取高维特征嵌入进行相似度聚类，有效剔除像素不同但语义表达高度冗余的密集样本群 | [facebookresearch/SemDeDup](https://github.com/facebookresearch/SemDeDup) |

---

## 视频场景与安全清洗

| 工具名称 | 描述 | GitHub |
|---------|------|--------|
| **PySceneDetect** | 利用内容感知算法对比帧间特征，精准检测视频中的快速剪辑与淡入淡出，实现长视频的语义切分与降维 | [Breakthrough/PySceneDetect](https://github.com/Breakthrough/PySceneDetect) |
| **FastVideo** | 面向最新视频大模型(DiTs)微调优化的端到端预处理系统，支持分布式序列并行以突破算力显存瓶颈 | [hao-ai-lab/FastVideo](https://github.com/hao-ai-lab/FastVideo) |
| **video-text-remover** | 基于深度学习的视觉遮罩修复管道，用于自动检测并擦除视频素材中硬编码的广告水印和滚动字幕 | [hjunior29/video-text-remover](https://github.com/hjunior29/video-text-remover) |
| **profanity-filter** | 结合FFmpeg实现关键帧毫秒级切割，自动剔除包含违规言辞的视听片段并无缝融合剩余音轨 | [adeel-raza/profanity-filter](https://github.com/adeel-raza/profanity-filter) |

---

## 音频信号与时序对齐

| 工具名称 | 描述 | GitHub |
|---------|------|--------|
| **librosa** | 提供音频基础物理信号转换底座，涵盖重采样、短时傅里叶变换、梅尔频谱及恒Q变换特征提取 | [librosa/librosa](https://github.com/librosa/librosa) |
| **ASR-datasets-cleaner** | 嵌入语种识别系统自动剔除外语混杂音频，并对配套的正字法转录文本进行深度的异常字符正规化清洗 | [egorsmkv/asr-datasets-cleaner](https://github.com/egorsmkv/asr-datasets-cleaner) |
| **Dingo** | 自动化音频抓取与多维度客观质量管线，集成PESQ等算法过滤劣质或难以识别的病态语音素材 | [MigoXLab/dingo](https://github.com/MigoXLab/dingo) |
| **WhisperX** | 串联VAD边界侦测与强制对齐技术，彻底消除大模型的文本幻觉，并生成区分说话人身份的词级时间戳 | [m-bain/whisperX](https://github.com/m-bain/whisperX) |
| **Bournemouth Forced Aligner (BFA)** | 高效的多语种音素级强制对齐平台，创新引入标点静音锚点机制，完美契合毫秒级发音韵律(TTS)微调 | [tabahi/bournemouth-forced-aligner](https://github.com/tabahi/bournemouth-forced-aligner) |
| **Aeneas** | 轻量级动态时间规整(DTW)工具，能够快速实现篇章级或句子级长音频(如有声读物)的自动化时序映射 | [readbeyond/aeneas](https://github.com/readbeyond/aeneas) |

---

## 对齐度量与评估系统

| 工具名称 | 描述 | GitHub |
|---------|------|--------|
| **TemporalAlignNet** | 无监督的自适应视频时序对齐网络，专门校验视频伴随文本是否真实描述了画面动作并提取对应片段 | [TengdaHan/TemporalAlignNet](https://github.com/TengdaHan/TemporalAlignNet) |
| **Align-Anything** | 支持跨文本、图像、音视频任意复合模态数据的对齐与重构，提供从指令微调到RLHF的数据标准化基建 | [PKU-Alignment/align-anything](https://github.com/PKU-Alignment/align-anything) |
| **VQAScore** | 集成逾20种先进VLM，将传统对齐评估转化为视觉问答测试，对生成内容的复杂组合语义进行高保真打分 | [linzhiqiu/t2v_metrics](https://github.com/linzhiqiu/t2v_metrics) |

---

## 标注生态与主动学习

| 工具名称 | 描述 | GitHub |
|---------|------|--------|
| **CVAT** | 工业级标注系统标杆，集成无服务器函数架构，允许将各类深度学习模型注册为后台自动标注代理 | [cvat-ai/cvat](https://github.com/cvat-ai/cvat) |
| **X-AnyLabeling** | 融合100多种前沿视觉与大语言模型权重的统一平台，支持直接生成、清洗并导出VQA与指令微调对话语料 | [CVHub520/X-AnyLabeling](https://github.com/CVHub520/X-AnyLabeling) |
| **Label Studio** | 兼具极强扩展性的多模态标注器，原生支持动态挂载模型实现基于最高信息熵的主动学习样本挖掘 | [HumanSignal/label-studio](https://github.com/HumanSignal/label-studio) |
| **Grounded-SAM-2** | 彻底无需人工参与的神经符号零样本标注管线，由文本标签驱动生成精准的视频目标实例级多边形掩码 | [IDEA-Research/Grounded-SAM-2](https://github.com/IDEA-Research/Grounded-SAM-2) |
| **Florence-2** | 大语言模型驱动的数据重构引擎，仅凭提示词即可逆向清洗海量噪声图像，自动生成精确OCR与高价值配文 | [microsoft/Florence-2](https://github.com/microsoft/Florence-2) |
| **FiftyOne** | 基于高维Embeddings空间的非结构化数据集管控平台，支持极复杂的自然语言语义搜索与异常长尾样本捕捉 | [voxel51/fiftyone](https://github.com/voxel51/fiftyone) |

---

## 工具分类统计

| 分类 | 工具数量 |
|------|----------|
| 综合分布式流水线 | 6 |
| 视觉与图文预处理 | 2 |
| 质量审计与高维去重 | 3 |
| 视频场景与安全清洗 | 4 |
| 音频信号与时序对齐 | 6 |
| 对齐度量与评估系统 | 3 |
| 标注生态与主动学习 | 6 |
| **总计** | **30** |

---

## 使用说明

在AutoData Agent中，你可以通过自然语言描述你的数据处理需求，Agent会自动推荐合适的工具并协助你完成处理任务。

示例：
- "帮我清洗视频数据，去除重复帧"
- "用MinerU解析这个PDF文档"
- "检测这批图片的质量"
- "把音频转成文字并对齐时间戳"
