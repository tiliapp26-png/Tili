import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Zap } from 'lucide-react';

/**
 * WordPress Integration Component
 * פקד להתחברות ל-WordPress והורדת תבניות
 */
export function WordPressIntegration() {
  const [siteUrl, setSiteUrl] = useState('https://example.com');
  const [username, setUsername] = useState('admin');
  const [appPassword, setAppPassword] = useState('');
  const [isConfigured, setIsConfigured] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfigure = () => {
    if (!siteUrl || !username || !appPassword) {
      alert('Please fill in all fields');
      return;
    }
    setIsConfigured(true);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {!isConfigured ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-500" />
              Configure WordPress
            </CardTitle>
            <CardDescription>
              Set up your WordPress site connection to access templates
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Site URL</label>
              <Input
                placeholder="https://your-site.com"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input
                placeholder="WordPress username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">App Password</label>
              <Input
                type="password"
                placeholder="Application password"
                value={appPassword}
                onChange={(e) => setAppPassword(e.target.value)}
              />
              <p className="text-xs text-gray-500">
                Generate in WordPress: Users → Your Profile → Application Passwords
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-md p-3 flex gap-2 text-sm text-blue-800">
              <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <div>
                <strong>How to get App Password:</strong>
                <ol className="list-decimal list-inside mt-1 ml-1">
                  <li>Log in to WordPress Admin</li>
                  <li>Go to Users → Your Profile</li>
                  <li>Scroll to Application Passwords</li>
                  <li>Create new password for "Kiro"</li>
                  <li>Copy and paste here</li>
                </ol>
              </div>
            </div>

            <Button onClick={handleConfigure} className="w-full">
              Save Configuration
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>✓ WordPress Connected</CardTitle>
            <CardDescription>
              {siteUrl} as {username}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-gray-600 space-y-2">
              <p>
                Use the CLI tool to fetch your templates:
              </p>
              <div className="bg-gray-900 text-gray-100 p-4 rounded-md font-mono text-xs overflow-x-auto">
                <div>npm run cli:wordpress list-templates</div>
                <div className="mt-2 text-gray-500"># or</div>
                <div className="mt-2">npm run cli:wordpress export-all</div>
              </div>
            </div>

            <div className="text-sm text-gray-600 space-y-2">
              <p>Or set environment variables and use directly:</p>
              <div className="bg-gray-900 text-gray-100 p-4 rounded-md font-mono text-xs overflow-x-auto">
                <div>export WORDPRESS_URL="{siteUrl}"</div>
                <div>export WORDPRESS_USER="{username}"</div>
                <div>export WORDPRESS_APP_PASSWORD="your_password"</div>
                <div className="mt-2 text-gray-500"># then</div>
                <div className="mt-2">node wordpress-templates-cli.mjs list-templates</div>
              </div>
            </div>

            <Button
              onClick={() => setIsConfigured(false)}
              variant="outline"
              className="w-full"
            >
              Change Configuration
            </Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Available Commands</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between items-start">
            <div>
              <Badge>list-templates</Badge>
              <p className="text-xs text-gray-600 mt-1">List all templates</p>
            </div>
          </div>
          <div className="flex justify-between items-start">
            <div>
              <Badge>export-all</Badge>
              <p className="text-xs text-gray-600 mt-1">Export as JSON</p>
            </div>
          </div>
          <div className="flex justify-between items-start">
            <div>
              <Badge>export-html</Badge>
              <p className="text-xs text-gray-600 mt-1">Export as HTML</p>
            </div>
          </div>
          <div className="flex justify-between items-start">
            <div>
              <Badge>get-patterns</Badge>
              <p className="text-xs text-gray-600 mt-1">Get block patterns</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
