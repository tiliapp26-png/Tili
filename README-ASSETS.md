# Tili Asset Generation Script

## Quick Start — 3 Steps to Run

```bash
# 1. Install requests (one-time only)
pip3 install requests

# 2. Run the generator
python3 generate-assets.py

# 3. Check output
ls -lh assets/raw/images/
cat assets/raw/GENERATION_LOG.md
```

---

## What It Does

1. **Reads** `assets-manifest.json` for image prompts and metadata
2. **Generates** images using **Pollinations AI** (free, no API key needed)
3. **Saves** to `assets/raw/images/` with auto-naming
4. **Logs** each run to `assets/raw/GENERATION_LOG.md`
5. **Updates** `assets-manifest.json` with timestamps and status

---

## Configuration

### Edit `assets-manifest.json` to add more assets:

```json
{
  "assets": [
    {
      "id": "my-image-id",
      "name": "Human-readable name",
      "type": "image",  // or "icon_svg"
      "category": "hero",
      "prompt": "Detailed, specific prompt describing what you want...",
      "dimensions": "1200x900",
      "aspect_ratio": "4:3",
      "output_filename": "my-image-1200x900.webp",
      "status": "pending",
      "created_at": null
    }
  ],
  "config": {
    "image_provider": "pollinations",
    "output_directory": "assets/raw/images",
    "skip_existing": true,  // Skip if file already exists
    "log_file": "assets/raw/GENERATION_LOG.md"
  }
}
```

---

## Features

✅ **Skips existing files** — Run multiple times without re-generating  
✅ **Detailed logging** — Every run tracked in `GENERATION_LOG.md`  
✅ **No API keys** — Pollinations.ai is free and anonymous  
✅ **SVG support** — Templates for icon generation  
✅ **Auto-naming** — Files organized by category  
✅ **Error handling** — Clear feedback on successes/failures  

---

## Image Prompt Tips

**Use specific, visual language:**
- ✅ "Warm family of 3 hiking on stone trail between olive trees, golden hour, modest clothing"
- ❌ "Family hiking"

**Reference style guide:**
- ✅ "Warm, organic, no AI-generic look, authentic Middle Eastern setting"
- ❌ "Nice photo"

**Composition matters:**
- ✅ "Composition: family center-right, trail leading distance, sky 30%"
- ❌ "Take a photo"

---

## Troubleshooting

**"Module requests not found"**
```bash
pip3 install requests
```

**"Connection timeout"**
- Pollinations might be slow. Wait 60s and retry.

**"Empty image generated"**
- Prompt might be too vague or controversial. Try a simpler version.

**Want to skip a file and regenerate?**
```bash
rm assets/raw/images/my-image-1200x900.webp
# Edit assets-manifest.json to set status: "pending"
python3 generate-assets.py
```

---

## Next Steps

1. ✅ Run `python3 generate-assets.py` to generate all 4 initial assets
2. ✅ Check `assets/raw/images/` for the generated files
3. ✅ Review log at `assets/raw/GENERATION_LOG.md`
4. 🎨 Manually curate/edit images in `assets/approved/`
5. 🚀 Optimize and deploy to `assets/web/`

---

**Last Updated:** 2024
