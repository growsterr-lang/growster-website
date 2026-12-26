/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old addresses keep working, with any ad tags they carry
  redirects: async () => [
    { source: '/portfolio', destination: '/work', permanent: false },
    { source: '/pcv', destination: '/creative-volume', permanent: false },
  ],
  headers: async () => [{ source: '/site/a/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }],
}
module.exports = nextConfig
