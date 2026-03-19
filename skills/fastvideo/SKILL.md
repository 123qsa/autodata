---
name: fastvideo
description: 视频大模型预处理 - 端到端预处理，支持分布式序列并行
category: video
emoji: 🎥
github_url: https://github.com/hao-ai-lab/FastVideo
triggers:
  - 视频预处理
  - DiT微调
  - 分布式
  - fastvideo
inputs:
  - mp4
  - avi
  - mkv
outputs:
  - mp4
  - frames
use_cases:
  - 视频大模型预处理
  - 分布式视频处理
---

# FastVideo

面向视频大模型(DiTs)微调优化的端到端预处理系统。

## 安装

```bash
pip install fastvideo
```
