
/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['0d2ecd79-bee5-4882-a745-97ec81f9e28e-00-10whfghtickl9.riker.replit.dev'],
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://0.0.0.0:5000/api/:path*',
      },
    ];
  },
};

export default nextConfig;
