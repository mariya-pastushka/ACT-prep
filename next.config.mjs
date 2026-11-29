import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

export default function nextConfig(phase) {
  const config = {
    distDir: process.env.ACT_BUILD_DIR || '.next',
    images: { unoptimized: true },
  };

  // The hosts resolve exported SAT pages by clean URL. Next dev serves them by filename.
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      ...config,
      async rewrites() {
        return [
          { source: '/sat', destination: '/sat/index.html' },
          { source: '/sat/resources', destination: '/sat/resources.html' },
          { source: '/sat/mockingjay', destination: '/sat/mockingjay.html' },
          { source: '/sat/cross-text-connections', destination: '/sat/cross-text-connections.html' },
        ];
      },
    };
  }

  return { ...config, output: 'export' };
}
