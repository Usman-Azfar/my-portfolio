import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      // The original Vercel address is still indexed by search engines; send it to the custom domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: "my-portfolio-usman-0a4c\\.vercel\\.app" }],
        destination: "https://www.usmanazfar.dev/:path*",
        permanent: true,
      },
      // The preprint was renamed; keep links in older copies of the CV working.
      {
        source: "/documents/research/HelmX_IEEE_Sensors_Preprint.pdf",
        destination: "/documents/research/HelmX_Deployment_Fidelity_Preprint.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
