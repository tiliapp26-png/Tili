#!/usr/bin/env node

/**
 * Tili Image Optimization Script
 * Converts images to WebP format with responsive sizes
 * Usage: node scripts/optimize-images.js [--force] [--input DIR] [--output DIR]
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');
const { readdir, mkdir } = require('fs').promises;

// Configuration
const config = {
  inputDir: process.argv.includes('--input') 
    ? process.argv[process.argv.indexOf('--input') + 1]
    : './assets/approved/images',
  outputDir: process.argv.includes('--output')
    ? process.argv[process.argv.indexOf('--output') + 1]
    : './public/images/optimized',
  force: process.argv.includes('--force'),
  quality: 80,
  sizes: {
    thumbnail: 240,
    card: 480,
    medium: 768,
    large: 1200,
    hero: 1920
  }
};

// Log colors
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function ensureDir(dir) {
  try {
    await mkdir(dir, { recursive: true });
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
}

async function getImageFiles(dir) {
  try {
    const files = await readdir(dir);
    return files.filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
  } catch (err) {
    log(`❌ Cannot read directory ${dir}: ${err.message}`, 'red');
    return [];
  }
}

async function optimizeImage(inputPath, outputDir, filename) {
  const name = path.parse(filename).name;
  const stats = { processed: 0, skipped: 0, errors: 0 };

  try {
    // Check if already optimized
    const outputWebP = path.join(outputDir, `${name}.webp`);
    if (fs.existsSync(outputWebP) && !config.force) {
      log(`⏭️  Skipping ${filename} (already optimized)`, 'yellow');
      stats.skipped++;
      return stats;
    }

    // Get image metadata
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    const originalSize = fs.statSync(inputPath).size / 1024;

    log(`\n📸 Processing: ${filename} (${originalSize.toFixed(1)} KB)`, 'cyan');

    // Generate multiple responsive sizes
    const baseImage = sharp(inputPath);
    const webpPath = path.join(outputDir, `${name}.webp`);
    
    // Write main WebP (up to 1200px for web)
    const targetWidth = Math.min(metadata.width, 1200);
    await baseImage
      .resize(targetWidth, null, { withoutEnlargement: true })
      .webp({ quality: config.quality })
      .toFile(webpPath);

    const optimizedSize = fs.statSync(webpPath).size / 1024;
    const reduction = (100 - (optimizedSize / originalSize) * 100).toFixed(1);

    log(
      `  ✅ WebP: ${optimizedSize.toFixed(1)} KB (${reduction}% reduction)`,
      'green'
    );

    // Generate poster image (smaller version for video fallbacks)
    const posterPath = path.join(outputDir, `${name}-poster.webp`);
    await sharp(inputPath)
      .resize(640, 480, { 
        fit: 'cover',
        position: 'center'
      })
      .webp({ quality: 75 })
      .toFile(posterPath);

    const posterSize = fs.statSync(posterPath).size / 1024;
    log(`  🎬 Poster: ${posterSize.toFixed(1)} KB`, 'green');

    stats.processed++;
    return stats;
  } catch (err) {
    log(`  ❌ Error: ${err.message}`, 'red');
    stats.errors++;
    return stats;
  }
}

async function main() {
  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║          Tili Image Optimization Script v1.0               ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝\n', 'cyan');

  // Verify input directory exists
  if (!fs.existsSync(config.inputDir)) {
    log(`❌ Input directory not found: ${config.inputDir}`, 'red');
    log(`\nCreate the directory or use: node scripts/optimize-images.js --input /path/to/images`, 'yellow');
    process.exit(1);
  }

  // Create output directory
  await ensureDir(config.outputDir);

  log(`📂 Input:  ${config.inputDir}`, 'blue');
  log(`📂 Output: ${config.outputDir}`, 'blue');
  log(`⚙️  Quality: ${config.quality}%\n`, 'blue');

  // Get all image files
  const files = await getImageFiles(config.inputDir);
  if (files.length === 0) {
    log('⚠️  No images found in input directory', 'yellow');
    process.exit(0);
  }

  log(`Found ${files.length} image(s) to process\n`, 'green');

  // Process each image
  let totalProcessed = 0;
  let totalSkipped = 0;
  let totalErrors = 0;

  for (const file of files) {
    const inputPath = path.join(config.inputDir, file);
    const stats = await optimizeImage(inputPath, config.outputDir, file);
    totalProcessed += stats.processed;
    totalSkipped += stats.skipped;
    totalErrors += stats.errors;
  }

  // Summary
  log('\n' + '═'.repeat(60), 'cyan');
  log('📊 Summary:', 'cyan');
  log(`  ✅ Processed: ${totalProcessed}`, 'green');
  log(`  ⏭️  Skipped: ${totalSkipped}`, 'yellow');
  log(`  ❌ Errors: ${totalErrors}`, 'red');
  log(`  📂 Output: ${config.outputDir}`, 'blue');
  log('═'.repeat(60) + '\n', 'cyan');

  if (totalErrors === 0) {
    log('🎉 All images optimized successfully!', 'green');
  } else {
    log(`⚠️  ${totalErrors} error(s) occurred during processing`, 'yellow');
  }
}

main().catch(err => {
  log(`\n❌ Fatal error: ${err.message}`, 'red');
  process.exit(1);
});
