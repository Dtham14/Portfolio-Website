/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/services",
        destination: "/services/piano-lessons",
        permanent: true,
      },
    ];
  },
}

module.exports = nextConfig
