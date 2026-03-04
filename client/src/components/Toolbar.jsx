const severityStyles = {
  Low: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-rose-100 text-rose-700'
};

export default function Toolbar({ tool, setTool, draftIssue, setDraftIssue, onAddText }) {
  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Annotation Tools</h2>

      <div className="grid grid-cols-2 gap-2">
        <button
          className={`rounded-md px-3 py-2 text-sm font-medium ${tool === 'select' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          onClick={() => setTool('select')}
        >
          Select
        </button>
        <button
          className={`rounded-md px-3 py-2 text-sm font-medium ${tool === 'rect' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          onClick={() => setTool('rect')}
        >
          Draw Rectangle
        </button>
      </div>

      <button className="w-full rounded-md bg-slate-800 px-3 py-2 text-sm font-medium text-white" onClick={onAddText}>
        Add Text Comment
      </button>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">Issue type</label>
        <select
          className="w-full rounded-md border border-slate-300 px-2 py-2 text-sm"
          value={draftIssue.category}
          onChange={(e) => setDraftIssue((prev) => ({ ...prev, category: e.target.value }))}
        >
          <option>Usability</option>
          <option>Accessibility</option>
          <option>Layout</option>
          <option>Content</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">Severity</label>
        <select
          className="w-full rounded-md border border-slate-300 px-2 py-2 text-sm"
          value={draftIssue.severity}
          onChange={(e) => setDraftIssue((prev) => ({ ...prev, severity: e.target.value }))}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <span className={`mt-2 inline-block rounded-full px-2 py-1 text-xs ${severityStyles[draftIssue.severity]}`}>
          {draftIssue.severity}
        </span>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">Comment</label>
        <textarea
          className="h-20 w-full rounded-md border border-slate-300 px-2 py-2 text-sm"
          value={draftIssue.comment}
          onChange={(e) => setDraftIssue((prev) => ({ ...prev, comment: e.target.value }))}
          placeholder="Describe the UX issue"
        />
      </div>
      <p className="text-xs text-slate-500">Tip: Set issue details first, then draw a rectangle or add text.</p>
    </div>
  );
}
