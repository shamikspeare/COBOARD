import { Point } from "fabric";

export function moveTool() {
  let isPanning = false;

  function onMouseDown(opt) {
    if (opt.e.button !== 0) return;

    isPanning = true;
    this.defaultCursor = "grabbing";
    this.setCursor("grabbing");

    // prevent context menu
    opt.e.preventDefault();
  }

  function onMouseMove(opt) {
    if (!isPanning) return;

    const e = opt.e;
    const delta = new Point(e.movementX, e.movementY);

    this.relativePan(delta);
    this.requestRenderAll();
  }

  function onMouseUp() {
    isPanning = false;
    this.setCursor("grab");
  }

  function disableContextMenu(canvas) {
    canvas.upperCanvasEl.addEventListener("contextmenu", prevent);
  }

  function enableContextMenu(canvas) {
    canvas.upperCanvasEl.removeEventListener("contextmenu", prevent);
  }

  function prevent(e) {
    e.preventDefault();
  }

  return {
    attach(canvas) {
      // disable selection & targeting
      canvas.selection = false;
      canvas.skipTargetFind = true;

      canvas.setCursor("grab");
      canvas.defaultCursor = "grab";

      canvas.on("mouse:down", onMouseDown);
      canvas.on("mouse:move", onMouseMove);
      canvas.on("mouse:up", onMouseUp);

      disableContextMenu(canvas);
    },

    detach(canvas) {
      canvas.off("mouse:down", onMouseDown);
      canvas.off("mouse:move", onMouseMove);
      canvas.off("mouse:up", onMouseUp);

      canvas.selection = false;
      canvas.skipTargetFind = false;
      canvas.setCursor("default");

      enableContextMenu(canvas);
    },
  };
}
