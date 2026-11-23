/** @type {import('next').NextConfig} */
const nextConfig = {
  // The client's originals top out at 1600px; serve them untouched so they stay sharp.
  images: { unoptimized: true },
};
export default nextConfig;
