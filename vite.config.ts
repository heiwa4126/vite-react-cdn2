import react from "@vitejs/plugin-react-swc";
import { defineConfig, lazyPlugins } from "vite-plus";
import cdn from "vite-plugin-cdn-import";

// https://vitejs.dev/config/
export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  plugins: lazyPlugins(() => [
    react(),
    cdn({
      modules: [
        "react",
        "react-dom",
        {
          name: "date-fns",
          var: "dateFns",
          path: "cdn.min.js",
        },
        // {
        // 	name: "color",
        // 	var: "Color",
        // 	path: "index.min.js",
        // },
      ],
    }),
  ]),
  build: {
    minify: true,
    // rollupOptions: {
    //   output: {
    //     manualChunks: {
    //       c: ["color"],
    //       // r: ["react", "react-dom"],
    //       // d: ["date-fns"],
    //     },
    //   },
    // },
  },
});
