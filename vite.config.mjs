import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
    plugins: [react()],
    build: {
        // Keep the same output folder the project has always used.
        outDir: "build",
        // The build-time copy of the app (.ssr/) doesn't need the images.
        copyPublicDir: !isSsrBuild,
    },
    // react-helmet-async must be bundled into the build-time copy; Node can't
    // load it directly.
    ssr: { noExternal: ["react-helmet-async"] },
    server: { port: 3000 },
    preview: { port: 3000 },
}));
