---
name: bfa
description: 音素级强制对齐 - 多语种音素级对齐，支持TTS微调
category: audio
emoji: 🔗
github_url: https://github.com/tabahi/bournemouth-forced-aligner
triggers:
  - 强制对齐
  - 音素对齐
  - TTS
  - bfa
inputs:
  - wav
  - txt
outputs:
  - json
  - TextGrid
use_cases:
  - 音素级对齐
  - TTS数据准备
---

# Bournemouth Forced Aligner (BFA)

高效的多语种音素级强制对齐平台。

## 安装

```bash
pip install bournemouth-forced-aligner
```
