export default function manifest() {
  return {
    name: "ReMedica",
    short_name: "ReMedica",
    description: "Used Medical Equipment Marketplace for Licensed Businesses",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F7F9",
    theme_color: "#1F6FEB",
    icons: [
      { src: "/remedica-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/remedica-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
