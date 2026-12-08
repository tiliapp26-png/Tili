#!/usr/bin/env python3
"""
Tili Design System — Asset Generator
Generates images from text prompts using Pollinations AI or other free providers.
Saves to assets/raw/ and logs metadata.
"""

import json
import os
import sys
import requests
from pathlib import Path
from datetime import datetime
from urllib.parse import quote

# Color codes for terminal output
class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    RESET = '\033[0m'

def load_manifest(manifest_path="assets-manifest.json"):
    """Load assets-manifest.json"""
    if not os.path.exists(manifest_path):
        print(f"{Colors.RED}❌ {manifest_path} not found!{Colors.RESET}")
        sys.exit(1)
    
    with open(manifest_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def ensure_output_dir(output_dir):
    """Create output directory if it doesn't exist"""
    Path(output_dir).mkdir(parents=True, exist_ok=True)

def generate_image_pollinations(prompt, output_path, dimensions="1200x900"):
    """
    Generate image using Pollinations AI free API (no key required)
    
    Format: https://pollinations.ai/p/{prompt}?w={width}&h={height}&nologo=true
    """
    try:
        width, height = map(int, dimensions.split('x'))
        
        # Build URL with URL-encoded prompt
        encoded_prompt = quote(prompt)
        url = f"https://pollinations.ai/p/{encoded_prompt}?w={width}&h={height}&nologo=true&seed=42"
        
        print(f"  🔄 Requesting from Pollinations: {url[:60]}...")
        
        response = requests.get(url, timeout=60, stream=True)
        response.raise_for_status()
        
        # Save image
        with open(output_path, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                if chunk:
                    f.write(chunk)
        
        file_size_kb = os.path.getsize(output_path) / 1024
        print(f"{Colors.GREEN}  ✅ Saved: {output_path} ({file_size_kb:.1f} KB){Colors.RESET}")
        return True
    
    except requests.exceptions.RequestException as e:
        print(f"{Colors.RED}  ❌ Request failed: {str(e)}{Colors.RESET}")
        return False
    except Exception as e:
        print(f"{Colors.RED}  ❌ Error: {str(e)}{Colors.RESET}")
        return False

def generate_svg_icon(prompt, output_path):
    """
    For SVG, we'll create a template-based placeholder.
    In production, you'd use a dedicated SVG API or Figma plugin.
    """
    try:
        # Simple SVG template for accessibility icon
        svg_template = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#2D4A2F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <!-- Wheelchair user -->
  <circle cx="12" cy="5" r="2"/>
  <path d="M9 9h6"/>
  <path d="M9 9c-2 0-3 2-3 5v3c0 1 0.5 1.5 1.5 1.5"/>
  <path d="M15 9c2 0 3 2 3 5v3c0 1-0.5 1.5-1.5 1.5"/>
  <!-- Leaf accent -->
  <path d="M18 12c1-1.5 2-2 3-1.5"/>
  <path d="M19 11c0.5 0.5 0.5 1.5 0 2"/>
</svg>'''
        
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(svg_template)
        
        print(f"{Colors.GREEN}  ✅ SVG template created: {output_path}{Colors.RESET}")
        return True
    
    except Exception as e:
        print(f"{Colors.RED}  ❌ SVG generation failed: {str(e)}{Colors.RESET}")
        return False

def log_generation(manifest, results, log_path):
    """Log generation results to markdown"""
    ensure_output_dir(os.path.dirname(log_path))
    
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    # Append to log
    with open(log_path, 'a', encoding='utf-8') as f:
        f.write(f"\n## Generation Run — {timestamp}\n\n")
        
        for asset_id, result in results.items():
            status = "✅ SUCCESS" if result['success'] else "❌ FAILED"
            f.write(f"- **{asset_id}**: {status}\n")
            if result.get('error'):
                f.write(f"  - Error: {result['error']}\n")
            if result.get('path'):
                f.write(f"  - Path: {result['path']}\n")
            if result.get('size_kb'):
                f.write(f"  - Size: {result['size_kb']:.1f} KB\n")

def main():
    print(f"\n{Colors.BLUE}🎨 Tili Design System — Asset Generator{Colors.RESET}\n")
    
    # Load manifest
    manifest = load_manifest()
    config = manifest['config']
    output_dir = config['output_directory']
    log_file = config['log_file']
    skip_existing = config.get('skip_existing', True)
    
    ensure_output_dir(output_dir)
    
    results = {}
    success_count = 0
    skipped_count = 0
    failed_count = 0
    
    # Process each asset
    for asset in manifest['assets']:
        asset_id = asset['id']
        output_filename = asset['output_filename']
        output_path = os.path.join(output_dir, output_filename)
        asset_type = asset['type']
        
        print(f"\n{Colors.BLUE}→{Colors.RESET} {asset_id}")
        print(f"  Category: {asset['category']}")
        print(f"  Type: {asset_type}")
        
        # Check if file exists
        if os.path.exists(output_path) and skip_existing:
            print(f"{Colors.YELLOW}  ⊘ Already exists (skipping){Colors.RESET}")
            results[asset_id] = {'success': True, 'skipped': True, 'path': output_path}
            skipped_count += 1
            continue
        
        # Generate based on type
        if asset_type == 'image':
            success = generate_image_pollinations(asset['prompt'], output_path, asset['dimensions'])
        elif asset_type == 'icon_svg':
            success = generate_svg_icon(asset['prompt'], output_path)
        else:
            print(f"{Colors.RED}  ❌ Unknown type: {asset_type}{Colors.RESET}")
            success = False
        
        # Track results
        result = {
            'success': success,
            'path': output_path if success else None,
            'size_kb': os.path.getsize(output_path) / 1024 if success and os.path.exists(output_path) else None,
            'timestamp': datetime.now().isoformat()
        }
        results[asset_id] = result
        
        if success:
            success_count += 1
            # Update manifest status
            for a in manifest['assets']:
                if a['id'] == asset_id:
                    a['status'] = 'generated'
                    a['created_at'] = result['timestamp']
        else:
            failed_count += 1
            result['error'] = f"Generation failed for {asset_type}"
            results[asset_id]['error'] = result['error']
    
    # Log results
    log_generation(manifest, results, log_file)
    
    # Print summary
    print(f"\n{Colors.BLUE}📊 Summary{Colors.RESET}")
    print(f"  {Colors.GREEN}✅ Generated: {success_count}{Colors.RESET}")
    print(f"  {Colors.YELLOW}⊘ Skipped: {skipped_count}{Colors.RESET}")
    print(f"  {Colors.RED}❌ Failed: {failed_count}{Colors.RESET}")
    print(f"\n📝 Log saved to: {log_file}\n")
    
    # Save updated manifest
    with open('assets-manifest.json', 'w', encoding='utf-8') as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    
    print(f"{Colors.GREEN}✅ Manifest updated: assets-manifest.json{Colors.RESET}\n")
    
    return 0 if failed_count == 0 else 1

if __name__ == '__main__':
    sys.exit(main())
