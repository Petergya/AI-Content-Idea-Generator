export default function IdeaCard({ index, idea, onCopy, isCopied }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-5 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <div className="mt-0.5 h-8 w-8 flex-shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-sm font-bold shadow-lg">
          {index}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-gray-900 font-bold text-sm mb-2 leading-tight">{idea.title}</h3>
          <p className="text-gray-600 text-xs mb-3 leading-relaxed">{idea.description}</p>
          <div className="space-y-2">
            <p className="text-gray-800 text-xs font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
              Step-by-Step Guide:
            </p>
            <ol className="text-gray-600 text-xs space-y-1.5 ml-3">
              {idea.steps.map((step, stepIdx) => (
                <li key={stepIdx} className="list-decimal list-inside leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <button 
          className={`text-sm font-semibold flex-shrink-0 ml-3 px-4 py-2 rounded-xl transition-all duration-300 shadow-sm ${
            isCopied 
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg' 
              : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50 border border-blue-200 hover:border-blue-300'
          }`}
          onClick={() => onCopy(idea)}
        >
          {isCopied ? '✓ Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
}