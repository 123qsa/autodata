# AutoData Agent

多模态数据处理智能Agent平台。

## 开始使用

- **Skill开发**: [SKILLS.md](SKILLS.md) - 所有Skills目录与使用指南
- **API文档**: [backend/](backend/) - FastAPI后端服务
- **前端**: [src/](src/) - React + TypeScript前端

## 项目结构

```
AutoData/
├── src/                    # TypeScript前端 + CLI
│   ├── App.tsx            # 主应用
│   ├── main.tsx           # 入口
│   └── cli.ts             # 命令行工具
│
├── skills/                 # Skill系统 (每个Skill自包含)
│   ├── loader.py          # 动态加载器
│   ├── models.py          # 数据模型
│   │
│   ├── whisperx/          # 示例Skill
│   │   ├── SKILL.md      # 元数据
│   │   ├── cli.ts        # TypeScript CLI
│   │   └── scripts/      # Python处理脚本
│   │
│   └── ... (30个Skills)
│
├── backend/                # Python API服务
│   └── main.py            # FastAPI入口
│
├── AGENTS.md              # 本文档
├── SKILLS.md              # Skills目录
└── package.json
```

## 核心概念

### Skill

每个Skill对应一个开源数据处理工具，自包含以下文件：

- `SKILL.md` - 元数据定义（名称、触发词、输入输出类型）
- `cli.ts` - TypeScript CLI（用户交互界面）
- `scripts/*.py` - Python处理脚本（实际执行）
- `requirements.txt` - Python依赖

### Skill分类

| 类别 | 数量 | 说明 |
|------|------|------|
| pipeline | 6 | 综合分布式流水线 |
| vision | 2 | 视觉与图文预处理 |
| quality | 3 | 质量审计与去重 |
| video | 4 | 视频场景与安全 |
| audio | 6 | 音频信号与对齐 |
| alignment | 3 | 对齐度量与评估 |
| annotation | 6 | 标注生态与主动学习 |

## 开发指南

### 添加新Skill

1. 在 `skills/` 下创建目录
2. 添加 `SKILL.md` 定义元数据
3. 可选：添加 `cli.ts` 和 `scripts/*.py`

### 运行

```bash
# 前端开发
npm run dev

# 后端API
python backend/main.py

# 安装Skill依赖
pip install -r skills/<skill-name>/requirements.txt
```

## 相关资源

- [tools.md](tools.md) - 工具清单
- [README.md](README.md) - 项目介绍
