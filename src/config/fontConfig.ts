import type { FontConfig } from "@/types/fontConfig";

// optional 让慢网首访保留回退字体，避免加载完成后重新排版。
const display = "optional";

export const fontConfig: FontConfig = {
  display,
  // 字体按优先级从上到下排列。
  font: [
    { family: "system-ui" },
    { family: "sans-serif" },

    // public 字体示例：文件放在 public/fonts/ProjectFont-VF.woff2
    // {
    //   family: "ProjectFont",
    //   src: "/fonts/ProjectFont-VF.woff2",
    // },

    // 外部字体示例：src 必须指向字体文件，而不是 CSS 样式表
    // {
    //   family: "ProjectFont",
    //   src: "https://example.com/fonts/ProjectFont-VF.woff2",
    // },
  ],
  codeFont: [
    { family: "JetBrains Mono", local: "JetBrains Mono Regular", src: "/fonts/JetBrainsMono-Regular.woff2" },
    { family: "monospace" },

    // 本地字体示例：将文件放在 public/fonts/ProjectMono.woff2。
    // { family: "Project Mono", src: "/fonts/ProjectMono.woff2" },

    // 外部字体示例：src 必须指向字体文件，而不是 CSS 样式表。
    // { family: "Project Mono", src: "https://example.com/fonts/ProjectMono.woff2" },
  ],
  // 开启 generateOpenGraph 前填写字体族名和相对于 src/fonts 的字体文件名。
  ogFont: {
    family: "",
    regular: "",
    bold: "",
  },
};
