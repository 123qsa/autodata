---
name: scenedetect
description: 视频场景检测 - 自动检测视频场景切换并分割
category: video
emoji: 🎬
github_url: https://github.com/Breakthrough/PySceneDetect
triggers:
  - 视频场景
  - 场景检测
  - 视频切分
  - scenedetect
  - 镜头切换
inputs:
  - mp4
  - avi
  - mkv
  - mov
outputs:
  - csv
  - json
use_cases:
  - 视频场景分割
  - 关键片段提取
  - 视频结构分析
---

# SceneDetect

视频场景检测工具，自动检测视频场景切换并分割。

## 安装

```bash
pip install -r requirements.txt

# 需要先安装 ffmpeg
brew install ffmpeg
```

## 使用

### CLI

```bash
# 基本场景检测
autodata scenedetect input.mp4 -o output/

# 使用内容检测器
autodata scenedetect input.mp4 -o output/ --method content

# 使用阈值检测器
autodata scenedetect input.mp4 -o output/ --method threshold --threshold 30

# 同时分割视频
autodata scenedetect input.mp4 -o output/ --split-video
```

### 参数

| 参数 | 说明 | 默认值 |
|------|------|--------|
| `--method` | 检测方法: content/threshold | content |
| `--threshold` | 阈值 | 30 |
| `--split-video` | 分割视频 | false |
