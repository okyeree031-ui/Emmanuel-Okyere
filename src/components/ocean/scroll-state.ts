// Per-frame values shared between the page (writes) and the 3D scene (reads).
// Kept outside React so scrolling never re-renders the canvas.
export const scrollState = { progress: 0, pointerX: 0, pointerY: 0 };

export const SECTION_COUNT = 6;
