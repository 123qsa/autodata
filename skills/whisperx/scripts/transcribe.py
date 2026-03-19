#!/usr/bin/env python3
"""
WhisperX 转写脚本 - 实际数据处理
"""
import argparse
import whisperx
import json
import os
import sys


def main():
    parser = argparse.ArgumentParser(description='WhisperX 转写')
    parser.add_argument('--input', required=True, help='输入音频文件')
    parser.add_argument('--output', required=True, help='输出目录')
    parser.add_argument('--model', default='base', help='Whisper模型')
    parser.add_argument('--language', default='zh', help='语言')
    parser.add_argument('--diarize', action='store_true', help='启用说话人分离')
    parser.add_argument('--output-format', default='json', help='输出格式')

    args = parser.parse_args()

    # 确保输出目录存在
    os.makedirs(args.output, exist_ok=True)

    print(f"加载音频: {args.input}")
    audio = whisperx.load_audio(args.input)

    print(f"加载模型: {args.model}")
    model = whisperx.load_model(args.model, device="cpu")

    print("转写中...")
    result = model.transcribe(audio, language=args.language)

    # 说话人分离
    if args.diarize:
        print("说话人分离中...")
        diarize_model = whisperx.load_model("pyannote", device="cpu")
        diarize_result = diarize_model(audio)
        result["segments"] = whisperx.assign_word_speakers(
            diarize_result["segments"],
            diarize_result
        )

    # 保存结果
    base_name = os.path.splitext(os.path.basename(args.input))[0]
    output_file = ""

    if args.output_format == "json":
        output_file = os.path.join(args.output, base_name + ".json")
        with open(output_file, "w", encoding="utf-8") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)

    elif args.output_format == "txt":
        output_file = os.path.join(args.output, base_name + ".txt")
        text = " ".join([seg["text"] for seg in result.get("segments", [])])
        with open(output_file, "w", encoding="utf-8") as f:
            f.write(text)

    elif args.output_format == "srt":
        output_file = os.path.join(args.output, base_name + ".srt")
        with open(output_file, "w", encoding="utf-8") as f:
            for i, seg in enumerate(result.get("segments", []), 1):
                start = seg.get("start", 0)
                end = seg.get("end", 0)
                text = seg.get("text", "")
                f.write(str(i) + "\n")
                f.write(str(int(start*1000)) + " --> " + str(int(end*1000)) + "\n")
                f.write(text + "\n\n")

    print(f"SUCCESS:{output_file}")
    print(f"LANGUAGE:{result.get('language', 'unknown')}")
    print(f"DURATION:{result.get('duration', 0)}")


if __name__ == "__main__":
    main()
