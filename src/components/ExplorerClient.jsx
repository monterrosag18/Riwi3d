"use client";

import dynamic from "next/dynamic";

const RiwiExplorer = dynamic(
  () => import("./RiwiExplorer").then((module) => module.RiwiExplorer),
  {
    ssr: false,
    loading: () => <div className="loading-screen">Cargando Riwi Explorer 3D...</div>
  }
);

export function ExplorerClient() {
  return <RiwiExplorer />;
}
