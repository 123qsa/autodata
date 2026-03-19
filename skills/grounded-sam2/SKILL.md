---
name: grounded-sam2
description: 零样本视频标注 - 文本驱动生成精准视频目标实例级多边形掩码
category: annotation
emoji: 🎯
github_url: https://github.com/IDEA-Research/Grounded-SAM-2
triggers:
  - 视频标注
  - SAM
  - 零样本
  - grounded sam
inputs:
  - video
  - txt
outputs:
  - json
  - mask
use_cases:
  - 零样本视频标注
  - 实例分割
---

# Grounded-SAM-2

神经符号零样本视频标注管线。

## 安装

```bash
pip install grounded-sam2
```
