/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export a fully static site (HTML/CSS/JS) to ./out — ready for GitHub Pages.
  output: 'export',
  // Emit folder/index.html so every route works on any static host.
  trailingSlash: true,
  // Relative asset URLs (./_next/...) so the same build works at the domain
  // root, under a /repo path on GitHub Pages, and on the custom domain.
  assetPrefix: './',
  reactStrictMode: true,
  // Allow the sandboxed live-preview host (and any deployment origin) in dev.
  allowedDevOrigins: ['*.e2b.app', 'localhost'],
  devIndicators: false,
  images: {
    // Sharp's optimizer needs a server; static export must serve images as-is.
    unoptimized: true,
    formats: ['image/webp'],
  },
};

export default nextConfig;

