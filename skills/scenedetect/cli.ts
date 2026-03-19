/**
 * SceneDetect CLI - TypeScript CLI wrapper
 */
import { Command } from 'commander';
import { execSync } from 'child_process';
import * as path from 'path';
import * as fs from 'fs';

const program = new Command();

function checkDependencies(): boolean {
  try {
    execSync('which ffmpeg', { stdio: 'ignore' });
    execSync('which scenedetect', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

async function install(): Promise<void> {
  console.log('安装 SceneDetect 依赖...');
  try {
    execSync('pip install -r requirements.txt', { stdio: 'inherit' });
    console.log('✓ 安装完成');
  } catch (error) {
    console.error('✗ 安装失败:', error);
    process.exit(1);
  }
}

function detect(
  inputPath: string,
  outputPath: string,
  options: {
    method?: string;
    threshold?: number;
    splitVideo?: boolean;
  }
): void {
  console.log(`检测视频场景: ${inputPath}`);
  console.log(`输出目录: ${outputPath}`);

  os.makedirs(outputPath, exist_ok=true);

  const args = [
    'scenedetect',
    '-i', inputPath,
    '-o', outputPath,
    `detect-${options.method || 'content'}`
  ];

  if (options.method === 'threshold') {
    args.push('--threshold', String(options.threshold || 30));
  }

  if (options.splitVideo) {
    args.push('split-video');
  }

  try {
    execSync(args.join(' '), { stdio: 'inherit' });
    console.log('✓ 检测完成');
  } catch (error) {
    console.error('✗ 检测失败:', error);
    process.exit(1);
  }
}

import * as os from 'os';

program
  .name('autodata scenedetect')
  .description('视频场景检测工具 (SceneDetect CLI)')
  .version('1.0.0');

program
  .command('install')
  .description('安装依赖')
  .action(install);

program
  .command('check')
  .description('检查依赖')
  .action(() => {
    if (checkDependencies()) {
      console.log('✓ 依赖已满足');
    } else {
      console.log('✗ 依赖未满足，请运行: autodata scenedetect install');
      console.log('  (需要先安装 ffmpeg: brew install ffmpeg)');
      process.exit(1);
    }
  });

program
  .argument('<input>', '输入视频文件')
  .option('-o, --output <path>', '输出目录', './output')
  .option('-m, --method <method>', '检测方法', 'content')
  .option('-t, --threshold <num>', '阈值', '30')
  .option('-s, --split-video', '分割视频', false)
  .action((input: string, options) => {
    if (!checkDependencies()) {
      console.log('✗ 依赖未满足，请先运行: autodata scenedetect install');
      process.exit(1);
    }
    detect(input, options.output, {
      method: options.method,
      threshold: parseFloat(options.threshold),
      splitVideo: options.splitVideo
    });
  });

program.parse();
