// Lazy per-folder image loader using webpack's async context mode.
// Images for each game are only fetched when that game's modal is opened,
// and results are cached in memory for subsequent opens.

const folderContexts = {
  AssettoCorsa: () =>
    require.context("../images/AssettoCorsa", false, /\.(webp|png|jpe?g)$/i, "lazy-once"),
  Cyberpunk: () =>
    require.context("../images/Cyberpunk", false, /\.(webp|png|jpe?g)$/i, "lazy-once"),
  Minecraft: () =>
    require.context("../images/Minecraft", false, /\.(webp|png|jpe?g)$/i, "lazy-once"),
  FFXV: () =>
    require.context("../images/FFXV", false, /\.(webp|png|jpe?g)$/i, "lazy-once"),
};

const imageCache = new Map();

export const loadGameImagesFromFolder = async (gameFolder) => {
  if (imageCache.has(gameFolder)) {
    return imageCache.get(gameFolder);
  }

  const getContext = folderContexts[gameFolder];
  if (!getContext) {
    return [];
  }

  try {
    const ctx = getContext();
    const keys = ctx.keys();
    const resolved = await Promise.all(
      keys.map(async (key, index) => {
        const mod = await ctx(key);
        const src = mod?.default || mod;
        return {
          id: index,
          src,
          alt: `${gameFolder} screenshot ${index + 1}`,
          filename: key.replace(/^\.\//, ""),
        };
      })
    );

    imageCache.set(gameFolder, resolved);
    return resolved;
  } catch (error) {
    console.error(`Error loading images for ${gameFolder}:`, error);
    return [];
  }
};
