/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    SITE_NAME: 'The Equitable Cost Calculator',
    SITE_TAGLINE: 'Real Families. Real Numbers. Every Age.',
  },
};

module.exports = nextConfig;
