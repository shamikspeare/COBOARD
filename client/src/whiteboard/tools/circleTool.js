import { Circle } from "fabric";

export function circleTool({ color, width, setActiveTool }) {
  let circle = null;
  let startX = 0;
  let startY = 0;
  let isDrawing = false;

  function onDown(opt) {
    isDrawing = true;
    const { x, y } = this.getScenePoint(opt.e);
    startX = x;
    startY = y;

    circle = new Circle({
      left: x,
      top: y,
      originX: "left",
      originY: "top",
      radius: 0,
      fill: color.replace('hsl', 'hsla').replace(')', ', 0.2)'),
      stroke: color,
      strokeWidth: width || 3,
      selectable: false,
      objectCaching: false,
    });

    this.add(circle);
  }

  function onMove(opt) {
    if (!isDrawing || !circle) return;
    const { x, y } = this.getScenePoint(opt.e);

    const radius = Math.sqrt(Math.pow(x - startX, 2) + Math.pow(y - startY, 2));

    circle.set({
      radius: radius,
    });

    this.renderAll();
  }

  function onUp() {
    isDrawing = false;
    if (circle) {
      circle.set({ selectable: true });
      this.setActiveObject(circle);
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