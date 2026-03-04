const severityClass = {
  Low: 'text-emerald-700 bg-emerald-50',
  Medium: 'text-amber-700 bg-amber-50',
  High: 'text-rose-700 bg-rose-50'
};

export default function IssueList({ issues, onFocus }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Issue List</h2>
      <div className="space-y-2">
        {issues.length === 0 && <p className="text-sm text-slate-500">No issues yet. Draw on the screenshot to add one.</p>}
        {issues.map((issue, index) => (
          <button
            key={issue.id}
            className="w-full rounded-md border border-slate-200 p-3 text-left hover:border-blue-300 hover:bg-blue-50"
            onClick={() => onFocus(issue.id)}
          >
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Issue #{index + 1}</span>
              <span className={`rounded-full px-2 py-1 text-xs font-medium ${severityClass[issue.severity]}`}>{issue.severity}</span>
            </div>
            <p className="text-sm font-medium text-slate-700">{issue.category}</p>
            <p className="mt-1 text-sm text-slate-600">{issue.comment || 'No comment'}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
