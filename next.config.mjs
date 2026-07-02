/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Serve modern formats automatically for fast loading.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
