


'use client';
import React, { useMemo, useState } from 'react';
import Header from '@/app/component/header';
import Select from '@/app/component/select';
import IdeaCard from '@/app/component/ideaCard';


const PLATFORMS = [
{ value: 'youtube', label: 'YouTube' },
{ value: 'blog', label: 'Blog' },
{ value: 'instagram', label: 'Instagram' },
{ value: 'tiktok', label: 'TikTok' },
{ value: 'twitter', label: 'Twitter/X' },
{ value: 'linkedin', label: 'LinkedIn' }
];


const TONES = [
'Informative', 'Entertaining', 'Inspirational', 'Educational', 'Case Study', 'Storytelling'
];


export default function Home() {
const [platform, setPlatform] = useState('youtube');
const [niche, setNiche] = useState('AI tutorials');
const [audience, setAudience] = useState('Beginners');
const [tone, setTone] = useState('Educational');
const [ideas, setIdeas] = useState<any[]>([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');
const [remaining, setRemaining] = useState(null);
const [showTips, setShowTips] = useState(true);
const [selectedIdea, setSelectedIdea] = useState(null);
const [copiedId, setCopiedId] = useState<number | null>(null);
const [showSuccess, setShowSuccess] = useState(false);

const allText = useMemo(() => ideas.map((idea: any, idx) => `${idx + 1}. ${idea.title}\n${idea.description}\n\nStep-by-Step Guide:\n${idea.steps.map((step: string, stepIdx: number) => `   ${stepIdx + 1}. ${step}`).join('\n')}\n`).join("\n\n"), [ideas]);

async function generate() {
  setLoading(true);
  setError('');
  setShowSuccess(false);
  try {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ platform, niche, audience, tone })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to generate');

    setIdeas(data.ideas || []);
    setRemaining(data.remaining ?? null);
    setShowSuccess(true);
    
    // Scroll to results section
    setTimeout(() => {
      const resultsSection = document.getElementById('results-section');
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 500);
    
    // Auto-hide success message after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
  } catch (e) {
    if (e instanceof Error) {
      setError(e.message);
    } else {
      setError('An unknown error occurred');
    }
  } finally {
    setLoading(false);
  }
}


function copyOne(idea: any, id: number) {
  const content = `${idea.title}\n\n${idea.description}\n\nStep-by-Step Guide:\n${idea.steps.map((step: string, stepIdx: number) => `${stepIdx + 1}. ${step}`).join('\n')}`;
  navigator.clipboard.writeText(content);
  setCopiedId(id);
  setTimeout(() => setCopiedId(null), 2000);
}


function copyAll() {
if (!allText) return;
navigator.clipboard.writeText(allText);
}


function downloadTxt() {
  const blob = new Blob([allText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ideas.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

return (
  <div className="font-sans min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
    <div className="max-w-md mx-auto">
      <Header />
      <main className="mt-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 space-y-6 border border-white/20">
        <Select
          label="Platform"
          value={platform}
          onChange={setPlatform}
        >
          {PLATFORMS.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
        <Select
          label="Niche"
          value={niche}
          onChange={setNiche}
          placeholder="Enter your niche"
          isInput
        />
        <Select
          label="Audience"
          value={audience}
          onChange={setAudience}
          placeholder="Enter your audience"
          isInput
        />
        <Select
          label="Tone"
          value={tone}
          onChange={setTone}
        >
          {TONES.map(t => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
        <button
          className="w-full rounded-2xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 text-white px-6 py-4 mt-6 disabled:opacity-50 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-600 transition-all duration-300 font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          onClick={generate}
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generating Ideas...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">✨</span>
              <span>Generate Ideas</span>
            </div>
          )}
        </button>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4 mt-6 border border-blue-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-blue-800 font-semibold text-sm flex items-center gap-2">
              <span className="text-lg">💡</span>
              Pro Tips
            </h3>
            <button 
              onClick={() => setShowTips(!showTips)}
              className="text-blue-600 hover:text-blue-800 text-xs font-medium"
            >
              {showTips ? 'Hide' : 'Show'}
            </button>
          </div>
                      {showTips && (
              <ul className="text-blue-700 text-xs space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Be specific with your niche for better ideas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Choose the right tone for your target audience</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Follow the step-by-step guides for best results</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Use "Generate New Ideas" to get different content types</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Copy individual ideas or download all at once</span>
                </li>
              </ul>
            )}
        </div>
                {error && (
          <div className="text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm">
            {error}
          </div>
        )}
        {showSuccess && (
          <div className="text-green-600 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm flex items-center gap-2">
            <span className="text-lg">✨</span>
            <span>New ideas generated successfully! Scroll down to see them.</span>
          </div>
        )}
        {remaining !== null && (
          <div className="text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2">
            Remaining quota: {remaining}
          </div>
        )}
        </div>
      </main>
      
      {ideas.length > 0 && (
        <div id="results-section" className="mt-8 space-y-4">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-2">✨ Your Generated Ideas</h2>
            <p className="text-gray-600 text-sm">Click on any idea to copy it, or use the buttons below</p>
          </div>
          
          <div className="flex gap-3 justify-center flex-wrap">
            <button
              className="rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 text-sm font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              onClick={copyAll}
            >
              📋 Copy All Ideas
            </button>
            <button
              className="rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-3 text-sm font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              onClick={downloadTxt}
            >
              💾 Download All
            </button>
            <button
              className="rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 text-sm font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              onClick={generate}
              disabled={loading}
            >
              🔄 Generate New Ideas
            </button>
          </div>
          
          <div className="space-y-3">
                                {ideas.map((idea, idx) => (
              <IdeaCard
                key={idx}
                idea={idea}
                onCopy={() => copyOne(idea, idx)}
                index={idx + 1}
                isCopied={copiedId === idx}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);
}


