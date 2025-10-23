/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'openweathermap.org',
      },
    ],
  },
  // OpenTelemetry instrumentation is supported by default in Next.js 15+
  // No additional configuration needed for instrumentation hook
}

module.exports = nextConfig
