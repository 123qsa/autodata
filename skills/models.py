"""
Skill Models - Skill数据模型
"""
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
from enum import Enum


class InstallType(str, Enum):
    """安装类型"""
    BREW = "brew"
    PIP = "pip"
    DOCKER = "docker"
    SYSTEM = "system"


class InstallRequirement(BaseModel):
    """安装需求"""
    kind: InstallType
    formula: Optional[str] = None
    package: Optional[str] = None
    bins: Optional[List[str]] = None


class SkillMetadata(BaseModel):
    """Skill元数据"""
    emoji: str = "🔧"
    requires: Dict[str, Any] = {}
    install: List[InstallRequirement] = []


class Skill(BaseModel):
    """Skill定义"""
    name: str
    display_name: str
    description: str
    category: str

    github_url: str
    install_cmd: str
    requires_bbins: List[str] = []
    requires_pip: List[str] = []

    triggers: List[str] = []
    input_types: List[str] = []
    output_types: List[str] = []

    cli_params: List[Dict[str, Any]] = []
    use_cases: List[str] = []

    metadata: Optional[SkillMetadata] = None
    executor_class: Optional[Any] = None


class SkillRegistry:
    """Skill注册中心"""

    def __init__(self):
        self.skills: Dict[str, Skill] = {}

    def register(self, skill: Skill):
        """注册Skill"""
        self.skills[skill.name] = skill

    def get(self, name: str) -> Optional[Skill]:
        """获取Skill"""
        return self.skills.get(name)

    def get_all(self) -> List[Skill]:
        """获取所有Skills"""
        return list(self.skills.values())

    def get_by_category(self, category: str) -> List[Skill]:
        """按分类获取"""
        return [s for s in self.skills.values() if s.category == category]

    def search_by_trigger(self, query: str) -> List[Skill]:
        """通过触发词搜索"""
        query_lower = query.lower()
        query_chars = set(query_lower)
        results = []

        for skill in self.skills.values():
            # 1. 检查触发词是否在查询中
            if any(t.lower() in query_lower for t in skill.triggers):
                results.append(skill)
                continue
            # 2. 检查查询中是否包含触发词
            if any(query_lower in t.lower() for t in skill.triggers):
                results.append(skill)
                continue
            # 3. 中文部分匹配
            for t in skill.triggers:
                t_chars = set(t.lower())
                meaningful_chars = t_chars - set('的在了是和我有这不么')
                if meaningful_chars:
                    overlap = meaningful_chars & query_chars
                    if len(overlap) >= len(meaningful_chars) * 0.6:
                        results.append(skill)
                        break
        return results

    def search_by_keyword(self, keyword: str) -> List[Skill]:
        """通过关键词搜索"""
        keyword_lower = keyword.lower()
        results = []
        for skill in self.skills.values():
            if (keyword_lower in skill.name.lower() or
                keyword_lower in skill.description.lower() or
                keyword_lower in " ".join(skill.use_cases).lower()):
                results.append(skill)
        return results
