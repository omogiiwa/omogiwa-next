const nextConfig = {
  async headers() {
    return [
      {
        source: "/lola-invoice.pdf",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
