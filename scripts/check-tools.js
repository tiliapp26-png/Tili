#!/usr/bin/env node

/**
 * Check available media tools
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const tools = {
  'ffmpeg': { cmd: 'ffmpeg -version', required: 'videos' },
  'ffprobe': { cmd: 'ffprobe -version', required: 'videos' },
  'node': { cmd: 'node --version', required: 'images' },
  'python3': { cmd: 'python3 --version', required: 'videos' },
  'sharp': { cmd: 'npm list sharp', required: 'images' }
};

console.log('\n📋 Checking media optimization tools...\n');

let allGood = true;

Object.entries(tools).forEach(([name, { cmd, required }]) => {
  try {
    execSync(cmd, { stdio: 'pipe' });
    console.log(`✅ ${name.padEnd(15)} - Ready (${required})`);
  } catch (err) {
    console.log(`❌ ${name.padEnd(15)} - Missing (${required})`);
    allGood = false;
  }
});

console.log('\n📂 Directory structure:\n');

const dirs = [
  './assets/raw/images',
  './assets/raw/videos',
  './assets/approved/images',
  './assets/approved/videos',
  './public/images/optimized',
  './public/videos',
  './scripts'
];

dirs.forEach(dir => {
  const exists = fs.existsSync(dir);
  console.log(`${exists ? '✅' : '📁'} ${dir}`);
});

console.log('\n📝 npm scripts available:\n');
const scripts = [
  'npm run optimize:images',
  'npm run optimize:images:force',
  'npm run optimize:videos',
  'npm run optimize:all'
];

scripts.forEach(script => {
  console.log(`  ${script}`);
});

if (!allGood) {
  console.log('\n⚠️  Some tools are missing. See OPTIMIZATION-GUIDE.md for setup.\n');
  process.exit(1);
}

console.log('\n🎉 All tools are ready!\n');
