import { create } from "zustand";
import { challengeSteps, tourStops } from "./tour";

export const useExplorerStore = create((set) => ({
  activeStopId: "reception",
  visited: ["reception"],
  cameraMode: "follow",
  cameraYaw: 0,
  cameraDistance: 6.2,
  setActiveStop: (id) =>
    set((state) => ({
      activeStopId: id,
      visited: state.visited.includes(id) ? state.visited : [...state.visited, id]
    })),
  setCameraMode: (cameraMode) => set({ cameraMode }),
  rotateCamera: (delta) =>
    set((state) => ({
      cameraYaw: state.cameraYaw + delta
    })),
  zoomCamera: (delta) =>
    set((state) => ({
      cameraDistance: Math.min(11, Math.max(3.4, state.cameraDistance + delta))
    }))
}));

export function getActiveStop(id) {
  return tourStops.find((stop) => stop.id === id) ?? tourStops[0];
}

export function getChallengeProgress(visited) {
  const total = challengeSteps.length;
  const done = challengeSteps.filter((step) => visited.includes(step.id)).length;
  return { done, total, complete: done === total };
}
