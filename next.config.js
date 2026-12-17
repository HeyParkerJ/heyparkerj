/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export", // static HTML in out/, served from S3
  trailingSlash: true, // about/index.html works with S3 website hosting
  images: {
    unoptimized: true, // no image server in a static export
    dangerouslyAllowSVG: true,
    domains: ["img.shields.io"],
    // remotePatterns: [
    //   {
    //     protocol: "https",
    //     hostname: "img.shields.io",
    //   },
    // ],
  },
};

module.exports = nextConfig;
