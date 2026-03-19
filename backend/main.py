"""
AutoData Agent - 后端API服务
"""
import os
import sys
from dotenv import load_dotenv

# 添加项目根目录到路径
project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, project_root)

load_dotenv()

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import asyncio

# 尝试导入LLM
try:
    from openai import OpenAI
    LLM_AVAILABLE = True
except ImportError:
    LLM_AVAILABLE = False

# Skill系统 - 从新位置加载
from skills import skill_loader

app = FastAPI(title="AutoData Agent", description="多模态数据处理智能Agent")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# LLM客户端
llm_client = None
llm_model = "MiniMax-M2.5"

def init_llm():
    global llm_client
    minimax_api_key = os.environ.get("MINIMAX_API_KEY")
    if minimax_api_key:
        base_url = os.environ.get("MINIMAX_BASE_URL", "https://api.minimaxi.com/v1")
        llm_client = OpenAI(api_key=minimax_api_key, base_url=base_url)

init_llm()

# 请求/响应模型
class ChatRequest(BaseModel):
    message: str
    context: Optional[Dict[str, Any]] = {}

class ChatResponse(BaseModel):
    reply: str
    task_id: Optional[str] = None
    suggestions: Optional[List[str]] = []
    recommended_tools: Optional[List[Dict[str, Any]]] = []
    recommended_skills: Optional[List[Dict[str, Any]]] = []

# 意图关键词
intent_keywords = {
    "数据清洗": ["清洗", "清理", "去噪", "过滤", "clean", "filter"],
    "质量检测": ["质量", "检测", "审计", "quality", "audit"],
    "音频处理": ["音频", "audio", "语音", "speech", "whisper"],
    "视频处理": ["视频", "video", "场景", "scene"],
    "图像处理": ["图像", "图片", "image"],
}

def recognize_intent(message: str) -> str:
    msg_lower = message.lower()
    for intent, keywords in intent_keywords.items():
        if any(kw.lower() in msg_lower for kw in keywords):
            return intent
    return "通用查询"

async def generate_reply(message: str, intent: str, skills: List) -> str:
    """使用LLM生成回复"""
    if not llm_client:
        return f"我理解您需要进行「{intent}」处理。\n\n推荐使用以下Skill: " + ", ".join([s.name for s in skills])

    skill_info = "\n".join([f"- {s.name}: {s.description}" for s in skills[:3]])

    system_prompt = f"""你是一个专业的数据处理助手，名为AutoData。

当前用户意图: {intent}
推荐Skills:
{skill_info}

请根据用户需求给出专业的建议，保持友好、专业的语气。"""

    try:
        response = llm_client.chat.completions.create(
            model=llm_model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": message}
            ],
            max_tokens=500
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"我理解您需要进行「{intent}」处理。\n\n推荐使用以下Skill: " + ", ".join([s.name for s in skills])

@app.get("/")
async def root():
    return {"message": "AutoData Agent API", "version": "1.0.0"}

@app.get("/api/skills")
async def get_skills():
    """获取所有Skills"""
    skills = skill_loader.get_all_skills()
    return [
        {
            "name": s.name,
            "display_name": s.display_name,
            "category": s.category,
            "description": s.description,
            "triggers": s.triggers,
            "input_types": s.input_types,
            "output_types": s.output_types,
        }
        for s in skills
    ]

@app.post("/api/agent/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    # 意图识别
    intent = recognize_intent(request.message)

    # 搜索Skills
    skills = skill_loader.search(request.message)

    # 构建Skill数据
    skill_data = []
    for skill in skills:
        executor_class = skill_loader.get_executor(skill.name)
        available = False
        issues = []
        if executor_class and hasattr(executor_class, 'check_availability'):
            result = executor_class.check_availability()
            available = result.get("available", False)
            issues = result.get("issues", [])

        skill_data.append({
            "name": skill.name,
            "display_name": skill.display_name,
            "category": skill.category,
            "description": skill.description,
            "triggers": skill.triggers,
            "input_types": skill.input_types,
            "output_types": skill.output_types,
            "available": available,
            "issues": issues
        })

    # 生成回复
    reply = await generate_reply(request.message, intent, skills)

    return ChatResponse(
        reply=reply,
        intent=intent,
        recommended_skills=skill_data[:5],
        suggestions=[
            "查看所有Skills",
            "安装所需Skill依赖",
            "了解使用方法"
        ]
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
