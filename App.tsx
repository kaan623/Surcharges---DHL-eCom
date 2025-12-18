
import React, { useState } from 'react';
import { TabType } from './types';
import { FEES, APPLICABILITY } from './data';
import FeeTable from './components/FeeTable';
import ApplicabilityMatrix from './components/ApplicabilityMatrix';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('list');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFees = FEES.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    f.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const downloadCSV = () => {
    let csvContent = "Category,Fee Name,Description,Charge\n";
    FEES.forEach(f => {
      csvContent += `"${f.category}","${f.name}","${f.description}","${f.charge}"\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "DHL_Surcharges.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-red-600 text-white p-2 rounded font-bold text-xl tracking-tighter">DHL</div>
            <h1 className="text-xl font-bold text-slate-800">Surcharge Explorer</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={downloadCSV}
              className="hidden sm:inline-flex items-center px-4 py-2 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Export Excel (CSV)
            </button>
            <div className="relative">
              <input
                type="text"
                placeholder="Search fees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full sm:w-64 pl-4 pr-10 py-2 border border-slate-300 rounded-md leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm transition duration-150 ease-in-out"
              />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('list')}
              className={`${
                activeTab === 'list'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200`}
            >
              Fee List & Details
            </button>
            <button
              onClick={() => setActiveTab('applicability')}
              className={`${
                activeTab === 'applicability'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200`}
            >
              Product Applicability Matrix
            </button>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'list' ? (
          <FeeTable fees={filteredFees} />
        ) : (
          <ApplicabilityMatrix data={APPLICABILITY} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
          <p>This data is based on DHL eCommerce's list of Fees and Surcharges (Exhibit B). All rates subject to change.</p>
          <p className="mt-2">&copy; {new Date().getFullYear()} Surcharge Explorer Utility</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
