/**
 * WhisperX CLI - TypeScript CLI wrapper
 * 负责：命令行界面、参数解析、调用Python脚本
 */
import { Command } from 'commander';
import { execSync } from 'child_process';
import * as path from 'path';
import * as fs from 'fs';

const program = new Command();

// 检查依赖
function checkDependencies(): boolean {
  try {
    // 检查ffmpeg
    execSync('which ffmpeg', { stdio: 'ignore' });

    // 检查Python包
    execSync('python3 -c "import whisperx"', { stdio: 'ignore' });

    return true;
  } catch {
    return false;
  }
}

// 安装依赖
async function install(): Promise<void> {
  console.log('安装 WhisperX 依赖...');

  try {
    execSync('pip install -r requirements.txt', { stdio: 'inherit' });
    console.log('✓ 安装完成');
  } catch (error) {
    console.error('✗ 安装失败:', error);
    process.exit(1);
  }
}

// 执行转写
function transcribe(
  inputPath: string,
  outputPath: string,
  options: {
    model?: string;
    language?: string;
    diarize?: boolean;
    outputFormat?: string;
  }
): void {
  console.log(`转写音频: ${inputPath}`);
  console.log(`输出目录: ${outputPath}`);

  const scriptPath = path.join(__dirname, 'scripts', 'transcribe.py');

  if (!fs.existsSync(scriptPath)) {
    console.error('✗ Python脚本不存在:', scriptPath);
    process.exit(1);
  }

  const args = [
    'python3', scriptPath,
    '--input', inputPath,
    '--output', outputPath,
    '--model', options.model || 'base',
    '--language', options.language || 'zh',
    '--output-format', options.outputFormat || 'json'
  ];

  if (options.diarize) {
    args.push('--diarize');
  }

  try {
    execSync(args.join(' '), { stdio: 'inherit' });
    console.log('✓ 转写完成');
  } catch (error) {
    console.error('✗ 转写失败:', error);
    process.exit(1);
  }
}

// 主程序
program
  .name('autodata whisperx')
  .description('音频转文字工具 (WhisperX CLI)')
  .version('1.0.0');

program
  .command('install')
  .description('安装依赖')
  .action(install);

program
  .command('check')
  .description('检查依赖是否满足')
  .action(() => {
    if (checkDependencies()) {
      console.log('✓ 依赖已满足');
    } else {
      console.log('✗ 依赖未满足，请运行: autodata whisperx install');
      process.exit(1);
    }
  });

program
  .argument('<input>', '输入音频文件')
  .option('-o, --output <path>', '输出目录', './output')
  .option('-m, --model <model>', 'Whisper模型', 'base')
  .option('-l, --language <lang>', '语言代码', 'zh')
  .option('-d, --diarize', '启用说话人分离', false)
  .option('-f, --output-format <format>', '输出格式', 'json')
  .action((input: string, options) => {
    if (!checkDependencies()) {
      console.log('✗ 依赖未满足，请先运行: autodata whisperx install');
      process.exit(1);
    }
    transcribe(input, options.output, options);
  });

program.parse();
