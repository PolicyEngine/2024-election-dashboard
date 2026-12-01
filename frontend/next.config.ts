import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH !== undefined
  ? process.env.NEXT_PUBLIC_BASE_PATH
  : '/us/2024-election-calculator';

const PUBLIC_URL = 'https://www.policyengine.org/us/2024-election-calculator';
const directVisit = [
  {
    type: 'header' as const,
    key: 'x-forwarded-host',
    value: '2024-election-dashboard-omega\\.vercel\\.app',
  },
];

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async redirects() {
    return [
      // Match the host root outside the base path.
      {
        source: '/',
        basePath: false,
        has: directVisit,
        destination: PUBLIC_URL,
        permanent: true,
      },
      // Send the bare base path straight to the URL without a trailing slash.
      {
        source: '/',
        has: directVisit,
        destination: PUBLIC_URL,
        permanent: true,
      },
      {
        source: '/:path*',
        has: directVisit,
        destination: `${PUBLIC_URL}/:path*`,
        permanent: true,
      },
    ];
  },
  // Mantine and react-plotly.js ship CJS interop and rely on browser globals.
  // Transpiling them through Next's pipeline avoids ESM/CJS mismatch errors
  // during build.
  transpilePackages: ['@mantine/core', '@mantine/hooks'],
  // Pin the workspace root so Turbopack does not silently pick up a stray
  // lockfile from a parent directory during local development or CI.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
