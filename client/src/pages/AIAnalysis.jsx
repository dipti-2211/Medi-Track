import { Brain, Loader2, FileText } from "lucide-react";
import { useState } from "react";

export default function AIAnalysis() {
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState(null);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setInsight(null);

    try {
      // Mock API call (replace with real backend endpoint)
      const res = await fetch("http://localhost:5000/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patientData: inputText }),
      });
      const data = await res.json();
      setInsight(data.summary || "AI Summary coming soon...");
    } catch (err) {
      console.error(err);
      setInsight("❌ Failed to fetch insights.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-700 flex items-center gap-3">
          <Brain className="text-purple-600" size={32} />
          AI Insights
        </h2>
        <p className="text-gray-500 mt-1">
          Get instant AI-powered summaries & recommendations from your medical reports.
        </p>
      </div>

      {/* Input Section */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <textarea
          className="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-purple-400 focus:outline-none"
          rows={5}
          placeholder="Paste patient data, doctor’s notes, or select reports for analysis..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        <div className="flex justify-end mt-4">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="flex items-center bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-2 rounded-lg shadow hover:opacity-90 transition"
          >
            {loading ? <Loader2 className="animate-spin mr-2" size={20} /> : <FileText className="mr-2" size={20} />}
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>
      </div>

      {/* AI Output Section */}
      {insight && (
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-purple-200 p-6 rounded-xl shadow-lg animate-fadeIn">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">AI Summary</h3>
          <p className="text-gray-600 leading-relaxed">{insight}</p>
        </div>
      )}
    </div>
  );
}
