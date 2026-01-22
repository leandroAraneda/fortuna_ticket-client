"use client"

import { useState } from "react"

interface YouTubeEmbedProps {
  videoId: string
  title?: string
  autoplay?: boolean
  muted?: boolean
  controls?: boolean
  className?: string
}

export default function YouTubeEmbed({
  videoId,
  title = "YouTube Video",
  autoplay = false,
  muted = false,
  controls = true,
  className = "w-full h-full"
}: YouTubeEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  const embedUrl = `https://www.youtube.com/embed/${videoId}?${new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    mute: muted ? "1" : "0",
    controls: controls ? "1" : "0",
    rel: "0",
    modestbranding: "1",
    iv_load_policy: "3",
    fs: "1",
    cc_load_policy: "0",
    playsinline: "1",
  }).toString()}`

  return (
    <div className="relative w-full h-full bg-black">
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p>Cargando transmisión...</p>
          </div>
        </div>
      )}
      
      <iframe
        width="100%"
        height="100%"
        src={embedUrl}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className={className}
        onLoad={() => setIsLoaded(true)}
        style={{ display: isLoaded ? 'block' : 'none' }}
      />
    </div>
  )
}
