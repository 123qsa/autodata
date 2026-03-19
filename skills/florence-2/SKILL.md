---
name: florence-2
description: 大模型数据重构 - 提示词逆向清洗噪声图像，生成OCR和配文
category: annotation
emoji: 🌸
github_url: https://github.com/microsoft/Florence-2
triggers:
  - OCR
  - 数据重构
  - florence
  - 图像清洗
inputs:
  - image
outputs:
  - json
  - txt
use_cases:
  - OCR提取
  - 数据重构
---

# Florence-2

Microsoft开发的大语言模型驱动的数据重构引擎。

## 安装

```bash
pip install florence-2
```

## 使用

```python
from florence2 import Florence2
model = Florence2()
result = model.process_image("image.jpg")
```
