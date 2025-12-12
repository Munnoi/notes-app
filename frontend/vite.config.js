/**
 * Vite Configuration File
 * Vite is a modern build tool that provides fast development server and optimized builds
 */

// Import the defineConfig helper for better TypeScript support
import { defineConfig } from 'vite'

// Import React plugin for Vite
// This enables React Fast Refresh for instant updates during development
import react from '@vitejs/plugin-react'

// Export the configuration
export default defineConfig({
  // Register the React plugin
  plugins: [react()],

  // Development server configuration
  server: {
    // Port to run the dev server on
    port: 5173,

    // Automatically open browser when server starts
    open: true,
  },
})
