"use client";

import { Canvas } from "@react-three/fiber";
import { KeyboardControls } from "@react-three/drei";
import { Eye, EyeOff, Map, Maximize2, Play, RotateCcw, RotateCw, Sparkles, Tv, ZoomIn, ZoomOut } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Scene } from "./scene/Scene";
import { getActiveStop, getChallengeProgress, useExplorerStore } from "@/lib/useExplorerStore";
import { challengeSteps } from "@/lib/tour";

const keyboardMap = [
  { name: "forward", keys: ["ArrowUp", "KeyW"] },
  { name: "backward", keys: ["ArrowDown", "KeyS"] },
  { name: "left", keys: ["ArrowLeft", "KeyA"] },
  { name: "right", keys: ["ArrowRight", "KeyD"] },
  { name: "cameraLeft", keys: ["KeyQ"] },
  { name: "cameraRight", keys: ["KeyE"] },
  { name: "interact", keys: ["Space", "Enter"] }
];

export function RiwiExplorer() {
  const dragRef = useRef(null);
  const [mediaUrl, setMediaUrl] = useState("https://youtube.com/shorts/JdbwLW88nC8?si=RWIAvud45zHufy3a");
  const [isPlaying, setIsPlaying] = useState(false);
  const [uiHidden, setUiHidden] = useState(false);
  const activeStopId = useExplorerStore((state) => state.activeStopId);
  const visited = useExplorerStore((state) => state.visited);
  const setActiveStop = useExplorerStore((state) => state.setActiveStop);
  const setCameraMode = useExplorerStore((state) => state.setCameraMode);
  const rotateCamera = useExplorerStore((state) => state.rotateCamera);
  const zoomCamera = useExplorerStore((state) => state.zoomCamera);
  const cameraMode = useExplorerStore((state) => state.cameraMode);
  const activeStop = getActiveStop(activeStopId);
  const progress = getChallengeProgress(visited);
  const embedUrl = useMemo(() => toEmbedUrl(mediaUrl), [mediaUrl]);
  const isNearMedia = activeStopId === "media";

  return (
    <main className="explorer-shell">
      <KeyboardControls map={keyboardMap}>
        <Canvas
          camera={{ position: [0, 4.5, 8], fov: 54 }}
          dpr={[1, 1.35]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            dragRef.current = { x: event.clientX, pointerId: event.pointerId };
            event.target.setPointerCapture?.(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!dragRef.current) return;
            const deltaX = event.clientX - dragRef.current.x;
            dragRef.current.x = event.clientX;
            rotateCamera(deltaX * 0.008);
          }}
          onPointerUp={(event) => {
            dragRef.current = null;
            event.target.releasePointerCapture?.(event.pointerId);
          }}
          onPointerLeave={() => {
            dragRef.current = null;
          }}
          onWheel={(event) => {
            zoomCamera(event.deltaY > 0 ? 0.45 : -0.45);
          }}
        >
          <Scene />
        </Canvas>
      </KeyboardControls>

      {!uiHidden && <section className="hud top-left" aria-label="Estado del recorrido">
        <div className="brand-line">
          <span className="code-mark">&lt;/&gt;</span>
          <div>
            <h1>Riwi Explorer 3D</h1>
            <p>MVP independiente</p>
          </div>
        </div>
        <div className="progress-bar">
          <span style={{ width: `${(progress.done / progress.total) * 100}%` }} />
        </div>
        <p className="microcopy">
          WASD para caminar, Q/E o arrastrar para girar la camara. Acercate a los puntos luminosos.
        </p>
      </section>}

      {!uiHidden && <section className="hud top-right" aria-label="Punto actual">
        <div className="zone-pill">
          <Map size={14} />
          {activeStop.zone}
        </div>
        <h2>{activeStop.title}</h2>
        <p>{activeStop.copy}</p>
        <div className="tour-actions">
          {["reception", "turnstiles", "labs", "training", "coworking", "media", "challenge"].map((id) => (
            <button
              key={id}
              className={activeStopId === id ? "active" : ""}
              onClick={() => setActiveStop(id)}
              type="button"
            >
              {id}
            </button>
          ))}
        </div>
      </section>}

      {!uiHidden && isNearMedia && (
        <section className="hud media-panel" aria-label="TV interactivo Riwi">
          <div className="zone-pill">
            <Tv size={15} />
            TV Riwi
          </div>
          <label htmlFor="media-url">Enlace de publicidad</label>
          <div className="media-controls">
            <input
              id="media-url"
              value={mediaUrl}
              onChange={(event) => {
                setMediaUrl(event.target.value);
                setIsPlaying(false);
              }}
              placeholder="Pega un enlace de YouTube o video"
            />
            <button type="button" onClick={() => setIsPlaying(Boolean(embedUrl))}>
              <Play size={16} />
              Play
            </button>
          </div>
          <div className="media-screen">
            {isPlaying && embedUrl ? (
              <iframe
                title="Publicidad Riwi"
                src={embedUrl}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div>
                <strong>Acercamiento detectado</strong>
                <span>Pega un enlace de YouTube o video y presiona Play.</span>
              </div>
            )}
          </div>
        </section>
      )}

      {!uiHidden && !isNearMedia && (
        <section className="hud bottom-left" aria-label="Mini reto">
          <div className="challenge-title">
            <Sparkles size={16} />
            Mini reto
          </div>
          <div className="checklist">
            {challengeSteps.map((step) => (
              <span key={step.id} className={visited.includes(step.id) ? "done" : ""}>
                {step.label}
              </span>
            ))}
          </div>
        </section>
      )}

      <section className="hud bottom-right" aria-label="Controles">
        <button
          className="icon-button"
          type="button"
          title="Vista amplia"
          onClick={() => setCameraMode(cameraMode === "follow" ? "overview" : "follow")}
        >
          <Maximize2 size={18} />
        </button>
        <button
          className="icon-button"
          type="button"
          title={uiHidden ? "Mostrar paneles" : "Ocultar paneles"}
          onClick={() => setUiHidden((value) => !value)}
        >
          {uiHidden ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>
        <button className="icon-button" type="button" title="Girar izquierda" onClick={() => rotateCamera(-0.35)}>
          <RotateCcw size={18} />
        </button>
        <button className="icon-button" type="button" title="Girar derecha" onClick={() => rotateCamera(0.35)}>
          <RotateCw size={18} />
        </button>
        <button className="icon-button" type="button" title="Acercar" onClick={() => zoomCamera(-0.55)}>
          <ZoomIn size={18} />
        </button>
        <button className="icon-button" type="button" title="Alejar" onClick={() => zoomCamera(0.55)}>
          <ZoomOut size={18} />
        </button>
        <span>{cameraMode === "follow" ? "Camara avatar" : "Vista general"}</span>
      </section>

      {!uiHidden && progress.complete && (
        <div className="completion-card" role="status">
          <strong>Invitacion desbloqueada</strong>
          <span>Ven a Riwi Medellin, aprende codigo y cambia tu mundo.</span>
        </div>
      )}
    </main>
  );
}

function toEmbedUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com")) {
      const videoId = parsed.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
      if (parsed.pathname.startsWith("/shorts/")) {
        const shortId = parsed.pathname.split("/").filter(Boolean)[1];
        if (shortId) return `https://www.youtube.com/embed/${shortId}`;
      }
      if (parsed.pathname.startsWith("/embed/")) return url;
    }
    if (parsed.hostname.includes("youtu.be")) {
      const videoId = parsed.pathname.replace("/", "");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  } catch {
    return url;
  }
}
