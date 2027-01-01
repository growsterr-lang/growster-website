/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old addresses keep working, with any ad tags they carry
  redirects: async () => [
    { source: '/portfolio', destination: '/work', permanent: false },
    { source: '/pcv', destination: '/creative-volume', permanent: false },
  ],
  // Client pitch pages: plain HTML kept in public/, unlisted
  rewrites: async () => [
    { source: '/snitch/ip', destination: '/snitch/ip/index.html' },
    { source: '/snitch/men', destination: '/snitch/men/index.html' },
  ],
  headers: async () => [{ source: '/site/a/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }],
}
module.exports = nextConfig
