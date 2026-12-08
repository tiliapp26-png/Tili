#!/usr/bin/env python3

"""
Tili Video Optimization Script
Compresses videos to MP4 (H.264) and WebM (VP9) for web playback
Requires: ffmpeg
Installation: brew install ffmpeg

Usage:
    python3 scripts/optimize-videos.py [--input DIR] [--output DIR] [--force]
    
Examples:
    python3 scripts/optimize-videos.py
    python3 scripts/optimize-videos.py --input ./videos --output ./public/videos
    python3 scripts/optimize-videos.py --force  # Re-encode all videos
"""

import os
import sys
import json
import subprocess
from pathlib import Path
from datetime import datetime

# Configuration
class Config:
    INPUT_DIR = './assets/raw/videos'
    OUTPUT_DIR = './public/videos'
    FORCE = '--force' in sys.argv
    
    # Video codec settings (optimized for web)
    MP4_SETTINGS = {
        'codec': 'h264',
        'preset': 'slow',      # slow=better compression, faster=speed (medium default)
        'crf': 23,             # 23=good quality/size balance (0-51, lower=better)
        'maxrate': '2500k',    # Max bitrate
        'bufsize': '5000k',    # Buffer size for streaming
        'movflags': '+faststart'  # Place metadata at start (faster loading in browser)
    }
    
    WEBM_SETTINGS = {
        'codec': 'libvpx-vp9',
        'preset': '5',         # 0-9 (5=balanced)
        'crf': 32,             # VP9 quality (0-51)
        'maxrate': '1500k',    # Max bitrate for WebM
        'deadline': 'good'     # encoding speed (best, good, realtime)
    }
    
    # Supported input formats
    SUPPORTED_FORMATS = {'.mp4', '.mov', '.avi', '.mkv', '.webm'}

# Colors for terminal output
class Colors:
    RESET = '\033[0m'
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    CYAN = '\033[36m'

def log(message, color='RESET'):
    """Print colored log message"""
    print(f'{getattr(Colors, color)}{message}{Colors.RESET}')

def check_ffmpeg():
    """Check if ffmpeg is installed"""
    try:
        subprocess.run(['ffmpeg', '-version'], capture_output=True, check=True)
        return True
    except (subprocess.CalledProcessError, FileNotFoundError):
        return False

def get_video_info(input_path):
    """Get video metadata using ffprobe"""
    try:
        cmd = [
            'ffprobe', '-v', 'error',
            '-show_format', '-show_streams',
            '-print_json',
            input_path
        ]
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        return json.loads(result.stdout)
    except Exception as e:
        log(f'  ⚠️  Cannot read metadata: {str(e)}', 'YELLOW')
        return None

def get_file_size_mb(path):
    """Get file size in MB"""
    return os.path.getsize(path) / (1024 * 1024)

def optimize_video(input_path, output_dir, filename):
    """Encode video to MP4 and WebM"""
    name = Path(filename).stem
    stats = {'processed': 0, 'skipped': 0, 'errors': 0}
    
    try:
        # Check if already processed
        mp4_path = Path(output_dir) / f'{name}.mp4'
        webm_path = Path(output_dir) / f'{name}.webm'
        
        if mp4_path.exists() and webm_path.exists() and not Config.FORCE:
            log(f'⏭️  Skipping {filename} (already optimized)', 'YELLOW')
            stats['skipped'] += 1
            return stats
        
        # Get metadata
        original_size = get_file_size_mb(input_path)
        log(f'\n🎬 Processing: {filename} ({original_size:.1f} MB)', 'CYAN')
        
        info = get_video_info(input_path)
        if info:
            duration = info.get('format', {}).get('duration')
            if duration:
                log(f'   ⏱️  Duration: {float(duration):.1f}s', 'BLUE')
        
        # Encode to MP4 (H.264)
        log('   📦 Encoding MP4 (H.264)...', 'BLUE')
        mp4_cmd = [
            'ffmpeg', '-i', input_path,
            '-c:v', Config.MP4_SETTINGS['codec'],
            '-preset', Config.MP4_SETTINGS['preset'],
            '-crf', str(Config.MP4_SETTINGS['crf']),
            '-maxrate', Config.MP4_SETTINGS['maxrate'],
            '-bufsize', Config.MP4_SETTINGS['bufsize'],
            '-movflags', Config.MP4_SETTINGS['movflags'],
            '-c:a', 'aac',           # Keep audio (AAC)
            '-b:a', '128k',          # Audio bitrate
            '-y',                     # Overwrite output
            str(mp4_path)
        ]
        
        result = subprocess.run(mp4_cmd, capture_output=True, text=True)
        if result.returncode != 0:
            log(f'  ❌ MP4 encoding failed: {result.stderr[:200]}', 'RED')
            stats['errors'] += 1
            return stats
        
        mp4_size = get_file_size_mb(mp4_path)
        mp4_reduction = (100 - (mp4_size / original_size) * 100)
        log(f'  ✅ MP4: {mp4_size:.1f} MB ({mp4_reduction:.1f}% reduction)', 'GREEN')
        
        # Encode to WebM (VP9) - no audio (lighter)
        log('   📦 Encoding WebM (VP9)...', 'BLUE')
        webm_cmd = [
            'ffmpeg', '-i', input_path,
            '-c:v', Config.WEBM_SETTINGS['codec'],
            '-preset', Config.WEBM_SETTINGS['preset'],
            '-crf', str(Config.WEBM_SETTINGS['crf']),
            '-maxrate', Config.WEBM_SETTINGS['maxrate'],
            '-deadline', Config.WEBM_SETTINGS['deadline'],
            '-c:a', 'libopus',        # Opus audio (lightweight)
            '-b:a', '96k',            # Audio bitrate
            '-y',                      # Overwrite output
            str(webm_path)
        ]
        
        result = subprocess.run(webm_cmd, capture_output=True, text=True)
        if result.returncode != 0:
            log(f'  ⚠️  WebM encoding failed: {result.stderr[:200]}', 'YELLOW')
            stats['errors'] += 1
            # Don't fail entirely, MP4 is enough
        else:
            webm_size = get_file_size_mb(webm_path)
            webm_reduction = (100 - (webm_size / original_size) * 100)
            log(f'  ✅ WebM: {webm_size:.1f} MB ({webm_reduction:.1f}% reduction)', 'GREEN')
        
        stats['processed'] += 1
        return stats
        
    except Exception as e:
        log(f'  ❌ Error: {str(e)}', 'RED')
        stats['errors'] += 1
        return stats

def get_video_files(input_dir):
    """Find all video files in directory"""
    try:
        return [
            f for f in os.listdir(input_dir)
            if Path(f).suffix.lower() in Config.SUPPORTED_FORMATS
        ]
    except FileNotFoundError:
        return []

def main():
    log('\n╔════════════════════════════════════════════════════════════╗', 'CYAN')
    log('║        Tili Video Optimization Script v1.0 (Python)        ║', 'CYAN')
    log('╚════════════════════════════════════════════════════════════╝\n', 'CYAN')
    
    # Check ffmpeg
    if not check_ffmpeg():
        log('❌ ffmpeg is not installed', 'RED')
        log('\n📥 Install ffmpeg:', 'YELLOW')
        log('   macOS:  brew install ffmpeg', 'BLUE')
        log('   Linux:  apt-get install ffmpeg', 'BLUE')
        log('   Windows: https://ffmpeg.org/download.html\n', 'BLUE')
        sys.exit(1)
    
    # Verify input directory
    if not os.path.exists(Config.INPUT_DIR):
        log(f'❌ Input directory not found: {Config.INPUT_DIR}', 'RED')
        log(f'\nCreate it or use: python3 scripts/optimize-videos.py --input /path/to/videos\n', 'YELLOW')
        sys.exit(1)
    
    # Create output directory
    Path(Config.OUTPUT_DIR).mkdir(parents=True, exist_ok=True)
    
    log(f'📂 Input:  {Config.INPUT_DIR}', 'BLUE')
    log(f'📂 Output: {Config.OUTPUT_DIR}', 'BLUE')
    log(f'⚙️  MP4 Quality: CRF {Config.MP4_SETTINGS["crf"]}', 'BLUE')
    log(f'⚙️  WebM Quality: CRF {Config.WEBM_SETTINGS["crf"]}\n', 'BLUE')
    
    # Get video files
    files = get_video_files(Config.INPUT_DIR)
    if not files:
        log('⚠️  No video files found', 'YELLOW')
        sys.exit(0)
    
    log(f'Found {len(files)} video(s) to process\n', 'GREEN')
    
    # Process videos
    total_processed = 0
    total_skipped = 0
    total_errors = 0
    
    for file in files:
        input_path = os.path.join(Config.INPUT_DIR, file)
        stats = optimize_video(input_path, Config.OUTPUT_DIR, file)
        total_processed += stats['processed']
        total_skipped += stats['skipped']
        total_errors += stats['errors']
    
    # Summary
    log('\n' + '═' * 60, 'CYAN')
    log('📊 Summary:', 'CYAN')
    log(f'  ✅ Processed: {total_processed}', 'GREEN')
    log(f'  ⏭️  Skipped: {total_skipped}', 'YELLOW')
    log(f'  ❌ Errors: {total_errors}', 'RED')
    log(f'  📂 Output: {Config.OUTPUT_DIR}', 'BLUE')
    log('═' * 60 + '\n', 'CYAN')
    
    if total_errors == 0:
        log('🎉 Videos optimized successfully!', 'GREEN')
        log('\n💡 Integration:', 'BLUE')
        log('   Use VideoShowcase component with:', 'BLUE')
        log('   mp4Src="/videos/filename.mp4"', 'BLUE')
        log('   webmSrc="/videos/filename.webm"\n', 'BLUE')
    else:
        log(f'⚠️  {total_errors} error(s) occurred', 'YELLOW')

if __name__ == '__main__':
    main()
