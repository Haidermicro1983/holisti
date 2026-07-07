import { useState } from "react"

export default function UploadLabs() {
  const [file, setFile] = useState(null)
  const [results, setResults] = useState([])

  const handleUpload = async () => {
    if (!file) return alert("Select a PDF first")

    const formData = new FormData()
    formData.append("file", file)

    const res = await fetch("http://localhost:5000/api/upload", {
      method: "POST",
      body: formData,
    })

    const data = await res.json()
    setResults(data.labs || [])
  }

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">
        Upload Lab Results
      </h2>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
        className="border p-4 w-full mb-4"
      />

      <button
        onClick={handleUpload}
        className="bg-black text-white px-6 py-2 rounded"
      >
        Upload & Parse
      </button>

      {/* Parsed Results */}
      {results.length > 0 && (
        <div className="mt-8">
          <h3 className="font-semibold mb-2">Parsed Labs</h3>
          {results.map((lab, i) => (
            <div key={i} className="border p-2 mb-2 rounded">
              <strong>{lab.marker}</strong> — {lab.value} {lab.unit}
              <span className="text-sm text-gray-500 ml-2">
                ({lab.category})
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
