import { PencilBrush, Shadow } from "fabric";

export function brushTool({ color, width }) {
  let brush = null;
  // const width = 5; // allow dynamic width


  return {
    attach(canvas) {
      // enable drawing mode
      canvas.isDrawingMode = true;
      canvas.selection = false;
      canvas.skipTargetFind = true;


      // create brush
      brush = new PencilBrush(canvas);
      brush.color = color;
      brush.width = width;
      brush.shadow = new Shadow({
        blur: 20,
        color: color,
        affectStroke: true,
      });

      canvas.freeDrawingBrush = brush;
    },

    detach(canvas) {
      // disable drawing mode
      canvas.isDrawingMode = false;
      canvas.freeDrawingBrush = null;
      brush = null;
    },
  };
}
