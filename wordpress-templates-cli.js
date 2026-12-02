#!/usr/bin/env node

/**
 * WordPress Templates CLI
 * Command-line tool to fetch and manage templates from WordPress
 */

import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';
import { URL } from 'url';
import { fileURLToPath } from 'url';

// Configuration
const WORDPRESS_URL = process.env.WORDPRESS_URL || 'https://example.com';
const WORDPRESS_USER = process.env.WORDPRESS_USER || '';
const WORDPRESS_PASSWORD =
  process.env.WORDPRESS_APP_PASSWORD || process.env.WORDPRESS_PASSWORD || '';

/**
 * Make request to WordPress REST API
 */
function makeRequest(endpoint, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const wordpressUrl = new URL(`/wp-json${endpoint}`, WORDPRESS_URL);

    const auth = Buffer.from(`${WORDPRESS_USER}:${WORDPRESS_PASSWORD}`).toString(
      'base64'
    );

    const options = {
      method,
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
    };

    const protocol = wordpressUrl.protocol === 'https:' ? https : http;
    const req = protocol.request(wordpressUrl, options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error(`Failed to parse response: ${e.message}`));
        }
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }

    req.end();
  });
}

/**
 * Save templates to file
 */
function saveToFile(data, filename) {
  const outputPath = path.join(process.cwd(), filename);
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
  console.log(`✓ Saved to ${filename}`);
}

/**
 * Commands
 */
const commands = {
  'list-templates': async () => {
    console.log('Fetching templates from WordPress...');
    try {
      const templates = await makeRequest('/wp/v2/templates?per_page=100');
      console.log(`Found ${templates.length} templates:\n`);
      templates.forEach((t) => {
        console.log(`  ${t.id}`);
        console.log(`    Title: ${t.title}`);
        console.log(`    Status: ${t.status}\n`);
      });
      return templates;
    } catch (error) {
      console.error('Error fetching templates:', error.message);
      process.exit(1);
    }
  },

  'export-all': async () => {
    console.log('Exporting all templates...');
    try {
      const templates = await makeRequest('/wp/v2/templates?per_page=100');

      const exportData = {
        exportDate: new Date().toISOString(),
        siteUrl: WORDPRESS_URL,
        templateCount: templates.length,
        templates: templates.map((t) => ({
          id: t.id,
          title: t.title,
          slug: t.slug,
          type: t.type,
          content: t.content?.raw || t.content || '',
          status: t.status,
          modified: t.modified,
        })),
      };

      saveToFile(exportData, 'wordpress-templates-export.json');
      console.log(`✓ Exported ${templates.length} templates`);
    } catch (error) {
      console.error('Error exporting templates:', error.message);
      process.exit(1);
    }
  },

  'export-html': async () => {
    console.log('Exporting templates as HTML...');
    try {
      const templates = await makeRequest('/wp/v2/templates?per_page=100');

      const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>WordPress Templates Export</title>
  <style>
    body { font-family: sans-serif; margin: 20px; }
    .template { margin: 30px 0; border: 1px solid #ddd; padding: 20px; }
    h2 { margin-top: 0; }
    .template-info { color: #666; font-size: 0.9em; }
    .template-content { background: #f5f5f5; padding: 10px; overflow-x: auto; }
  </style>
</head>
<body>
  <h1>WordPress Templates Export</h1>
  <p>Exported from: <strong>${WORDPRESS_URL}</strong></p>
  <p>Export date: <strong>${new Date().toISOString()}</strong></p>
  <p>Total templates: <strong>${templates.length}</strong></p>

  ${templates
    .map(
      (t) => `
  <div class="template">
    <h2>${t.title}</h2>
    <div class="template-info">
      <p><strong>ID:</strong> ${t.id}</p>
      <p><strong>Slug:</strong> ${t.slug}</p>
      <p><strong>Type:</strong> ${t.type}</p>
      <p><strong>Status:</strong> ${t.status}</p>
      <p><strong>Modified:</strong> ${t.modified}</p>
    </div>
    <div class="template-content">
      <pre>${(t.content?.raw || t.content || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
    </div>
  </div>
  `
    )
    .join('')}
</body>
</html>`;

      fs.writeFileSync('wordpress-templates-export.html', htmlContent);
      console.log(`✓ Exported ${templates.length} templates to HTML`);
    } catch (error) {
      console.error('Error exporting templates:', error.message);
      process.exit(1);
    }
  },

  'get-patterns': async () => {
    console.log('Fetching block patterns...');
    try {
      const patterns = await makeRequest('/wp/v2/block-patterns/patterns');
      console.log(`Found ${patterns.length} patterns:\n`);

      const patternsData = {
        exportDate: new Date().toISOString(),
        siteUrl: WORDPRESS_URL,
        patternCount: patterns.length,
        patterns: patterns.map((p) => ({
          name: p.name,
          title: p.title,
          description: p.description || '',
          categories: p.categories || [],
          content: p.content,
        })),
      };

      saveToFile(patternsData, 'wordpress-patterns-export.json');
      console.log(`✓ Exported ${patterns.length} patterns`);
    } catch (error) {
      console.error('Error fetching patterns:', error.message);
      process.exit(1);
    }
  },

  'check-connection': async () => {
    console.log('Checking WordPress connection...');
    try {
      await makeRequest('/wp/v2');
      console.log('✓ Successfully connected to WordPress');
      console.log(`  Site URL: ${WORDPRESS_URL}`);
      console.log(`  User: ${WORDPRESS_USER}`);
    } catch (error) {
      console.error('✗ Failed to connect:', error.message);
      process.exit(1);
    }
  },
};

/**
 * Main
 */
const args = process.argv.slice(2);
const command = args[0];

if (!command || command === 'help') {
  console.log(`
WordPress Templates CLI

Usage: node wordpress-templates-cli.js <command>

Commands:
  list-templates    List all templates
  export-all        Export all templates as JSON
  export-html       Export all templates as HTML
  get-patterns      Export all block patterns
  check-connection  Verify WordPress connection
  help              Show this help message

Environment Variables:
  WORDPRESS_URL               WordPress site URL (default: https://example.com)
  WORDPRESS_USER              WordPress username
  WORDPRESS_APP_PASSWORD      App password (recommended)
  WORDPRESS_PASSWORD          User password (fallback)

Example:
  WORDPRESS_URL=https://mysite.com \\
  WORDPRESS_USER=admin \\
  WORDPRESS_APP_PASSWORD=xxxx \\
  node wordpress-templates-cli.js export-all
  `);
  process.exit(0);
}

if (!commands[command]) {
  console.error(`Unknown command: ${command}`);
  console.error('Use "help" for available commands');
  process.exit(1);
}

commands[command]().catch((error) => {
  console.error('Error:', error.message);
  process.exit(1);
});
