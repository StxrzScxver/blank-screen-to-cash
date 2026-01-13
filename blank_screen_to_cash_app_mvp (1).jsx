import React, { useState } from "react";

export default function App() {
  const [tab, setTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Blank Screen → Cash</h1>
        <p className="text-gray-600 mb-6">A simple AI-powered system to sell services, productize them, and automate delivery.</p>

        <div className="flex gap-2 mb-6">
          {[
            ["dashboard", "Dashboard"],
            ["outreach", "Client Outreach"],
            ["content", "AI Content Generator"],
            ["products", "Digital Products"],
            ["automation", "Automation"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium ${
                tab === key ? "bg-black text-white" : "bg-white shadow"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "dashboard" && (
          <Card title="Daily Targets">
            <ul className="space-y-2">
              <li>Day 1–2: Close 3 service clients ($100)</li>
              <li>Day 3–5: Sell templates + services ($500)</li>
              <li>Day 6–14: Sell automated system ($2,000)</li>
            </ul>
          </Card>
        )}

        {tab === "outreach" && (
          <Card title="Copy/Paste Outreach Script">
            <textarea
              className="w-full p-3 border rounded-xl"
              rows={6}
              defaultValue={`Hey! I came across your page and noticed you don’t post consistently.
I help small businesses get 30 days of ready-to-post content in 24 hours.
Want me to make you a free sample post?`}
            />
          </Card>
        )}

        {tab === "content" && (
          <Card title="AI Prompt Generator">
            <p className="text-sm mb-2">Paste this into ChatGPT:</p>
            <pre className="bg-gray-900 text-green-200 p-4 rounded-xl text-sm overflow-x-auto">
{`Create 30 Instagram captions for a [BUSINESS TYPE].
Tone: friendly, local, trustworthy.
Goal: get more leads.
Include a call-to-action in each post.`}
            </pre>
          </Card>
        )}

        {tab === "products" && (
          <Card title="Product Builder">
            <ul className="list-disc ml-5 space-y-2">
              <li>30-Day Content Pack (PDF)</li>
              <li>Canva Templates</li>
              <li>AI Prompt Library</li>
              <li>Posting Checklist</li>
            </ul>
            <p className="mt-3 text-sm text-gray-600">Sell via Gumroad or Etsy.</p>
          </Card>
        )}

        {tab === "automation" && (
          <Card title="Automation Stack">
            <ul className="list-disc ml-5 space-y-2">
              <li>Gumroad → automatic product delivery</li>
              <li>Google Drive → file hosting</li>
              <li>Notion → system hub</li>
              <li>Email autoresponder (later)</li>
            </ul>
          </Card>
        )}
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      {children}
    </div>
  );
}
