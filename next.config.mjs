/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/Rihua_Van_Steenburgh_Resume.pdf",
        destination: "/resumes/Rihua_Van_Steenburgh_Data_Scientist_Resume.pdf",
        permanent: true,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/rihua-tech/nyc-311-service-requests-lakehouse/**",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/rihua-tech/cloud-flight-fare-pipeline/**",
      },
    ],
  },
}

export default nextConfig
