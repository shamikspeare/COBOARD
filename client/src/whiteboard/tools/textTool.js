import { IText } from "fabric";

export function textTool({ color, width, setActiveTool }) {
  let isTyping = false;

  function onMouseDown(opt) {
    const canvas = this;

    // If clicking on existing object, ignore (textTool doesn't handle selection)
    if (opt.target) {
      return;
    }

    // If we were typing and clicked empty space -> switch to select
    if (isTyping) {
      isTyping = false;
      setActiveTool("select");
      return;
    }

    // Create new text
    const { x, y } = canvas.getScenePoint(opt.e);

    const text = new IText("", {
      left: x,
      top: y,
      fill: color,
      fontSize: width,
      selectable: true,
      editable: true,
      hasControls: true,
      hasBorders: true,
      lockScalingFlip: true,
      fontFamily: 'Comic Relief',
    });

    canvas.add(text);
    canvas.setActiveObject(text);
    text.enterEditing();
    text.selectAll();
    canvas.requestRenderAll();

    isTyping = true;
  }

  return {
    attach(canvas) {
      // No selection in text tool - only creation
      canvas.selection = false;
      canvas.skipTargetFind = true;
      canvas.defaultCursor = "text";
      isTyping = false;

      canvas.on("mouse:down", onMouseDown);
    },

    detach(canvas) {
      canvas.off("mouse:down", onMouseDown);
      isTyping = false;

      const activeObj = canvas.getActiveObject();
      if (activeObj && activeObj.isEditing) {
        activeObj.exitEditing();
      }
    },
  };
}
