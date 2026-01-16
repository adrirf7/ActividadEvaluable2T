import { useEffect, useRef } from "react";

interface VideoPlayerProps {
  videoSrc: string;
  subtitlesSrc?: string;
  title?: string;
}

export default function VideoPlayer({
  videoSrc,
  subtitlesSrc,
  title = "Video demostrativo de contenido multimedia",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Manejador de teclado para el video
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Spacebar") {
        e.preventDefault();
        if (video.paused) {
          video.play();
        } else {
          video.pause();
        }
      }
    };

    video.addEventListener("keydown", handleKeyDown);

    return () => {
      video.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  const handleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.requestFullscreen) {
      video.requestFullscreen();
    }
  };

  return (
    <div className="mb-8">
      <div className="relative w-full max-w-4xl mx-auto bg-black rounded-lg overflow-hidden shadow-xl">
        <video
          ref={videoRef}
          id="main-video"
          className="w-full h-auto"
          controls
          preload="metadata"
          aria-label={title}
          controlsList="nodownload"
        >
          <source src={videoSrc} type="video/mp4" />
          {subtitlesSrc && (
            <track
              kind="captions"
              src={subtitlesSrc}
              srcLang="es"
              label="Español"
              default
            />
          )}
          <p className="p-4 text-white bg-gray-800">
            Tu navegador no soporta la reproducción de vídeo.
            <a href={videoSrc} download className="text-blue-400 underline">
              Descarga el vídeo aquí
            </a>
            .
          </p>
        </video>
      </div>

      {/* Controles de Accesibilidad del Video */}
      <div className="mt-4 flex flex-wrap gap-4 justify-center">
        <button
          onClick={handlePlayPause}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
          aria-label="Reproducir o pausar el vídeo"
        >
          ▶️ Reproducir/Pausar
        </button>
        <button
          onClick={handleMute}
          className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors font-medium"
          aria-label="Silenciar o activar sonido del vídeo"
        >
          🔊 Silenciar/Activar
        </button>
        <button
          onClick={handleFullscreen}
          className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors font-medium"
          aria-label="Ver vídeo en pantalla completa"
        >
          ⛶ Pantalla Completa
        </button>
      </div>
    </div>
  );
}
