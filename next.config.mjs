export default {
 distDir: process.env.ACT_BUILD_DIR || '.next',
 images: {unoptimized: true},
 async rewrites() {
  return [
   {source: '/nish', destination: '/nish/index.html'},
   {source: '/nish/practice', destination: '/nish/practice.html'},
   {source: '/sat', destination: '/sat/index.html'},
   {source: '/sat/resources', destination: '/sat/resources.html'},
   {source: '/sat/mockingjay', destination: '/sat/mockingjay.html'},
   {source: '/sat/cross-text-connections', destination: '/sat/cross-text-connections.html'},
  ];
 },
};
