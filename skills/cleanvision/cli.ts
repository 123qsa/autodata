/**
 * CleanVision CLI - TypeScript CLI wrapper
 */
import { Command } from 'commander';
import { execSync } from 'child_process';
import * as path from 'path';
import * as fs from 'fs';

const program = new Command();

function checkDependencies(): boolean {
  try {
    execSync('python3 -c "import cleanvision"', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

async function install(): Promise<void> {
  console.log('安装 CleanVision 依赖...');
  try {
    execSync('pip install -r requirements.txt', { stdio: 'inherit' });
    console.log('✓ 安装完成');
  } catch (error) {
    console.error('✗ 安装失败:', error);
    process.exit(1);
  }
}

function audit(
  inputPath: string,
  outputPath: string,
  options: {
    checks?: string;
    format?: string;
  }
): void {
  console.log(`检测图像: ${inputPath}`);
  console.log(`输出目录: ${outputPath}`);

  const scriptPath = path.join(__dirname, 'scripts', 'audit.py');

  if (!fs.existsSync(scriptPath)) {
    console.error('✗ Python脚本不存在:', scriptPath);
    process.exit(1);
  }

  const checks = options.checks || 'blurry,odd_aspect_ratio,low_information,exact_duplicates,near_duplicates,grayscale';

  const args = [
    'python3', scriptPath,
    '--input', inputPath,
    '--output', outputPath,
    '--checks', checks,
    '--format', options.format || 'json'
  ];

  try {
    execSync(args.join(' '), { stdio: 'inherit' });
    console.log('✓ 检测完成');
  } catch (error) {
    console.error('✗ 检测失败:', error);
    process.exit(1);
  }
}

program
  .name('autodata cleanvision')
  .description('图像质量检测工具 (CleanVision CLI)')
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
      console.log('✗ 依赖未满足，请运行: autodata cleanvision install');
      process.exit(1);
    }
  });

program
  .argument('<input>', '输入图像目录或JSON文件')
  .option('-o, --output <path>', '输出目录', './output')
  .option('-c, --checks <types>', '检测类型', 'blurry,odd_aspect_ratio,low_information,exact_duplicates,near_duplicates,grayscale')
  .option('-f, --format <format>', '输出格式', 'json')
  .action((input: string, options) => {
    if (!checkDependencies()) {
      console.log('✗ 依赖未满足，请先运行: autodata cleanvision install');
      process.exit(1);
    }
    audit(input, options.output, options);
  });

program.parse();
