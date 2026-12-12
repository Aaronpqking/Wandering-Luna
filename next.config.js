/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/en/locations/rio-grande', destination: '/en/locations', permanent: true },
      { source: '/es/lugares/rio-grande', destination: '/es/lugares', permanent: true },
      { source: '/online-classes', destination: '/en/schedule', permanent: false },
      { source: '/en/online-classes', destination: '/en/schedule', permanent: false },
      { source: '/es/clases-en-linea', destination: '/es/horario', permanent: false },
    ];
  },
  images: { qualities: [85] },
};

export default nextConfig;
