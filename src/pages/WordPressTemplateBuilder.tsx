import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Download, Eye, Code } from 'lucide-react';

interface Template {
  id: string;
  title: string;
  description: string;
  type?: string;
  status?: string;
}

interface BlockPattern {
  name: string;
  title: string;
  description: string;
  content: string;
  categories: string[];
}

export function WordPressTemplateBuilder() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [patterns, setPatterns] = useState<BlockPattern[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [templateContent, setTemplateContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [site, setSite] = useState({
    title: 'My Website',
    description: 'Built with WordPress Templates',
    templates: [] as string[],
  });

  // Fetch all templates
  const fetchTemplates = async () => {
    setLoading(true);
    try {
      // This would call the MCP tool in a real implementation
      // For now, we'll show demo data
      const demoTemplates: Template[] = [
        {
          id: 'home',
          title: 'Home Page',
          description: 'Main homepage template',
          type: 'wp_template',
          status: 'publish',
        },
        {
          id: 'about',
          title: 'About Page',
          description: 'About page template',
          type: 'wp_template',
          status: 'publish',
        },
        {
          id: 'archive',
          title: 'Archive',
          description: 'Archive page template',
          type: 'wp_template',
          status: 'publish',
        },
        {
          id: 'single',
          title: 'Single Post',
          description: 'Single post template',
          type: 'wp_template',
          status: 'publish',
        },
        {
          id: 'contact',
          title: 'Contact Page',
          description: 'Contact form template',
          type: 'wp_template',
          status: 'publish',
        },
      ];
      setTemplates(demoTemplates);
    } catch (error) {
      console.error('Error fetching templates:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch block patterns
  const fetchPatterns = async () => {
    setLoading(true);
    try {
      const demoPatterns: BlockPattern[] = [
        {
          name: 'hero-section',
          title: 'Hero Section',
          description: 'Large hero with title and CTA',
          content: '<!-- Hero Section -->',
          categories: ['headers', 'hero'],
        },
        {
          name: 'features-grid',
          title: 'Features Grid',
          description: '3-column feature grid',
          content: '<!-- Features Grid -->',
          categories: ['features'],
        },
        {
          name: 'testimonials',
          title: 'Testimonials',
          description: 'Customer testimonials section',
          content: '<!-- Testimonials -->',
          categories: ['testimonials', 'social'],
        },
        {
          name: 'cta-banner',
          title: 'CTA Banner',
          description: 'Call-to-action banner',
          content: '<!-- CTA Banner -->',
          categories: ['call-to-action'],
        },
        {
          name: 'footer',
          title: 'Footer',
          description: 'Site footer',
          content: '<!-- Footer -->',
          categories: ['footer'],
        },
      ];
      setPatterns(demoPatterns);
    } catch (error) {
      console.error('Error fetching patterns:', error);
    } finally {
      setLoading(false);
    }
  };

  // View template content
  const viewTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setTemplateContent(`
<!-- Template: ${template.title} -->
<div class="template-${template.id}">
  <h1>${template.title}</h1>
  <p>${template.description}</p>
  <!-- Template content would be rendered here -->
</div>
    `.trim());
  };

  // Add template to site
  const addTemplateToSite = (templateId: string) => {
    setSite({
      ...site,
      templates: [...site.templates, templateId],
    });
  };

  // Remove template from site
  const removeTemplateFromSite = (templateId: string) => {
    setSite({
      ...site,
      templates: site.templates.filter((t) => t !== templateId),
    });
  };

  // Search templates
  const filteredTemplates = templates.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full space-y-6 p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">WordPress Template Builder</h1>
        <p className="text-gray-600">
          Browse WordPress templates and design your site
        </p>
      </div>

      <Tabs defaultValue="templates" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="patterns">Patterns</TabsTrigger>
          <TabsTrigger value="preview">Site Preview</TabsTrigger>
        </TabsList>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-4">
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={fetchTemplates} disabled={loading}>
              {loading ? 'Loading...' : 'Fetch Templates'}
            </Button>
          </div>

          {filteredTemplates.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center text-gray-500">
                {templates.length === 0 ? (
                  <p>Click "Fetch Templates" to load WordPress templates</p>
                ) : (
                  <p>No templates match your search</p>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTemplates.map((template) => (
                <Card
                  key={template.id}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => viewTemplate(template)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex-1">
                        <CardTitle className="text-sm">{template.title}</CardTitle>
                        <CardDescription className="text-xs mt-1">
                          {template.description}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {template.type === 'wp_template' ? 'Template' : 'Custom'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          viewTemplate(template);
                        }}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          addTemplateToSite(template.id);
                        }}
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Patterns Tab */}
        <TabsContent value="patterns" className="space-y-4">
          <Button onClick={fetchPatterns} disabled={loading}>
            {loading ? 'Loading...' : 'Fetch Patterns'}
          </Button>

          {patterns.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center text-gray-500">
                Click "Fetch Patterns" to load block patterns
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {patterns.map((pattern) => (
                <Card key={pattern.name}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">{pattern.title}</CardTitle>
                    <CardDescription className="text-xs">
                      {pattern.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {pattern.categories.map((cat) => (
                        <Badge key={cat} variant="secondary" className="text-xs">
                          {cat}
                        </Badge>
                      ))}
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <Code className="h-3 w-3 mr-1" />
                      View Code
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Site Preview Tab */}
        <TabsContent value="preview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Site Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Site Title</label>
                <Input
                  value={site.title}
                  onChange={(e) => setSite({ ...site, title: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Input
                  value={site.description}
                  onChange={(e) => setSite({ ...site, description: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Selected Templates ({site.templates.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {site.templates.length === 0 ? (
                <p className="text-gray-500 text-sm">No templates selected yet</p>
              ) : (
                site.templates.map((templateId) => {
                  const template = templates.find((t) => t.id === templateId);
                  return (
                    <div
                      key={templateId}
                      className="flex justify-between items-center p-3 bg-gray-50 rounded-md"
                    >
                      <div>
                        <p className="font-medium text-sm">{template?.title}</p>
                        <p className="text-xs text-gray-500">{template?.description}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeTemplateFromSite(templateId)}
                      >
                        Remove
                      </Button>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Template Content Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedTemplate ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {selectedTemplate.title}
                    </label>
                    <div className="bg-gray-50 p-4 rounded-md border font-mono text-xs overflow-x-auto">
                      <pre>{templateContent}</pre>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">
                  Select a template to view its content
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
