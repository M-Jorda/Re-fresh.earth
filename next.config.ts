/** @type {import('next').NextConfig} */
const nextConfig = {
  // Démo hébergée en statique (Firebase Hosting)
  output: 'export',
  async headers() {
    return [
      {
        source: '/models/:path*',
        headers: [
          {
            key: 'Content-Type',
            value: 'model/gltf-binary',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig