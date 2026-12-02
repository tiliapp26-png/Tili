#!/usr/bin/env node

/**
 * WordPress MCP Server
 * Connects to WordPress REST API and retrieves site templates
 */

import http from 'http';
import https from 'https';
import url from 'url';

// Configuration - update these with your WordPress details
const CONFIG = {
  WORDPRESS_URL: process.env.WORDPRESS_URL || 'https://example.com',
  WORDPRESS_USER: process.env.WORDPRESS_USER || '',
  WORDPRESS_PASSWORD: process.env.WORDPRESS_PASSWORD || '',
  WORDPRESS_APP_PASSWORD: process.env.WORDPRESS_APP_PASSWORD || '',
};

// MCP Tool definitions
const tools = [
  {
    name: 'get_all_templates',
    description: 'Fetch all available templates from WordPress',
    inputSchema: {
      type: 'object',
      properties: {
        template_type: {
          type: 'string',
          description: 'Filter by template type: all, theme, custom, pattern',
          enum: ['all', 'theme', 'custom', 'pattern'],
          default: 'all',
        },
      },
    },
  },
  {
    name: 'get_template_details',
    description: 'Get detailed information about a specific template',
    inputSchema: {
      type: 'object',
      properties: {
        template_id: {
          type: 'string',
          description: 'The template ID or slug',
        },
      },
      required: ['template_id'],
    },
  },
  {
    name: 'get_template_content',
    description: 'Get the full content/markup of a template',
    inputSchema: {
      type: 'object',
      properties: {
        template_id: {
          type: 'string',
          description: 'The template ID or slug',
        },
      },
      required: ['template_id'],
    },
  },
  {
    name: 'export_templates',
    description: 'Export templates as JSON files',
    inputSchema: {
      type: 'object',
      properties: {
        template_ids: {
          type: 'array',
          description: 'Array of template IDs to export',
          items: { type: 'string' },
        },
        format: {
          type: 'string',
          description: 'Export format: json or html',
          enum: ['json', 'html'],
          default: 'json',
        },
      },
    },
  },
  {
    name: 'search_templates',
    description: 'Search templates by name or description',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query',
        },
        limit: {
          type: 'number',
          description: 'Maximum results to return',
          default: 10,
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_block_patterns',
    description: 'Fetch all registered block patterns',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Filter by pattern category',
        },
      },
    },
  },
];

/**
 * Make authenticated requests to WordPress REST API
 */
async function makeWordPressRequest(endpoint, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const wordpressUrl = new URL(
      `/wp-json${endpoint}`,
      CONFIG.WORDPRESS_URL
    );

    const auth = Buffer.from(
      `${CONFIG.WORDPRESS_USER}:${CONFIG.WORDPRESS_APP_PASSWORD || CONFIG.WORDPRESS_PASSWORD}`
    ).toString('base64');

    const options = {
      method,
      headers: {
        'Authorization': `Basic ${auth}`,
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
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(JSON.parse(data));
          } else {
            reject(new Error(`WordPress API error: ${res.statusCode} - ${data}`));
          }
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
 * Tool implementations
 */
const toolImplementations = {
  async get_all_templates(args) {
    try {
      const templates = [];

      // Fetch theme templates
      if (args.template_type === 'all' || args.template_type === 'theme') {
        const themeTemplates = await makeWordPressRequest(
          '/wp/v2/templates?per_page=100'
        );
        templates.push(
          ...themeTemplates.map((t) => ({
            ...t,
            source: 'theme',
          }))
        );
      }

      // Fetch block patterns
      if (args.template_type === 'all' || args.template_type === 'pattern') {
        const patterns = await makeWordPressRequest(
          '/wp/v2/block-patterns/patterns'
        );
        templates.push(
          ...patterns.map((p) => ({
            ...p,
            source: 'pattern',
          }))
        );
      }

      return {
        success: true,
        total: templates.length,
        templates: templates.map((t) => ({
          id: t.id || t.name,
          title: t.title || t.title,
          description: t.description || '',
          source: t.source,
          screenshot: t.screenshot || null,
        })),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },

  async get_template_details(args) {
    try {
      const template = await makeWordPressRequest(`/wp/v2/templates/${args.template_id}`);
      return {
        success: true,
        template: {
          id: template.id,
          title: template.title,
          description: template.description || '',
          slug: template.slug,
          status: template.status,
          type: template.type,
          source: template.source || 'unknown',
          modified: template.modified,
          author: template.author,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },

  async get_template_content(args) {
    try {
      const template = await makeWordPressRequest(`/wp/v2/templates/${args.template_id}`);
      return {
        success: true,
        template_id: args.template_id,
        title: template.title,
        content: template.content?.raw || template.content || '',
        blocks: template.blocks || [],
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },

  async export_templates(args) {
    try {
      const templates = [];

      for (const templateId of args.template_ids) {
        const template = await makeWordPressRequest(`/wp/v2/templates/${templateId}`);
        templates.push(template);
      }

      if (args.format === 'json') {
        return {
          success: true,
          format: 'json',
          count: templates.length,
          templates,
        };
      } else {
        // HTML format - basic export
        const htmlExports = templates.map((t) => ({
          title: t.title,
          slug: t.slug,
          html: t.content?.raw || t.content || '',
        }));
        return {
          success: true,
          format: 'html',
          count: templates.length,
          templates: htmlExports,
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },

  async search_templates(args) {
    try {
      const allTemplates = await makeWordPressRequest(
        `/wp/v2/templates?search=${encodeURIComponent(args.query)}&per_page=${args.limit}`
      );
      return {
        success: true,
        query: args.query,
        results: allTemplates.map((t) => ({
          id: t.id,
          title: t.title,
          description: t.description || '',
        })),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },

  async get_block_patterns(args) {
    try {
      const patterns = await makeWordPressRequest('/wp/v2/block-patterns/patterns');
      let filtered = patterns;

      if (args.category) {
        filtered = patterns.filter((p) =>
          p.categories?.includes(args.category)
        );
      }

      return {
        success: true,
        total: filtered.length,
        patterns: filtered.map((p) => ({
          name: p.name,
          title: p.title,
          description: p.description || '',
          content: p.content,
          categories: p.categories || [],
        })),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },
};

/**
 * MCP Server implementation
 */
class WordPressMCPServer {
  constructor() {
    this.tools = tools;
  }

  async initialize() {
    // Verify WordPress connection
    try {
      await makeWordPressRequest('/wp/v2');
      console.log('✓ Connected to WordPress');
    } catch (error) {
      console.error('✗ Failed to connect to WordPress:', error.message);
      process.exit(1);
    }
  }

  async listTools() {
    return this.tools;
  }

  async callTool(name, args) {
    const implementation = toolImplementations[name];
    if (!implementation) {
      throw new Error(`Unknown tool: ${name}`);
    }
    return await implementation(args);
  }
}

/**
 * Main server loop
 */
async function main() {
  const server = new WordPressMCPServer();
  await server.initialize();

  // Handle stdin/stdout protocol
  process.stdin.setEncoding('utf8');

  let buffer = '';

  process.stdin.on('data', async (chunk) => {
    buffer += chunk;
    const lines = buffer.split('\n');
    buffer = lines[lines.length - 1];

    for (let i = 0; i < lines.length - 1; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      try {
        const request = JSON.parse(line);

        let response;
        if (request.method === 'tools/list') {
          response = {
            jsonrpc: '2.0',
            id: request.id,
            result: { tools: await server.listTools() },
          };
        } else if (request.method === 'tools/call') {
          const result = await server.callTool(
            request.params.name,
            request.params.arguments
          );
          response = {
            jsonrpc: '2.0',
            id: request.id,
            result,
          };
        } else {
          response = {
            jsonrpc: '2.0',
            id: request.id,
            error: { code: -32601, message: 'Method not found' },
          };
        }

        process.stdout.write(JSON.stringify(response) + '\n');
      } catch (error) {
        process.stdout.write(
          JSON.stringify({
            jsonrpc: '2.0',
            id: request?.id,
            error: { code: -32603, message: error.message },
          }) + '\n'
        );
      }
    }
  });

  console.error('WordPress MCP Server started. Waiting for requests...');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
