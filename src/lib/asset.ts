export function resolvePublicAsset(
  assetPath: string,
  baseUrl: string = import.meta.env.BASE_URL || "/",
): string {
  if (/^(https?:|data:|blob:)/.test(assetPath)) {
    return assetPath;
  }

  const cleanAsset = assetPath.replace(/^\/+/, "");
  const trimmedBase = baseUrl.replace(/\/+$/, "");

  if (!trimmedBase) {
    return `/${cleanAsset}`;
  }

  return `${trimmedBase}/${cleanAsset}`;
}
