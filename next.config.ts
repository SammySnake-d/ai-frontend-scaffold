import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // React Compiler（可选，需要安装 babel-plugin-react-compiler）
    // reactCompiler: true,
  },

  async rewrites() {
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:8000';
    const authUrl = process.env.AUTH_URL || backendUrl;
    const filesUrl = process.env.FILES_URL || backendUrl;

    return [
      // 标准 RESTful API
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
      // 认证服务（可选）
      {
        source: '/auth/:path*',
        destination: `${authUrl}/auth/:path*`,
      },
      // 文件服务（可选）
      {
        source: '/files/:path*',
        destination: `${filesUrl}/files/:path*`,
      },
    ];
  },
};

export default nextConfig;
