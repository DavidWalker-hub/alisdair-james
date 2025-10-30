import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

module.exports = {
  images: {
    domains: ['res.cloudinary.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.instagram.com',
      },
    ],
  },
}

// module.exports = {
//   images: {
//     remotePatterns: [new URL("https://instagram.com/**")],
//   },
// };

export default nextConfig;
