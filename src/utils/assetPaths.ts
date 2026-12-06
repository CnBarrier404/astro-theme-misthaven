import { posix } from "node:path";

import type { PostEntry } from "@/utils/posts";

export function getSiteAssetPath(configuredPath: string) {
  const normalizedPath = configuredPath.trim().replaceAll("\\", "/");
  if (!normalizedPath) return null;

  return `/src/assets/${normalizedPath.replace(/^\/?src\/assets\//, "")}`;
}

export function getPostCoverPath(post: PostEntry) {
  const cover = post.data.cover?.trim();
  if (!cover) return null;

  const postPath = (post.filePath ?? post.id).replaceAll("\\", "/");
  return posix.join(posix.dirname(postPath), cover.replaceAll("\\", "/"));
}
