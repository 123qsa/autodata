---
name: fiftyone
description: 数据集管理平台 - 高维Embedding语义搜索与异常样本捕捉
category: annotation
emoji: 🔍
github_url: https://github.com/voxel51/fiftyone
triggers:
  - 数据集管理
  - 语义搜索
  - 异常检测
  - fiftyone
inputs:
  - image
  - json
outputs:
  - json
use_cases:
  - 数据集管理
  - 语义搜索
  - 异常检测
---

# FiftyOne

基于高维Embeddings的数据集管控平台。

## 安装

```bash
pip install fiftyone
```

## 使用

```python
import fiftyone as fo
dataset = fo.Dataset.from_images("/path/to/images")
session = fo.launch_app(dataset)
```
