#!/usr/bin/env node
/**
 * AutoData CLI - 主入口
 */
import { Command } from 'commander';
import * as path from 'path';
import * as fs from 'fs';

const program = new Command();

// 获取skills目录
const skillsDir = path.join(__dirname, '..', 'skills');

// 加载skill
function loadSkills(): string[] {
  if (!fs.existsSync(skillsDir)) {
    return [];
  }
  return fs.readdirSync(skillsDir).filter(f =>
    fs.statSync(path.join(skillsDir, f)).isDirectory()
  );
}

program
  .name('autodata')
  .description('AutoData - 多模态数据处理智能Agent')
  .version('1.0.0');

// skill子命令
const skillCmd = program.command('skill').description('Skill管理');

skillCmd
  .command('list')
  .description('列出所有Skills')
  .action(() => {
    const skills = loadSkills();
    console.log('\n可用 Skills:');
    skills.forEach(s => console.log(`  - ${s}`));
    console.log('');
  });

skillCmd
  .command('install <name>')
  .description('安装Skill依赖')
  .action((name: string) => {
    const skillPath = path.join(skillsDir, name);
    if (!fs.existsSync(skillPath)) {
      console.error(`Skill不存在: ${name}`);
      process.exit(1);
    }

    const reqFile = path.join(skillPath, 'requirements.txt');
    if (fs.existsSync(reqFile)) {
      console.log(`安装 ${name} 依赖...`);
      const { execSync } = require('child_process');
      execSync(`pip install -r ${reqFile}`, { stdio: 'inherit' });
      console.log('✓ 安装完成');
    } else {
      console.log('无需安装依赖');
    }
  });

// 动态加载skill CLI
const skills = loadSkills();
skills.forEach(skillName => {
  const cliPath = path.join(skillsDir, skillName, 'cli.ts');

  // 如果已编译，尝试加载
  const distPath = path.join(skillsDir, skillName, 'cli.js');
  const cliFile = fs.existsSync(distPath) ? distPath : cliPath;

  if (fs.existsSync(cliFile)) {
    try {
      // 动态require (仅在Node环境中)
      const skillCli = require(cliFile);
      program.addCommand(skillCli);
    } catch (e) {
      // CLI未编译，忽略
    }
  }
});

program.parse();
