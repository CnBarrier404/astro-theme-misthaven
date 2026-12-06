import { getPostCoverPath, getSiteAssetPath } from "@/utils/assetPaths";
import type { PostEntry } from "@/utils/posts";

const assetModules = import.meta.glob<ImageMetadata>("/src/assets/**/*", {
  eager: true,
  import: "default",
});

const coverModules = import.meta.glob<ImageMetadata>(
  ["/src/**/*.{avif,gif,jpeg,jpg,png,svg,webp,AVIF,GIF,JPEG,JPG,PNG,SVG,WEBP}", "!/src/assets/**"],
  {
    import: "default",
  },
);

export async function resolvePostCover(post: PostEntry) {
  const path = getPostCoverPath(post);
  if (!path) return null;

  const key = `/${path}`;
  return assetModules[key] ?? (await coverModules[key]?.()) ?? null;
}

export function resolveSiteAsset(configuredPath: string): ImageMetadata | null {
  const assetPath = getSiteAssetPath(configuredPath);
  if (!assetPath) return null;
  const asset = assetModules[assetPath];

  if (!asset) {
    throw new Error(`Asset not found: ${configuredPath}. Store it in src/assets/.`);
  }

  return asset;
}
