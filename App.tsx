
import React, { useState } from 'react';
import { AppView } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PromptLibrary from './components/PromptLibrary';
import Executions from './components/Executions';
import { Database, ShieldCheck, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.PROMPTS:
        return <PromptLibrary />;
      case AppView.EXECUTIONS:
        return <Executions />;
      case AppView.METRICS:
        return <Dashboard />; // Metrics is basically a deeper dashboard
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar currentView={currentView} setView={setView} />
      
      <main className="flex-1 ml-64 p-8">
        <header className="mb-8 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
         <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">LLMOps Control Plane</h1>
            <p className="text-sm text-slate-500">Prompt performance and execution health at a glance.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
                <Database size={14} className="text-blue-500" />
                <span>PostgreSQL: Connected</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
                <ShieldCheck size={14} className="text-emerald-500" />
                <span>Evals: Active</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
                <Zap size={14} className="text-amber-500" />
                <span>Docker: Healthy</span>
            </div>
          </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
