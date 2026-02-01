import { Rect } from "fabric";

export function rectangleTool({ color, width, setActiveTool }) {
  let rect = null;
  let startX = 0;
  let startY = 0;
  let isDrawing = false;

  function onDown(opt) {
    isDrawing = true;
    const { x, y } = this.getScenePoint(opt.e);
    startX = x;
    startY = y;

    rect = new Rect({
      left: x,
      top: y,
      originX: "left",
      originY: "top",
      width: 0,
      height: 0,
      fill: color.replace('hsl', 'hsla').replace(')', ', 0.2)'),
      stroke: color,
      strokeWidth: width || 3,
      selectable: false,
      objectCaching: false,
    });

    this.add(rect);
  }

  function onMove(opt) {
    if (!isDrawing || !rect) return;
    const { x, y } = this.getScenePoint(opt.e);

    rect.set({
      left: Math.min(x, startX),
      top: Math.min(y, startY),
      width: Math.abs(x - startX),
      height: Math.abs(y - startY),
    });

    this.renderAll();
  }

  function onUp() {
    isDrawing = false;
    if (rect) {
      rect.set({ selectable: true });
      this.setActiveObject(rect);
      setActiveTool("select");
    }
  }

  return {
    attach(canvas) {
      canvas.selection = false;
      canvas.skipTargetFind = true;
      canvas.defaultCursor = "crosshair";

      canvas.on("mouse:down", onDown);
      canvas.on("mouse:move", onMove);
      canvas.on("mouse:up", onUp);
    },
    detach(canvas) {
      canvas.off("mouse:down", onDown);
      canvas.off("mouse:move", onMove);
      canvas.off("mouse:up", onUp);
    },
  };
}
