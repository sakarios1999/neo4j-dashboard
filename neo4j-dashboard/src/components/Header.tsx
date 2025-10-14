import { Sparkles, FileText, Maximize2 } from "lucide-react";

interface HeaderProps {
  onToggleAI: () => void;
  onViewDocument: () => void;
}

export default function Header({ onToggleAI, onViewDocument }: HeaderProps) {
  return (
    <header className="flex items-center justify-between p-4 border-b border-white/10">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          NDS3 Knowledge Graph
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Qatar National Development Strategy 2024-2030
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onToggleAI}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          AI Assistant
        </button>
        <button
          onClick={onViewDocument}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <FileText className="w-4 h-4" />
          View Document
        </button>
        <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
          <Maximize2 className="w-4 h-4 text-white" />
        </button>
      </div>
    </header>
  );
}
