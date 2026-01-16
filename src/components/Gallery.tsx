import { useState, useEffect, useRef, useCallback } from "react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

const images: GalleryImage[] = [
  {
    id: 1,
    src: "/images/pexels-chane-timmerman-1312611613-34170269.webp",
    alt: "Arquitectura urbana moderna",
  },
  {
    id: 2,
    src: "/images/pexels-ilham-zovanka-2158121497-35383157.jpg",
    alt: "Fotografía de moda",
  },
  {
    id: 3,
    src: "/images/pexels-kokorevas-35641255.webp",
    alt: "Paisaje invernal",
  },
  {
    id: 4,
    src: "/images/pexels-leah-newhouse-50725-9493870.webp",
    alt: "Fotografía de vida salvaje",
  },
  {
    id: 5,
    src: "/images/pexels-lii-chun-2154978145-35204301.jpg",
    alt: "Retrato artístico",
  },
  {
    id: 6,
    src: "/images/pexels-thanh-nhan-do-2158174470-35202560.jpg",
    alt: "Diseño de interiores moderno",
  },
];

const videos = [
  { src: "/gifs/pendulum.mp4", id: "video1" },
  { src: "/gifs/QNF78Uk4YE.mp4", id: "video2" },
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [videoStates, setVideoStates] = useState<Record<string, boolean>>({
    video1: false,
    video2: false,
  });

  const videoRefsMap = useRef<Record<string, HTMLVideoElement | null>>({
    video1: null,
    video2: null,
  });

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Navegación del carrusel
  const goToSlide = useCallback((index: number) => setCurrentIndex(index), []);
  const goToPrevious = useCallback(
    () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1)),
    []
  );
  const goToNext = useCallback(
    () => setCurrentIndex((prev) => (prev + 1) % images.length),
    []
  );

  // Control de video unificado
  const toggleVideo = useCallback((videoId: string) => {
    const video = videoRefsMap.current[videoId];
    if (video) {
      setVideoStates((prev) => {
        const newPaused = !prev[videoId];
        if (newPaused) {
          video.pause();
        } else {
          video.play();
        }
        return { ...prev, [videoId]: newPaused };
      });
    }
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Carousel Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Carrusel de Imágenes
        </h2>
        <div className="relative bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="relative aspect-[16/9] bg-gray-900">
            {images.map((image, index) => (
              <img
                key={image.id}
                src={image.src}
                alt={image.alt}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                  index === currentIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-900 rounded-full p-3 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Imagen anterior"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-900 rounded-full p-3 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Siguiente imagen"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Dots Navigation */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-white ${
                  index === currentIndex
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Ir a imagen ${index + 1}`}
                aria-current={index === currentIndex}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Animaciones en Video */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <span className="text-4xl">🎬</span>
          Animaciones en Video
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="relative aspect-square bg-gray-100 flex items-center justify-center">
                <video
                  ref={(el) => (videoRefsMap.current[video.id] = el)}
                  src={video.src}
                  className="w-full h-full object-contain"
                  loop
                  autoPlay
                  muted
                  playsInline
                />
                <button
                  onClick={() => toggleVideo(video.id)}
                  className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label={videoStates[video.id] ? "Reanudar animación" : "Pausar animación"}
                >
                  {videoStates[video.id] ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <span className="text-4xl">🖼️</span>
          Galería de Imágenes
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="aspect-[3/2] overflow-hidden bg-gray-200">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
