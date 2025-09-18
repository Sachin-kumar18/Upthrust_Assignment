import React from "react";

export default function ResultCard({ result }) {
  if (!result) return null;
  return (
    <div className="bg-white shadow-sm rounded-md p-4 border">
      <h3 className="text-lg font-semibold mb-2">Final Result</h3>
      <p className="text-sm">{result.final_result}</p>
      <div className="mt-3 text-xs text-slate-500">
        <div>AI: {result.ai_response}</div>
        <div>API: {result.api_response}</div>
        <div className="mt-2 text-right">{new Date(result.timestamp).toLocaleString()}</div>
      </div>
    </div>
  );
}
