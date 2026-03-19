---
name: profanity-filter
description: 违规内容过滤 - FFmpeg实现关键帧切割，剔除违规视听片段
category: video
emoji: 🚫
github_url: https://github.com/adeel-raza/profanity-filter
triggers:
  - 违规过滤
  - 内容审核
  - profanity
  - 安全过滤
inputs:
  - mp4
  - avi
  - mkv
outputs:
  - mp4
use_cases:
  - 违规内容过滤
  - 安全审核
---

# profanity-filter

结合FFmpeg的违规内容过滤工具。

## 安装

```bash
pip install profanity-filter
```

## 使用

```bash
profanity-filter input.mp4 -o output.mp4
```
