// Define a safe global fallback for wvcClient to prevent ReferenceError
// This runs before any component imports, ensuring wvcClient is always defined
declare global {
  interface Window {
    wvcClient?: any;
  }
}

// If wvcClient is not defined by 10Web editor, provide a safe stub
if (typeof window !== 'undefined' && !globalThis.wvcClient) {
  globalThis.wvcClient = new Proxy({}, {
    get: () => {
      // Return undefined for any property access instead of throwing
      return undefined;
    },
    apply: () => {
      // Handle function calls
      return Promise.resolve(undefined);
    },
  });
}

import { createRoot } from 'react-dom/client'
import './globals.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById("root")!).render(<App />);
