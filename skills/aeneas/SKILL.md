---
name: aeneas
description: 音频文本时序对齐 - DTW实现长音频与文本的自动化时序映射
category: audio
emoji: ⏱️
github_url: https://github.com/readbeyond/aeneas
triggers:
  - 时序对齐
  - DTW
  - 有声读物
  - aeneas
inputs:
  - mp3
  - wav
  - txt
outputs:
  - json
  - smil
  - srt
use_cases:
  - 有声读物对齐
  - 字幕同步
---

# Aeneas

轻量级动态时间规整(DTW)对齐工具。

## 安装

```bash
pip install aeneas
```

## 使用

```bash
aeneas -r="t0=00:00:00.000,t1=00:00:02.700,t2=Hello" audio.mp3 text.txt
```
