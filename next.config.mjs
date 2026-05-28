/** @type {import('next').NextConfig} */
const isExport = process.env.EXPORT === 'true';
let basePath = process.env.BASE_PATH || '';
if (basePath && !basePath.startsWith('/')) basePath = `/${basePath}`;

const nextConfig = {
  reactStrictMode: true,
  output: isExport ? 'export' : undefined,
  basePath: isExport ? basePath : undefined,
  trailingSlash: isExport,
  images: isExport
    ? {
        loader: 'custom',
        loaderFile: './image-loader.js',
      }
    : {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [],
      },
  env: {
    NEXT_PUBLIC_BASE_PATH: isExport ? basePath : '',
  },
};

export default nextConfig;
