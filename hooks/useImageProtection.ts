import { useEffect } from 'react';

// Create a "corrupted" SVG with a warning message that matches the site's theme.
// This will be served to the user if they attempt to right-click or save.
const fakeSvgData = `
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200" viewBox="0 0 400 200">
  <rect width="100%" height="100%" fill="#111827"/>
  <text x="50%" y="45%" font-family="Arial, sans-serif" font-size="24" fill="#e53e3e" text-anchor="middle" dominant-baseline="middle" font-weight="bold">
    ACCESS DENIED
  </text>
  <text x="50%" y="60%" font-family="Arial, sans-serif" font-size="16" fill="#a0aec0" text-anchor="middle" dominant-baseline="middle">
    This content is protected.
  </text>
</svg>
`;

const triggerFakeDownload = () => {
  // btoa is a browser API, check for window to avoid SSR issues.
  if (typeof window === 'undefined') return;

  const fakeSvgBase64 = `data:image/svg+xml;base64,${window.btoa(fakeSvgData)}`;
  
  const link = document.createElement('a');
  link.href = fakeSvgBase64;
  
  // Use the custom .dgdsc extension as requested
  link.download = `protected-image-${Date.now()}.dgdsc`;
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


export const useImageProtection = () => {
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      triggerFakeDownload();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // For Mac, check metaKey for Command key. For others, check ctrlKey.
      const ctrlOrCmd = e.metaKey || e.ctrlKey;

      // Disable F12, Ctrl/Cmd+Shift+I/J/C, Ctrl/Cmd+U
      if (
        e.key === 'F12' ||
        (ctrlOrCmd && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
        (ctrlOrCmd && e.key.toUpperCase() === 'U')
      ) {
        e.preventDefault();
      }
      
      // Intercept Ctrl/Cmd+S and trigger fake download
      if (ctrlOrCmd && e.key.toUpperCase() === 'S') {
        e.preventDefault();
        triggerFakeDownload();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    // Apply styles to body to prevent selection
    document.body.style.userSelect = 'none';

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.userSelect = 'auto';
    };
  }, []);
};