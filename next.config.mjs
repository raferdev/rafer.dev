import { withContentCollections } from '@content-collections/next'

/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  pageExtensions: ['tsx', 'ts'],
  eslint: {
    ignoreDuringBuilds: true,
  },
  compress: true,
  compiler: {
    removeConsole: true,
  },

  webpack: (config) => {
    config.experiments.topLevelAwait = true

    return config
  },
  poweredByHeader: false,
}

// `next dev` only: send /api to a local comments service (comments/), the way
// nginx does in production. Static export ignores rewrites, so keep it out of
// builds.
if (process.env.NODE_ENV === 'development') {
  nextConfig.rewrites = async () => [
    {
      source: '/api/:path*',
      destination: `${
        process.env.COMMENTS_DEV_URL || 'http://localhost:8080'
      }/api/:path*`,
    },
  ]
}

export default withContentCollections(nextConfig)
