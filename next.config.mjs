const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: '*.googleusercontent.com', // Allows images from any Google user content subdomain
      },
       {
        hostname: 'res.cloudinary.com', // Allows images from Cloudinary
      },
    ],
    domains: ["www.youtube.com", "i.ytimg.com"], // Add YouTube domains
  },
};

export default nextConfig;
