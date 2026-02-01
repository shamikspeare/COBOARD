export function selectTool() {
    return {
        attach(canvas) {
            canvas.selection = true;
            canvas.skipTargetFind = false;
            canvas.defaultCursor = "default";

            // Make all objects selectable
            canvas.getObjects().forEach((obj) => {
                obj.selectable = true;
                obj.evented = true;
            });

            canvas.on("mouse:down", (opt) => {
                if (!opt.target) {
                    canvas.discardActiveObject();
                    canvas.requestRenderAll();
                }
            });

            canvas.requestRenderAll();
        },
        detach(canvas) {
            canvas.discardActiveObject();
            canvas.requestRenderAll();
        },
    };
}
