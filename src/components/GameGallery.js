import React, { useState, useEffect, useCallback, memo } from "react";
import "./GameGallery.css";
import { loadGameImagesFromFolder } from "../utils/imageLoader";

const GAMES = [
  {
    id: "AssettoCorsa",
    name: "Assetto Corsa",
    icon: "https://cdn2.steamgriddb.com/icon_thumb/97208e4cb6de9c04b325c2185316439f.png",
    folder: "AssettoCorsa",
  },
  {
    id: "Cyberpunk",
    name: "Cyberpunk 2077",
    icon: "https://i.redd.it/jku1fnv5f7461.png",
    folder: "Cyberpunk",
  },
  {
    id: "Minecraft",
    name: "Minecraft",
    icon: "https://www.rw-designer.com/icon-image/5547-256x256x32.png",
    folder: "Minecraft",
  },
  {
    id: "FFXV",
    name: "Final Fantasy XV",
    icon: "https://cdn2.steamgriddb.com/icon_thumb/599430bd25e315dd79020a112a1593da.png",
    folder: "FFXV",
  },
];

const GameGallery = () => {
  const [selectedGame, setSelectedGame] = useState(null);
  const [gameImages, setGameImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openGamePopup = useCallback(async (game) => {
    setSelectedGame(game);
    setCurrentImageIndex(0);
    setIsLoading(true);
    const images = await loadGameImagesFromFolder(game.folder);
    setGameImages(images);
    setIsLoading(false);
  }, []);

  const closePopup = useCallback(() => {
    setSelectedGame(null);
    setGameImages([]);
    setCurrentImageIndex(0);
    setIsLoading(false);
  }, []);

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) =>
      gameImages.length === 0 ? 0 : (prev + 1) % gameImages.length
    );
  }, [gameImages.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) =>
      gameImages.length === 0
        ? 0
        : (prev - 1 + gameImages.length) % gameImages.length
    );
  }, [gameImages.length]);

  // Keyboard navigation and scroll lock while modal is open
  useEffect(() => {
    if (!selectedGame) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closePopup();
      } else if (e.key === "ArrowRight") {
        nextImage();
      } else if (e.key === "ArrowLeft") {
        prevImage();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedGame, closePopup, nextImage, prevImage]);

  return (
    <div className="game-gallery">
      <div className="games-grid">
        {GAMES.map((game) => (
          <div
            key={game.id}
            className="game-card"
            onClick={() => openGamePopup(game)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openGamePopup(game);
              }
            }}
          >
            <div className="game-icon">
              <img
                src={game.icon}
                alt={`${game.name} icon`}
                width="100"
                height="100"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.visibility = "hidden";
                }}
              />
            </div>
            <h3 className="game-title">{game.name}</h3>
          </div>
        ))}
      </div>

      {/* Image Popup Modal */}
      {selectedGame && (
        <div className="image-popup-overlay" onClick={closePopup}>
          <div
            className="image-popup-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="popup-header">
              <h2>{selectedGame.name}</h2>
              <button
                type="button"
                className="close-button"
                onClick={closePopup}
                aria-label="Close gallery"
              >
                ×
              </button>
            </div>

            <div className="main-image-container">
              <button
                type="button"
                className="nav-button prev"
                onClick={prevImage}
                disabled={gameImages.length <= 1}
                aria-label="Previous screenshot"
              >
                ‹
              </button>

              <div className="main-image">
                {isLoading ? (
                  <p style={{ color: "rgba(255,255,255,0.75)", padding: "40px" }}>
                    Loading screenshots...
                  </p>
                ) : (
                  gameImages.length > 0 && (
                    <img
                      src={gameImages[currentImageIndex]?.src}
                      alt={gameImages[currentImageIndex]?.alt}
                      decoding="async"
                    />
                  )
                )}
              </div>

              <button
                type="button"
                className="nav-button next"
                onClick={nextImage}
                disabled={gameImages.length <= 1}
                aria-label="Next screenshot"
              >
                ›
              </button>
            </div>

            {gameImages.length > 1 && (
              <div className="thumbnail-grid">
                {gameImages.map((image, index) => (
                  <div
                    key={image.id}
                    className={`thumbnail ${
                      index === currentImageIndex ? "active" : ""
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      width="80"
                      height="60"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            )}

            {gameImages.length > 0 && (
              <div className="image-counter">
                {currentImageIndex + 1} / {gameImages.length}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(GameGallery);
