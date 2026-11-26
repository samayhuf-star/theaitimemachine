/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/influencers", permanent: false }];
  },
};
export default nextConfig;
