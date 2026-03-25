import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  reactCompiler: false,
  experimental: {
    swcPlugins: [["@swc/plugin-formatjs", { ast: true }]],
  },
};

export default nextConfig;
