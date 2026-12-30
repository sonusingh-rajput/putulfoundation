/** Static export: the build creates plain files in /out that run on any hosting. */
const nextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true } };
export default nextConfig;
