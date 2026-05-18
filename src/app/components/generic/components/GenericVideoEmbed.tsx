import React from "react";

export function GenericVideoEmbed({ embedUrl }: { embedUrl: string }) {
  const url = embedUrl.trim();
  if (!url) return null;
  return (
    <div className="relative mx-auto mt-8 aspect-video w-full max-w-3xl overflow-hidden rounded-lg shadow-lg">
      <iframe
        src={url}
        title="Video"
        className="absolute inset-0 h-full w-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
