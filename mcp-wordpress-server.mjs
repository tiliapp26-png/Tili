#!/usr/bin/env node

/**
 * WordPress MCP Server - Full Implementation
 */

import { stdin, stdout, stderr } from 'process';
import https from 'https';
import http from 'http';
import { URL } from 'url';

// Configuration
const CONFIG = {
  WORDPRESS_URL: process.env.WORDPRESS_URL || 'https://example.com',
  WORDPRESS_USER: process.env.WORDPRESS_USER || 'admin',
  WORDPRESS_PASSWORD: process.env.WORDPRESS_PASSWORD || '',
  WORDPRESS_APP_PASSWORD: process.env.WORDPRESS_APP_PASSWORD || '',
};

const tools = [
  {
    name: 'get_all_templates',
    description: 'Fetch all available templates from WordPress',
    inputSchema: {
      type: 'object',
      properties: {
        template_type: {
          type: 'string',
          description: 'Filter by template type',
          enum: ['all', 'theme', 'custom', 'pattern'],
          default: 'all',
        },
      },
    },
  },
  {
    name: 'get_template_content',
    description: 'Get the full content of a template',
    inputSchema: {
      type: 'object',
      properties: {
        template_id: {
          type: 'string',
          description: 'The template ID',
        },
      },
      required: ['template_id'],
    },
  },
  {
    name: 'search_templates',
    description: 'Search templates by name',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_block_patterns',
    description: 'Get all block patterns',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Filter by category (optional)',
        },
      },
    },
  },
];

/**
 * Make WordPress API request
 */
async function makeWordPressRequest(endpoint) {
  return new Promise((resolve, reject) => {
    try {
      const wordpressUrl = new URL(`/wp-json${endpoint}`, CONFIG.WORDPRESS_URL);

      const auth = Buffer.from(
        `${CONFIG.WORDPRESS_USER}:${CONFIG.WORDPRESS_APP_PASSWORD || CONFIG.WORDPRESS_PASSWORD}`
      ).toString('base64');

      const options = {
        method: 'GET',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        timeout: 5000,
      };

      const protocol = wordpressUrl.protocol === 'https:' ? https : http;
      const req = protocol.request(wordpressUrl, options, (res) => {
        let data = '';

        res.on('data', (chunk) => {
          data += chunk;
        });

        res.on('end', () => {
          try {
            if (res.statusCode >= 200 && res.statusCode < 300) {
              resolve(JSON.parse(data));
            } else {
              reject(new Error(`API error ${res.statusCode}`));
            }
          } catch (e) {
            reject(new Error(`Parse error: ${e.message}`));
          }
        });
      });

      req.on('error', (err) => reject(err));
      req.on('timeout', () => {
        req.destroy();
        reject(new Error('Request timeout'));
      });

      req.end();
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Handle tool calls
 */
async function handleToolCall(name, args) {
  try {
    if (name === 'get_all_templates') {
      const templates = await makeWordPressRequest('/wp/v2/templates?per_page=50');
      return {
        success: true,
        templates: templates.map((t) => ({
          id: t.id,
          title: t.title?.rendered || t.title || 'Untitled',
          description: t.description || '',
          type: t.type,
          status: t.status,
        })),
      };
    }

    if (name === 'get_template_content') {
      const template = await makeWordPressRequest(`/wp/v2/templates/${args.template_id}`);
      return {
        success: true,
        id: template.id,
        title: template.title?.rendered || template.title,
        content: template.content?.raw || template.content || '',
        blocks: template.blocks || [],
      };
    }

    if (name === 'search_templates') {
      const templates = await makeWordPressRequest(
        `/wp/v2/templates?search=${encodeURIComponent(args.query)}&per_page=20`
      );
      return {
        success: true,
        query: args.query,
        results: templates.map((t) => ({
          id: t.id,
          title: t.title?.rendered || t.title,
          description: t.description || '',
        })),
      };
    }

    if (name === 'get_block_patterns') {
      const patterns = await makeWordPressRequest('/wp/v2/block-patterns/patterns');
      let filtered = patterns;
      if (args.category) {
        filtered = patterns.filter((p) => p.categories?.includes(args.category));
      }
      return {
        success: true,
        patterns: filtered.map((p) => ({
          name: p.name,
          title: p.title,
          description: p.description || '',
          content: p.content,
          categories: p.categories || [],
        })),
      };
    }

    return { error: 'Unknown tool' };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * Main server loop
 */
async function main() {
  stderr.write('[wordpress-mcp] Started\n');

  stdin.setEncoding('utf8');

  let buffer = '';

  stdin.on('data', async (chunk) => {
    buffer += chunk;
    const lines = buffer.split('\n');
    buffer = lines[lines.length - 1];

    for (let i = 0; i < lines.length - 1; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      try {
        const request = JSON.parse(line);
        let response = { jsonrpc: '2.0', id: request.id };

        if (request.method === 'tools/list') {
          response.result = { tools };
        } else if (request.method === 'tools/call') {
          const result = await handleToolCall(
            request.params.name,
            request.params.arguments || {}
          );
          response.result = result;
        } else if (request.method === 'initialize') {
          response.result = {
            protocolVersion: '2024-11-05',
            capabilities: { tools: {} },
            serverInfo: {
              name: 'wordpress-mcp',
              version: '1.0.0',
            },
          };
        } else {
          response.error = { code: -32601, message: 'Method not found' };
        }

        stdout.write(JSON.stringify(response) + '\n');
      } catch (error) {
        stdout.write(
          JSON.stringify({
            jsonrpc: '2.0',
            id: request?.id,
            error: { code: -32603, message: error.message },
          }) + '\n'
        );
      }
    }
  });

  stdin.on('end', () => process.exit(0));
  stdin.on('error', (err) => {
    stderr.write(`[wordpress-mcp] Error: ${err.message}\n`);
    process.exit(1);
  });

  process.stdin.resume();
}

main().catch((error) => {
  stderr.write(`[wordpress-mcp] Fatal: ${error.message}\n`);
  process.exit(1);
});
