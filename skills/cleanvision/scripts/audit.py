#!/usr/bin/env python3
"""
CleanVision 图像质量检测脚本
"""
import argparse
import cleanvision
from cleanvision import ImageryDataset
import json
import os
import sys


def main():
    parser = argparse.ArgumentParser(description='CleanVision 图像质量检测')
    parser.add_argument('--input', required=True, help='输入图像目录')
    parser.add_argument('--output', required=True, help='输出目录')
    parser.add_argument('--checks', default='blurry,odd_aspect_ratio,low_information,exact_duplicates,near_duplicates,grayscale', help='检测类型')
    parser.add_argument('--format', default='json', help='输出格式')

    args = parser.parse_args()

    os.makedirs(args.output, exist_ok=True)

    check_list = [c.strip() for c in args.checks.split(',')]

    print(f"检测图像目录: {args.input}")
    print(f"检测类型: {check_list}")

    # 创建数据集
    dataset = ImageryDataset(path=args.input)

    # 运行检测
    for check in check_list:
        print(f"Running check: {check}")
        dataset.detect(check)

    # 获取问题
    issues = {}
    issue_mapping = {
        'blurry': 'is_blurry_list',
        'odd_aspect_ratio': 'is_odd_aspect_ratio_list',
        'low_information': 'is_low_information_list',
        'exact_duplicates': 'is_exact_duplicate_list',
        'near_duplicates': 'is_near_duplicate_list',
        'grayscale': 'is_grayscale_list'
    }

    for check in check_list:
        col_name = issue_mapping.get(check, f'is_{check}_list')
        if hasattr(dataset.issues, col_name):
            issues[check] = getattr(dataset.issues, col_name)

    # 统计
    stats = {
        'total_images': len(dataset.images),
        'checks_performed': check_list,
    }

    for check, issue_list in issues.items():
        if issue_list:
            stats[f'{check}_count'] = sum(issue_list)
            stats[f'{check}_indices'] = [int(i) for i in issue_list]

    # 建议删除的图片
    all_issues = set()
    for issue_list in issues.values():
        all_issues.update([int(i) for i in issue_list])
    stats['suggested_removal_count'] = len(all_issues)
    stats['suggested_removal_indices'] = sorted(list(all_issues))

    # 保存结果
    if args.format == 'json':
        output_file = os.path.join(args.output, 'quality_report.json')
        with open(output_file, 'w') as f:
            json.dump({'stats': stats, 'issues': issues}, f, indent=2, default=str)
    elif args.format == 'csv':
        output_file = os.path.join(args.output, 'quality_report.csv')
        import csv
        with open(output_file, 'w', newline='') as f:
            writer = csv.writer(f)
            writer.writerow(['image_index', 'issue_type'])
            for issue_type, issue_list in issues.items():
                for idx in issue_list:
                    writer.writerow([idx, issue_type])

    print(f'SUCCESS:{output_file}')
    print(f'TOTAL:{len(dataset.images)}')
    print(f'ISSUES:{len(all_issues)}')


if __name__ == '__main__':
    main()
