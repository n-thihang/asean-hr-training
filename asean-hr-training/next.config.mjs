/** @type {import('next').NextConfig} */
import path from "path";
import { fileURLToPath } from "url";

// Get the filename and directory name from the URL
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
