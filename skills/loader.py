"""
Skill Loader - 动态加载所有Skills
"""
import os
import importlib.util
import inspect
from typing import Dict, Any, List, Optional
import logging

from .models import Skill, SkillRegistry

logger = logging.getLogger(__name__)


class SkillLoader:
    """Skill加载器"""

    def __init__(self, skills_dir: str = None):
        if skills_dir is None:
            # 默认路径 - 项目根目录下的skills
            current_dir = os.path.dirname(os.path.abspath(__file__))
            skills_dir = os.path.join(os.path.dirname(current_dir), "skills")

        self.skills_dir = skills_dir
        self.registry = SkillRegistry()
        self._load_all_skills()

    def _load_all_skills(self):
        """加载所有Skills"""
        if not os.path.exists(self.skills_dir):
            logger.warning(f"Skills目录不存在: {self.skills_dir}")
            return

        for skill_name in os.listdir(self.skills_dir):
            skill_path = os.path.join(self.skills_dir, skill_name)

            if not os.path.isdir(skill_path):
                continue

            skill_md = os.path.join(skill_path, "SKILL.md")
            executor_py = os.path.join(skill_path, "executor.py")

            # 只需要SKILL.md文件即可加载
            if os.path.exists(skill_md):
                self._load_skill(skill_name, skill_path)

    def _load_skill(self, name: str, path: str):
        """加载单个Skill"""
        try:
            executor_class = None
            executor_py = os.path.join(path, "executor.py")

            # 尝试加载旧的 executor.py
            if os.path.exists(executor_py):
                spec = importlib.util.spec_from_file_location(f"executor_{name}", executor_py)
                module = importlib.util.module_from_spec(spec)
                spec.loader.exec_module(module)

                for obj_name, obj in inspect.getmembers(module):
                    if inspect.isclass(obj) and obj_name.endswith("Executor"):
                        executor_class = obj
                        break

            # 注册到registry
            skill = Skill(
                name=name,
                display_name=name.replace("-", " ").title(),
                description=self._parse_description(path),
                category=self._parse_category(path),
                github_url=self._parse_github_url(path),
                install_cmd=self._parse_install_cmd(path),
                triggers=self._parse_triggers(path),
                input_types=self._parse_input_types(path),
                output_types=self._parse_output_types(path),
                use_cases=self._parse_use_cases(path),
                executor_class=executor_class
            )

            self.registry.register(skill)
            logger.info(f"加载Skill: {name}")

        except Exception as e:
            logger.error(f"加载Skill失败 {name}: {e}")

    def _parse_yaml_field(self, path: str, field: str) -> str:
        """解析YAML字段"""
        md_path = os.path.join(path, "SKILL.md")
        if os.path.exists(md_path):
            with open(md_path, 'r') as f:
                content = f.read()
                in_frontmatter = False
                for line in content.split('\n'):
                    if line.strip() == '---':
                        if not in_frontmatter:
                            in_frontmatter = True
                        else:
                            break
                        continue
                    if in_frontmatter:
                        if line.strip().startswith(f'{field}:'):
                            return line.strip().split(':', 1)[1].strip().strip('"')
        return ""

    def _parse_yaml_list(self, path: str, field: str) -> List[str]:
        """解析YAML列表"""
        md_path = os.path.join(path, "SKILL.md")
        items = []
        if os.path.exists(md_path):
            with open(md_path, 'r') as f:
                content = f.read()
                in_frontmatter = False
                in_field = False
                for line in content.split('\n'):
                    if line.strip() == '---':
                        if not in_frontmatter:
                            in_frontmatter = True
                        else:
                            break
                        continue
                    if in_frontmatter:
                        stripped = line.strip()
                        if stripped.startswith(f'{field}:'):
                            in_field = True
                            continue
                        if in_field:
                            if stripped.startswith('- '):
                                items.append(stripped[2:])
                            elif stripped and not stripped.startswith(' '):
                                break
        return items

    def _parse_description(self, path: str) -> str:
        return self._parse_yaml_field(path, 'description')

    def _parse_category(self, path: str) -> str:
        return self._parse_yaml_field(path, 'category') or "pipeline"

    def _parse_github_url(self, path: str) -> str:
        return self._parse_yaml_field(path, 'github_url')

    def _parse_install_cmd(self, path: str) -> str:
        return self._parse_yaml_field(path, 'install_cmd')

    def _parse_triggers(self, path: str) -> List[str]:
        return self._parse_yaml_list(path, 'triggers')

    def _parse_input_types(self, path: str) -> List[str]:
        return self._parse_yaml_list(path, 'inputs')

    def _parse_output_types(self, path: str) -> List[str]:
        return self._parse_yaml_list(path, 'outputs')

    def _parse_use_cases(self, path: str) -> List[str]:
        return self._parse_yaml_list(path, 'use_cases')

    def get_skill(self, name: str) -> Optional[Skill]:
        return self.registry.get(name)

    def get_all_skills(self) -> List[Skill]:
        return self.registry.get_all()

    def search(self, query: str) -> List[Skill]:
        results = self.registry.search_by_trigger(query)
        if results:
            return results
        return self.registry.search_by_keyword(query)

    def get_executor(self, name: str):
        skill = self.registry.get(name)
        if skill and skill.executor_class:
            return skill.executor_class
        return None


# 全局实例
skill_loader = SkillLoader()
