export default {
 distDir: process.env.ACT_BUILD_DIR || '.next',
 images: {unoptimized: true},
 async redirects() {
  return [
   {source: '/toefl/index.html', destination: '/toefl', permanent: true},
   {source: '/lessons/toefl-test-:lesson(1|2|3)/:path*', destination: '/toefl/toefl-test-:lesson/:path*', permanent: true},
  ];
 },
 async rewrites() {
  return [
   {source: '/nish', destination: '/nish/index.html'},
   {source: '/nish/practice', destination: '/nish/practice.html'},
   {source: '/toefl', destination: '/toefl/index.html'},
   {source: '/sat', destination: '/sat/index.html'},
   {source: '/sat/resources', destination: '/sat/resources.html'},
   {source: '/sat/mockingjay', destination: '/sat/mockingjay.html'},
   {source: '/sat/cross-text-connections', destination: '/sat/cross-text-connections.html'},
  ];
 },
};
