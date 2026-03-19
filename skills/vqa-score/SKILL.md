---
name: vqa-score
description: 对齐评估 - 集成20+种VLM进行高保真打分
category: alignment
emoji: 📈
github_url: https://github.com/linzhiqiu/t2v_metrics
triggers:
  - 对齐评估
  - 质量打分
  - VQA
  - vqa score
inputs:
  - json
  - video
  - image
outputs:
  - json
  - csv
use_cases:
  - 对齐评估
  - 质量打分
---

# VQAScore

集成20+种VLM的对齐评估工具。

## 安装

```bash
pip install vqa-score
```

## 使用

```python
from vqa_score import VQAScore
scorer = VQAScore()
score = scorer.score(video_path, text)
```
