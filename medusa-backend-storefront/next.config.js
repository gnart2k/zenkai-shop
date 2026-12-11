const checkEnvVariables = require("./check-env-variables")
const createNextIntlPlugin = require("next-intl/plugin")

checkEnvVariables()

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

/**
 * Medusa Cloud-related environment variables
 */
const S3_HOSTNAME = process.env.MEDUSA_CLOUD_S3_HOSTNAME
const S3_PATHNAME = process.env.MEDUSA_CLOUD_S3_PATHNAME

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BUILT_AT: new Date().toISOString(),
  },
  experimental: {
    // Portal uploads (deposit proofs, product and storefront images; up to 5 MB each) go through a server action.
    serverActions: { bodySizeLimit: "25mb" },
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Product/reel media (TikTok import) is stored as relative `/media/<file id>` URLs and
  // streamed by the Medusa backend from the private S3 bucket.
  async rewrites() {
    const backend = (process.env.MEDUSA_BACKEND_URL || "http://localhost:4300").replace(/\/$/, "")
    return [{ source: "/media/:id", destination: `${backend}/media/:id` }]
  },
  // Next compares Origin *hostname* only (no port). Do not use "host:port" strings.
  allowedDevOrigins: ["1.54.180.73", "192.168.1.237"],
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "http",
        hostname: "192.168.1.237"
      },
      {
        protocol: "https",
        hostname: "s3.zenkai.com.vn",
      },
      {
        protocol: "http",
        hostname: "s3.zenkai.com.vn",
      },
      {
        protocol: "https",
        hostname: "medusa-public-images.s3.eu-west-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "medusa-server-testing.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "medusa-server-testing.s3.us-east-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      ...(S3_HOSTNAME && S3_PATHNAME
        ? [
            {
              protocol: "https",
              hostname: S3_HOSTNAME,
              pathname: S3_PATHNAME,
            },
          ]
        : []),
    ],
  },
}

module.exports = withNextIntl(nextConfig)
