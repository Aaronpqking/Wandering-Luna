/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/online-classes', destination: '/en/online-classes', permanent: true }];
  },
  images: { qualities: [85] },
};

export default nextConfig;
