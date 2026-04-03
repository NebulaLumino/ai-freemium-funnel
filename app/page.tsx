"use client";
import {useState} from "react";

export default function HomePage() {
  const [formData, setFormData] = useState<Record<string,string>>({});
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const r = await fetch("/api/generate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(formData),
      });
      const d = await r.json();
      setOutput(d.result || "No output.");
    } catch {
      setOutput("Error generating output.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-gray-200 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-teal-400 mb-3">AI Freemium Conversion Funnel Generator</h1>
          <p className="text-gray-400">Fill in the form below to generate startup content.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 mb-8">
          <div key="product_type">
            <label className="block text-sm font-medium text-gray-300 mb-1">Product Type</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-teal-500 placeholder-gray-600 text-sm`}
              value={formData["product_type"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["product_type"]: e.target.value}))}
              required
            />
          </div>
          <div key="user_base_size">
            <label className="block text-sm font-medium text-gray-300 mb-1">User Base Size</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-teal-500 placeholder-gray-600 text-sm`}
              value={formData["user_base_size"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["user_base_size"]: e.target.value}))}
              required
            />
          </div>
          <div key="free_tier_features">
            <label className="block text-sm font-medium text-gray-300 mb-1">Free Tier Features</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-teal-500 placeholder-gray-600 text-sm`}
              value={formData["free_tier_features"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["free_tier_features"]: e.target.value}))}
              required
            />
          </div>
          <div key="paid_tier_price">
            <label className="block text-sm font-medium text-gray-300 mb-1">Paid Tier Price ($/mo)</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-teal-500 placeholder-gray-600 text-sm`}
              value={formData["paid_tier_price"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["paid_tier_price"]: e.target.value}))}
              required
            />
          </div>
          <div key="current_conversion_rate">
            <label className="block text-sm font-medium text-gray-300 mb-1">Current Conversion Rate (%)</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-teal-500 placeholder-gray-600 text-sm`}
              value={formData["current_conversion_rate"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["current_conversion_rate"]: e.target.value}))}
              required
            />
          </div>
          <div key="trial_length">
            <label className="block text-sm font-medium text-gray-300 mb-1">Trial Length (days)</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-teal-500 placeholder-gray-600 text-sm`}
              value={formData["trial_length"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["trial_length"]: e.target.value}))}
              required
            />
          </div>
          <div key="onboarding_flow">
            <label className="block text-sm font-medium text-gray-300 mb-1">Onboarding Flow Description</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-teal-500 placeholder-gray-600 text-sm`}
              value={formData["onboarding_flow"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["onboarding_flow"]: e.target.value}))}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-teal-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50`}
          >
            {loading ? "Generating..." : "Generate Output"}
          </button>
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 whitespace-pre-wrap text-sm leading-relaxed text-gray-300">
            {output}
          </div>
        )}
      </div>
    </div>
  );
}
