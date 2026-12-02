import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Download, Search, RefreshCw } from 'lucide-react';

interface Template {
  id: string;
  title: string;
  description: string;
  source: string;
  screenshot?: string;
}

interface WordPressTemplateManagerProps {
  onTemplateSelect?: (template: Template) => void;
  autoLoad?: boolean;
}

export function WordPressTemplateManager({
  onTemplateSelect,
  autoLoad = false,
}: WordPressTemplateManagerProps) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTemplates, setFilteredTemplates] = useState<Template[]>([]);

  // Fetch templates from MCP server
  const fetchTemplates = async () => {
    setLoading(true);
    setError(null);

    try {
      // This would call your MCP server in production
      // For now, we show the UI structure
      const response = await fetch('/api/wordpress/templates', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch templates');
      }

      const data = await response.json();
      setTemplates(data.templates || []);
      setFilteredTemplates(data.templates || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      console.error('Error fetching templates:', err);
    } finally {
      setLoading(false);
    }
  };

  // Auto-load templates if requested
  useEffect(() => {
    if (autoLoad) {
      fetchTemplates();
    }
  }, [autoLoad]);

  // Filter templates based on search term
  useEffect(() => {
    const filtered = templates.filter((template) =>
      template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTemplates(filtered);
  }, [searchTerm, templates]);

  const handleExport = async (template: Template) => {
    try {
      const response = await fetch(`/api/wordpress/templates/${template.id}/export`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ format: 'json' }),
      });

      if (!response.ok) {
        throw new Error('Failed to export template');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${template.id}.json`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('Error exporting template:', err);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>WordPress Templates</CardTitle>
          <CardDescription>
            Browse and manage templates from your WordPress site
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search and Controls */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Button onClick={fetchTemplates} disabled={loading} variant="outline">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh
                </>
              )}
            </Button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-md text-red-800">
              {error}
            </div>
          )}

          {/* Templates Grid */}
          {!loading && templates.length === 0 && !error && (
            <div className="text-center py-8 text-gray-500">
              {autoLoad ? 'No templates found' : 'Click Refresh to load templates'}
            </div>
          )}

          {filteredTemplates.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTemplates.map((template) => (
                <Card key={template.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <CardTitle className="text-sm">{template.title}</CardTitle>
                        <CardDescription className="text-xs mt-1">
                          {template.description || 'No description'}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {template.source}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {template.screenshot && (
                      <img
                        src={template.screenshot}
                        alt={template.title}
                        className="w-full h-32 object-cover rounded border"
                      />
                    )}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => onTemplateSelect?.(template)}
                      >
                        Select
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleExport(template)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {searchTerm && filteredTemplates.length === 0 && templates.length > 0 && (
            <div className="text-center py-8 text-gray-500">
              No templates match your search
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats */}
      {templates.length > 0 && (
        <div className="text-sm text-gray-600">
          Showing {filteredTemplates.length} of {templates.length} templates
        </div>
      )}
    </div>
  );
}
