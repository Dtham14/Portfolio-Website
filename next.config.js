/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    // Placeholder notes for missing photos show locally and on previews only.
    SHOW_PHOTO_NOTES: String(process.env.VERCEL_ENV !== 'production'),
  },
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
