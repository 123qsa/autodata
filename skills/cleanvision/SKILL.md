---
name: cleanvision
description: 图像质量检测 - 自动发现模糊、曝光、低信息量等问题图片
category: quality
emoji: 🔍
github_url: https://github.com/facebookresearch/CleanVision
triggers:
  - 图像质量
  - 检测模糊
  - 图片检测
  - 异常图片
  - cleanvision
  - 质量审计
inputs:
  - directory
  - json
  - parquet
outputs:
  - json
  - csv
use_cases:
  - 图像质量审计
  - 异常样本检测
  - 数据清洗
---

# CleanVision

图像质量检测工具，自动发现模糊、曝光、低信息量等问题图片。

## 安装

```bash
pip install -r requirements.txt

# 或使用CLI
autodata skill install cleanvision
```

## 使用

### CLI

```bash
# 基本检测
autodata cleanvision ./images -o output/

# 指定检测类型
autodata cleanvision ./images -o output/ --checks blurry,low_information

# 输出CSV
autodata cleanvision ./images -o output/ --format csv
```

### 参数

| 参数 | 说明 | 默认值 |
|------|------|--------|
| `--checks` | 检测类型: blurry,odd_aspect_ratio,low_information,exact_duplicates,near_duplicates,grayscale | 全部 |
| `--format` | 输出格式: json/csv | json |
