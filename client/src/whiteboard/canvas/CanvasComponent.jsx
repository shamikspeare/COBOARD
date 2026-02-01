import { useEffect, useRef } from "react";
import { Canvas } from "fabric";
import { rectangleTool } from "../../whiteboard/tools/rectangleTool";
import { circleTool } from "../../whiteboard/tools/circleTool";
import { brushTool } from "../../whiteboard/tools/brushTool";
import { moveTool } from "../../whiteboard/tools/moveTool";
import { textTool } from "../../whiteboard/tools/textTool";
import { selectTool } from "../../whiteboard/tools/selectTool";
import {eraserTool} from "../../whiteboard/tools/eraserTool";

const CanvasComponent = ({ activeTool, setActiveTool, colorState, brushWidth }) => {
  const canvasRef = useRef(null);
  const fabricRef = useRef(null);
  const toolRef = useRef(null);

  useEffect(() => {
    const canvas = new Canvas(canvasRef.current, {
      selection: false,
      skipOffscreen: false,
      preserveObjectStacking: true
    });
    fabricRef.current = canvas;

    canvas.backgroundColor = "rgb(10, 10, 10)";
    canvas.requestRenderAll();

    canvas.on("path:created", (e) => {
      const path = e.path;

      path.set({
        selectable: true,
        evented: true,
        hasControls: true,
        hasBorders: true,
        lockMovementX: false,
        lockMovementY: false,
        lockScalingX: false,
        lockScalingY: false,
        lockRotation: false,
        objectCaching: false,
      });
    });

    // Keep text objects always on top
    canvas.on("object:added", () => {
      const objects = canvas.getObjects();
      const textObjects = objects.filter(obj => obj.type === "i-text" || obj.type === "path");
      textObjects.forEach(textObj => {
        canvas.bringObjectToFront(textObj);
      });
    });


    return () => {
      canvas.dispose();
    };
  }, []);

  useEffect(() => {
    if (!fabricRef.current) return;

    toolRef.current?.detach(fabricRef.current);

    let tool;
    if (activeTool === "rectangle") tool = rectangleTool({ color: colorState, width: brushWidth, setActiveTool });
    if (activeTool === "circle") tool = circleTool({ color: colorState, width: brushWidth, setActiveTool });
    if (activeTool === "brush") tool = brushTool({ color: colorState, width: brushWidth });
    if (activeTool === "move") tool = moveTool();
    if (activeTool === "text") tool = textTool({ color: colorState, width: brushWidth * 7, setActiveTool });
    if (activeTool === "select") tool = selectTool();
    if (activeTool === "eraser") tool = eraserTool();

    if (tool) {
      tool.attach(fabricRef.current);
      toolRef.current = tool;
    }

    return () => {
      toolRef.current?.detach(fabricRef.current);
    };
  }, [activeTool, colorState, brushWidth, setActiveTool]);

  // Update selected object when color/width changes
  useEffect(() => {
    if (!fabricRef.current) return;
    const canvas = fabricRef.current;
    const activeObj = canvas.getActiveObject();

    if (activeObj) {
      if (activeObj.type === "i-text") {
        activeObj.set({ fill: colorState, fontSize: brushWidth * 7 });
      } else {
        // For other shapes (rect, circle)
        activeObj.set({ stroke: colorState, strokeWidth: brushWidth });

        // Re-apply fill with opacity if it's a shape
        if (activeObj.type === "rect" || activeObj.type === "circle") {
          activeObj.set({ fill: colorState.replace('hsl', 'hsla').replace(')', ', 0.2)') });
        }
      }
      canvas.requestRenderAll();
    }
  }, [colorState, brushWidth]);

  return <canvas ref={canvasRef} width={2500} height={2000} />;
};

export default CanvasComponent;
