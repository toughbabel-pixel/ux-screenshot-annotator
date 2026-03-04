export default function UploadPanel({ onUpload }) {
  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const isValidType = ['image/png', 'image/jpeg', 'image/jpg'].includes(file.type);
    if (!isValidType) {
      window.alert('Please upload a PNG or JPG file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpload(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">Screenshot</h2>
      <label className="block cursor-pointer rounded-md border border-dashed border-slate-300 p-3 text-center text-sm text-slate-600 hover:border-blue-400 hover:text-blue-600">
        Upload PNG or JPG
        <input className="hidden" type="file" accept="image/png,image/jpeg" onChange={handleUpload} />
      </label>
    </div>
  );
}
