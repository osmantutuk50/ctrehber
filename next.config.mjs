/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  distDir: 'out',
  assetPrefix: '',
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default nextConfig
