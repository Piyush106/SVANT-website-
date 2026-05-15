/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Host-agnostic: scaffold deliberately avoids Vercel-only optimisations.
  // Image domains we will read from (book covers, etc.). Founder portraits live in /public/founders/.
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Amazon — book cover thumbnails for the founder's two books.
      { protocol: "https", hostname: "m.media-amazon.com" },
      { protocol: "https", hostname: "images-na.ssl-images-amazon.com" },
      { protocol: "https", hostname: "images-eu.ssl-images-amazon.com" },
    ],
  },
};

export default nextConfig;
