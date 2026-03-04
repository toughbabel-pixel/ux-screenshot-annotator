import { useCallback, useMemo, useRef, useState } from 'react';
import { jsPDF } from 'jspdf';
import CanvasEditor from './components/CanvasEditor';
import IssueList from './components/IssueList';
import Toolbar from './components/Toolbar';
import UploadPanel from './components/UploadPanel';

export default function App() {
  const [imageSrc, setImageSrc] = useState('');
  const [tool, setTool] = useState('select');
  const [issues, setIssues] = useState([]);
  const [addTextSignal, setAddTextSignal] = useState(0);
  const [annotationColor, setAnnotationColor] = useState('#ff0000');
  const [draftIssue, setDraftIssue] = useState({
    category: 'Usability',
    severity: 'Medium',
    comment: ''
  });
  const fabricRef = useRef(null);

  const uxScore = useMemo(() => Math.max(0, 100 - issues.length * 5), [issues.length]);

  const handleRectangleComplete = useCallback(() => {
    setTool('select');
  }, []);

  const handleFocusIssue = (id) => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const target = canvas.getObjects().find((obj) => obj.data?.issueId === id);
    if (!target) return;

    canvas.setActiveObject(target);
    canvas.requestRenderAll();
    canvas.viewportCenterObject(target);
  };

  const exportPdf = () => {
    const canvas = fabricRef.current;
    if (!canvas || !imageSrc) {
      window.alert('Please upload a screenshot before exporting.');
      return;
    }

    const pdf = new jsPDF('p', 'mm', 'a4');
    const image = canvas.toDataURL({ format: 'png', multiplier: 1.5 });

    pdf.setFontSize(18);
    pdf.text('UX Screenshot Annotator Report', 14, 16);
    pdf.setFontSize(12);
    pdf.text(`UX Score: ${uxScore}`, 14, 24);
    pdf.addImage(image, 'PNG', 14, 30, 182, 95);

    pdf.setFontSize(13);
    pdf.text('Issues', 14, 132);
    pdf.setFontSize(11);

    let y = 139;
    issues.forEach((issue, idx) => {
      const line = `${idx + 1}. [${issue.severity}] ${issue.category}: ${issue.comment || 'No comment'}`;
      const wrapped = pdf.splitTextToSize(line, 180);
      pdf.text(wrapped, 14, y);
      y += wrapped.length * 5 + 2;
      if (y > 280) {
        pdf.addPage();
        y = 20;
      }
    });

    pdf.save('ux-annotation-report.pdf');
  };

  return (
    <div className="flex h-screen flex-col bg-slate-100">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
        <h1 className="text-xl font-semibold">UX Screenshot Annotator</h1>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">UX Score: {uxScore}</span>
          <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white" onClick={exportPdf}>
            Export Report (PDF)
          </button>
        </div>
      </header>

      <main className="grid min-h-0 flex-1 grid-cols-1 gap-4 p-4 lg:grid-cols-[320px_1fr]">
        <aside className="min-h-0 space-y-4 overflow-auto">
          <UploadPanel onUpload={setImageSrc} />
          <Toolbar
            tool={tool}
            setTool={setTool}
            draftIssue={draftIssue}
            setDraftIssue={setDraftIssue}
            onAddText={() => setAddTextSignal((count) => count + 1)}
            annotationColor={annotationColor}
            setAnnotationColor={setAnnotationColor}
          />
          <IssueList issues={issues} onFocus={handleFocusIssue} />
        </aside>

        <section className="min-h-0">
          <CanvasEditor
            imageSrc={imageSrc}
            tool={tool}
            draftIssue={draftIssue}
            setIssues={setIssues}
            fabricRef={fabricRef}
            addTextSignal={addTextSignal}
            annotationColor={annotationColor}
            onRectangleComplete={handleRectangleComplete}
          />
        </section>
      </main>
    </div>
  );
}
