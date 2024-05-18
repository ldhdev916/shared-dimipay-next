/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "standalone",
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "**"
            }
        ]
    },
    experimental: {
        serverActions: {
            allowedOrigins: ["dimipay.ldhdev.com"]
        }
    }
};

export default nextConfig;
