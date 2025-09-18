import React, { useState,  } from "react";
import { runWorkflow } from "./api/apiClient";
import ResultCard from "./components/ResultCard";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [action, setAction] = useState("weather");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);



  const onSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await runWorkflow({ prompt: prompt.trim(), action });
      setResult(res);
      setPrompt("");
    } catch (err) {
      console.error("Run error", err);
      setResult({ final_result: "Error: could not contact backend", ai_response: "", api_response: "", timestamp: new Date().toISOString() });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Upthrust — AI Workflow</h1>
          <p className="text-slate-600 mt-1">Enter a prompt, pick an API, and run the workflow.</p>
        </header>

        <main className="grid gap-6">
          <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow-sm border">
            <label className="block mb-3">
              <span className="text-sm font-medium text-slate-700">Prompt</span>
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="mt-2 block w-full rounded-md border p-3 text-sm"
                placeholder="Write a tweet about today's weather..."
              />
            </label>

            <div className="flex gap-3 items-center">
              <label className="flex-1">
                <span className="text-sm font-medium text-slate-700">API</span>
                <select value={action} onChange={(e) => setAction(e.target.value)} className="mt-2 block w-full rounded-md border p-3 text-sm">
                  <option value="weather">Weather</option>
                  <option value="github">GitHub</option>
                  <option value="news">News</option>
                </select>
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-md bg-sky-600 text-white font-medium hover:bg-sky-700"
                disabled={loading}
              >
                {loading ? "Running…" : "Run"}
              </button>
            </div>
          </form>

          {/* Result */}
          {result && <ResultCard result={result} />}

          {/* History */}
        </main>
      </div>
    </div>
  );
}
