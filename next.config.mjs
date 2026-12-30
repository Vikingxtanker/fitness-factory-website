/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes plain HTML, CSS and JS into out/, which any static host can serve.
  output: 'export',
  allowedDevOrigins: ['3000-cs-332983679470-default.cs-asia-southeast1-bool.cloudshell.dev', 'localhost'],
};

export default nextConfig;
