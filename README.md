# AutoData Agent

多模态数据处理智能Agent平台 - 用户通过文字交流即可完成复杂的数据处理任务。

## 功能特性

- **智能对话**: 基于LLM的自然语言交互
- **工具集成**: 集成30+个开源数据处理工具
- **任务管理**: 完整的数据处理流水线管理
- **多模态支持**: 文本、图像、音频、视频处理

## 快速开始

### 1. 安装依赖

```bash
# 后端依赖
pip install -r requirements.txt

# 前端依赖
cd frontend
npm install
```

### 2. 配置API密钥

```bash
# 复制环境变量模板
cp backend/.env.example backend/.env

# 编辑 .env 文件，填入你的API密钥
```

### 3. 启动服务

```bash
# 启动后端 (端口 8000)
cd backend
python main.py

# 启动前端 (端口 3000)
cd frontend
npm run dev
```

### 4. 访问应用

打开浏览器访问 http://localhost:3000

## 集成的工具

| 分类 | 工具数 | 包含 |
|------|--------|------|
| 综合分布式流水线 | 6 | Data-Juicer, NeMo Curator, Data-Prep-Kit, DataFlow, ms-swift, Easy Dataset |
| 视觉与图文预处理 | 2 | MinerU, img2dataset |
| 质量审计与高维去重 | 3 | CleanVision, Cleanlab, SemDeDup |
| 视频场景与安全清洗 | 4 | PySceneDetect, FastVideo, video-text-remover, profanity-filter |
| 音频信号与时序对齐 | 6 | librosa, ASR-datasets-cleaner, Dingo, WhisperX, BFA, Aeneas |
| 对齐度量与评估系统 | 3 | TemporalAlignNet, Align-Anything, VQAScore |
| 标注生态与主动学习 | 6 | CVAT, X-AnyLabeling, Label Studio, Grounded-SAM-2, Florence-2, FiftyOne |

## 项目结构

```
AutoData/
├── backend/
│   ├── main.py           # FastAPI入口
│   ├── agent/
│   │   └── core.py       # Agent核心逻辑
│   ├── tools/
│   │   ├── registry.py  # 工具注册中心
│   │   └── executor.py  # 工具执行器
│   └── tasks/
│       └── manager.py    # 任务管理器
└── frontend/
    ├── src/
    │   ├── App.tsx      # 主应用组件
    │   └── main.tsx     # 入口文件
    └── package.json
```

## API文档

启动后端后访问 http://localhost:8000/docs 查看完整API文档

### 主要接口

- `POST /api/agent/chat` - Agent对话
- `GET /api/tools` - 获取工具列表
- `POST /api/tasks` - 创建任务
- `GET /api/tasks` - 获取任务列表
