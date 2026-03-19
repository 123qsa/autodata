---
name: cvat
description: 工业级标注系统 - 集成深度学习模型的自动标注
category: annotation
emoji: 🏭
github_url: https://github.com/cvat-ai/cvat
triggers:
  - 标注
  - CVAT
  - 自动标注
  - 视频标注
inputs:
  - image
  - video
outputs:
  - json
  - xml
  - coco
use_cases:
  - 图像标注
  - 视频标注
  - 自动标注
---

# CVAT

工业级计算机视觉标注系统。

## 安装

```bash
# Docker方式
docker pull cvat/cvat

# 或pip
pip install cvat-sdk
```
