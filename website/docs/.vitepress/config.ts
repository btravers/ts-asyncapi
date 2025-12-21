import { defineConfig } from "vitepress";

export default defineConfig({
  title: "ts-asyncapi",
  description: "Type-safe AsyncAPI contracts for TypeScript",
  base: "/ts-asyncapi/",
  outDir: "../dist",
  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "Guide", link: "/guide/" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "Introduction",
          items: [{ text: "Getting Started", link: "/guide/" }],
        },
      ],
    },
    socialLinks: [{ icon: "github", link: "https://github.com/btravers/ts-asyncapi" }],
  },
});
