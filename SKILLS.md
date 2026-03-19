# AutoData Skills

本文档记录AutoData Agent集成的所有Skills（对应开源数据处理工具）。

---

## 综合分布式流水线 (6)

| Skill | 描述 | 触发词 |
|-------|------|--------|
| [data-juicer](data-juicer/) | 多模态数据清洗与去重，200+算子 | 数据清洗, 数据去重, 分布式 |
| [nemo-curator](nemo-curator/) | GPU加速PB级数据处理 | GPU加速, RAPIDS, 模糊去重 |
| [data-prep-kit](data-prep-kit/) | IBM企业级PII隐私过滤 | PII过滤, 隐私保护 |
| [dataflow](dataflow/) | Agentic Workflows智能编排 | Agent工作流, PDF结构化 |
| [ms-swift](ms-swift/) | 对齐全链路框架，150+预处理管道 | 对齐微调, 人类偏好 |
| [easy-dataset](easy-dataset/) | LLM智能文档QA生成 | 文档QA, 问答生成 |

---

## 视觉与图文预处理 (2)

| Skill | 描述 | 触发词 |
|-------|------|--------|
| [mineru](mineru/) | PDF高保真提取，VLM架构 | PDF提取, 表格解析, 公式识别 |
| [img2dataset](img2dataset/) | 高并发网络图像抓取 | 图像抓取, WebDataset |

---

## 质量审计与去重 (3)

| Skill | 描述 | 触发词 |
|-------|------|--------|
| [cleanvision](cleanvision/) | 图像质量检测 | 图像质量, 模糊检测 |
| [cleanlab](cleanlab/) | 自动化置信学习 | 标注错误, 异常检测 |
| [semdedup](semdedup/) | 语义去重 | 语义去重, 相似度聚类 |

---

## 视频场景与安全 (4)

| Skill | 描述 | 触发词 |
|-------|------|--------|
| [scenedetect](scenedetect/) | 视频场景检测 | 视频场景, 镜头切换 |
| [fastvideo](fastvideo/) | 视频大模型预处理 | 视频预处理, DiT微调 |
| [video-text-remover](video-text-remover/) | 视频水印移除 | 水印移除, 字幕去除 |
| [profanity-filter](profanity-filter/) | 违规内容过滤 | 违规过滤, 内容审核 |

---

## 音频信号与对齐 (6)

| Skill | 描述 | 触发词 |
|-------|------|--------|
| [whisperx](whisperx/) | 音频转文字+说话人分离 | 音频转文字, 语音转写 |
| [librosa](librosa/) | 音频特征提取 | 音频特征, 梅尔频谱 |
| [asr-datasets-cleaner](asr-datasets-cleaner/) | ASR数据清洗 | ASR清洗, 语种识别 |
| [dingo](dingo/) | 音频质量评估 | 音频质量, PESQ |
| [bfa](bfa/) | 音素级强制对齐 | 强制对齐, TTS |
| [aeneas](aeneas/) | DTW音频文本对齐 | 时序对齐, 有声读物 |

---

## 对齐度量与评估 (3)

| Skill | 描述 | 触发词 |
|-------|------|--------|
| [temporal-align-net](temporal-align-net/) | 视频文本时序对齐 | 视频对齐, 时序校验 |
| [align-anything](align-anything/) | 任意模态对齐 | 模态对齐, RLHF |
| [vqa-score](vqa-score/) | VLM对齐评估 | 对齐评估, 质量打分 |

---

## 标注生态与主动学习 (6)

| Skill | 描述 | 触发词 |
|-------|------|--------|
| [cvat](cvat/) | 工业级标注系统 | 标注, CVAT, 自动标注 |
| [x-anylabeling](x-anylabeling/) | 统一标注平台 | VQA, 大模型标注 |
| [label-studio](label-studio/) | 多模态标注器 | 主动学习, 多模态 |
| [grounded-sam2](grounded-sam2/) | 零样本视频标注 | 视频标注, SAM |
| [florence-2](florence-2/) | 大模型数据重构 | OCR, 数据重构 |
| [fiftyone](fiftyone/) | 数据集管理平台 | 语义搜索, 异常检测 |

---

## Skill结构

每个Skill目录结构：

```
skills/<name>/
├── SKILL.md           # 元数据定义
├── cli.ts            # TypeScript CLI (可选)
├── requirements.txt  # Python依赖 (可选)
└── scripts/           # Python处理脚本 (可选)
    └── *.py
```

### SKILL.md 格式

```yaml
---
name: <skill-name>
description: <描述>
category: <类别>
github_url: <GitHub地址>
triggers:
  - <触发词1>
  - <触发词2>
inputs:
  - <输入类型>
outputs:
  - <输出类型>
use_cases:
  - <用例1>
---
```

## 统计

| 类别 | 数量 |
|------|------|
| 综合分布式流水线 | 6 |
| 视觉与图文预处理 | 2 |
| 质量审计与去重 | 3 |
| 视频场景与安全 | 4 |
| 音频信号与对齐 | 6 |
| 对齐度量与评估 | 3 |
| 标注生态与主动学习 | 6 |
| **总计** | **30** |
