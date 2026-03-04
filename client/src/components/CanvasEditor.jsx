import { useEffect, useRef } from 'react';
import { Canvas, FabricImage, IText, Rect } from 'fabric';

const CANVAS_WIDTH = 900;
const CANVAS_HEIGHT = 600;

export default function CanvasEditor({ imageSrc, tool, draftIssue, setIssues, fabricRef, addTextSignal }) {
  const canvasElementRef = useRef(null);
  const drawingRectRef = useRef(null);
  const startPointRef = useRef({ x: 0, y: 0 });

  const syncIssuesFromCanvas = (canvas) => {
    const data = canvas
      .getObjects()
      .filter((obj) => obj.data?.issueId)
      .map((obj) => ({
        id: obj.data.issueId,
        category: obj.data.category,
        severity: obj.data.severity,
        comment: obj.data.comment
      }));
    setIssues(data);
  };

  const applyMetadata = (obj) => {
    obj.data = {
      issueId: crypto.randomUUID(),
      category: draftIssue.category,
      severity: draftIssue.severity,
      comment: draftIssue.comment
    };
  };

  useEffect(() => {
    const canvas = new Canvas(canvasElementRef.current, {
      width: CANVAS_WIDTH,
      height: CANVAS_HEIGHT,
      backgroundColor: '#ffffff',
      selection: true,
      preserveObjectStacking: true
    });

    fabricRef.current = canvas;

    const onMouseDown = (event) => {
      if (tool !== 'rect') return;
      const pointer = canvas.getPointer(event.e);
      startPointRef.current = pointer;

      const rect = new Rect({
        left: pointer.x,
        top: pointer.y,
        fill: 'rgba(239, 68, 68, 0.12)',
        stroke: '#ef4444',
        strokeWidth: 2,
        width: 1,
        height: 1
      });

      applyMetadata(rect);
      drawingRectRef.current = rect;
      canvas.add(rect);
    };

    const onMouseMove = (event) => {
      if (!drawingRectRef.current || tool !== 'rect') return;
      const pointer = canvas.getPointer(event.e);
      const rect = drawingRectRef.current;

      rect.set({
        left: Math.min(pointer.x, startPointRef.current.x),
        top: Math.min(pointer.y, startPointRef.current.y),
        width: Math.abs(pointer.x - startPointRef.current.x),
        height: Math.abs(pointer.y - startPointRef.current.y)
      });
      canvas.renderAll();
    };

    const onMouseUp = () => {
      if (drawingRectRef.current) {
        if (drawingRectRef.current.width < 8 || drawingRectRef.current.height < 8) {
          canvas.remove(drawingRectRef.current);
        }
        drawingRectRef.current = null;
        syncIssuesFromCanvas(canvas);
      }
    };

    canvas.on('mouse:down', onMouseDown);
    canvas.on('mouse:move', onMouseMove);
    canvas.on('mouse:up', onMouseUp);
    canvas.on('object:modified', () => syncIssuesFromCanvas(canvas));
    canvas.on('object:removed', () => syncIssuesFromCanvas(canvas));

    return () => canvas.dispose();
  }, []);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    canvas.selection = tool === 'select';
    canvas.forEachObject((obj) => {
      if (obj === canvas.backgroundImage) return;
      obj.selectable = tool === 'select';
      obj.evented = true;
    });
    canvas.discardActiveObject();
    canvas.renderAll();
  }, [tool]);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || !imageSrc) return;

    const loadImage = async () => {
      const image = await FabricImage.fromURL(imageSrc);
      image.set({ selectable: false, evented: false });

      const scale = Math.min(CANVAS_WIDTH / image.width, CANVAS_HEIGHT / image.height);
      image.scale(scale);
      image.set({
        left: (CANVAS_WIDTH - image.getScaledWidth()) / 2,
        top: (CANVAS_HEIGHT - image.getScaledHeight()) / 2
      });

      canvas.getObjects().forEach((obj) => canvas.remove(obj));
      canvas.backgroundImage = image;
      canvas.renderAll();
      setIssues([]);
    };

    loadImage();
  }, [imageSrc]);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || addTextSignal === 0) return;

    const text = new IText(draftIssue.comment || 'New issue comment', {
      left: 120,
      top: 120,
      fontSize: 18,
      fill: '#0f172a',
      backgroundColor: 'rgba(255,255,255,0.85)',
      padding: 4
    });

    applyMetadata(text);
    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
    syncIssuesFromCanvas(canvas);
  }, [addTextSignal]);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const handler = (e) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const active = canvas.getActiveObject();
        if (active) {
          canvas.remove(active);
          canvas.discardActiveObject();
          canvas.renderAll();
        }
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="h-full rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="h-full overflow-auto rounded-md border border-slate-200 bg-slate-50 p-2">
        <canvas ref={canvasElementRef} className="mx-auto" />
      </div>
    </div>
  );
}
