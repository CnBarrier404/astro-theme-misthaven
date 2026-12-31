import type { FontConfig, FontDefinition } from "@/types/fontConfig";

type FontSource = FontDefinition & { readonly src: string };

function getFontSources(fonts: readonly FontDefinition[]): FontSource[] {
  return fonts.filter((font): font is FontSource => Boolean(font.src?.trim()));
}

function cssFamilyName(family: string) {
  return family.includes(" ") ? JSON.stringify(family) : family;
}

// Keep a local face distinct from a same-name web font supplied by an external stylesheet.
function faceFamily({ family, local, src }: FontDefinition) {
  return local && !src ? `${family} Local` : family;
}

export function getFontFamily(fonts: readonly FontDefinition[]) {
  return fonts
    .flatMap((font) => {
      const face = faceFamily(font);
      return face === font.family ? [face] : [face, font.family];
    })
    .map(cssFamilyName)
    .join(", ");
}

export function getFontFaceCss(fonts: readonly FontDefinition[], display: FontConfig["display"]) {
  return [...new Set(fonts)]
    .filter(({ local, src }) => local?.trim() || src?.trim())
    .map((font) => {
      const { local, src } = font;
      const sources = [local && `local(${JSON.stringify(local)})`, src && `url(${JSON.stringify(src)})`].filter(
        Boolean,
      );
      return `@font-face{font-family:${JSON.stringify(faceFamily(font))};src:${sources.join(",")};font-weight:100 900;font-style:normal;font-display:${display}}`;
    })
    .join("\n");
}

export function getFontPreconnects(fonts: readonly FontDefinition[]) {
  return [
    ...new Set(
      getFontSources(fonts)
        .map(({ src }) => {
          if (!/^https?:\/\//.test(src)) return null;
          return new URL(src).origin;
        })
        .filter((origin): origin is string => Boolean(origin)),
    ),
  ];
}
