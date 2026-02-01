import { Circle } from "fabric";

export function eraserTool() {
    let isErasing = false;
    let cursorCircle = null;
    let objectsToErase = new Set();
    let originalOpacities = new Map();

    function onMouseDown() {
        isErasing = true;
        objectsToErase.clear();
        originalOpacities.clear();
    }

    function onMouseMove(opt) {
        const canvas = this;
        const pointer = canvas.getScenePoint(opt.e);

        // Move cursor circle
        if (cursorCircle) {
            cursorCircle.set({
                left: pointer.x - cursorCircle.radius,
                top: pointer.y - cursorCircle.radius,
                visible: true
            });
            canvas.requestRenderAll();
        }

        if (!isErasing) return;

        // Check for objects under cursor (exclude cursor circle)
        const objects = canvas.getObjects().filter(obj => obj !== cursorCircle);

        objects.forEach(obj => {
            if (obj.containsPoint(pointer)) {
                if (!objectsToErase.has(obj)) {
                    // Store original opacity
                    originalOpacities.set(obj, obj.opacity || 1);
                    objectsToErase.add(obj);
                    // Reduce opacity to show selected for deletion
                    obj.set({ opacity: 0.2 });
                    canvas.requestRenderAll();
                }
            }
        });
    }

    function onMouseUp() {
        const canvas = this;
        isErasing = false;

        // Remove all objects that were marked
        objectsToErase.forEach(obj => {
            canvas.remove(obj);
        });

        objectsToErase.clear();
        originalOpacities.clear();
        canvas.requestRenderAll();
    }

    return {
        attach(canvas) {
            canvas.selection = false;
            canvas.skipTargetFind = true;
            canvas.defaultCursor = "none";

            cursorCircle = new Circle({
                radius: 5,
                fill: "rgba(234, 234, 234, 0)",
                stroke: "rgba(255, 255, 255, 1)",
                strokeWidth: 2,
                selectable: false,
                evented: false,
                originX: "left",
                originY: "top",
                visible: false, // Hidden until mouse moves
                shadow: {
                    color: "rgba(252, 252, 252, 1)",
                    blur: 25,
                    offsetX: 0,
                    offsetY: 0,
                },
            });
            canvas.add(cursorCircle);

            // Hide default cursor on canvas element
            const canvasEl = canvas.getElement();
            const upperCanvas = canvas.upperCanvasEl;
            if (canvasEl) canvasEl.style.cursor = "none";
            if (upperCanvas) upperCanvas.style.cursor = "none";

            canvas.on("mouse:down", onMouseDown);
            canvas.on("mouse:move", onMouseMove);
            canvas.on("mouse:up", onMouseUp);
        },

        detach(canvas) {
            canvas.off("mouse:down", onMouseDown);
            canvas.off("mouse:move", onMouseMove);
            canvas.off("mouse:up", onMouseUp);

            if (cursorCircle) {
                canvas.remove(cursorCircle);
                cursorCircle = null;
            }

            originalOpacities.forEach((opacity, obj) => {
                if (canvas.contains(obj)) {
                    obj.set({ opacity });
                }
            });

            objectsToErase.clear();
            originalOpacities.clear();

            // Restore default cursor on canvas element
            const canvasEl = canvas.getElement();
            const upperCanvas = canvas.upperCanvasEl;
            if (canvasEl) canvasEl.style.cursor = "default";
            if (upperCanvas) upperCanvas.style.cursor = "default";

            canvas.defaultCursor = "default";
            canvas.requestRenderAll();
        },
    };
}
