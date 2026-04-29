import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, CheckCircle2, X } from 'lucide-react';
import 'reactflow/dist/style.css';

import OverviewFlow from './OverviewFlow';
import SmartCityFlow from './SmartCityFlow';
import './App.css';

export default function App() {
  const [currentView, setCurrentView] = useState('overview'); // 'overview' | 'smart-city'
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [copied, setCopied] = useState(false);

  const onNodeClick = (event, node) => {
    if (node.id === 'center') return;
    setSelectedPrompt(node.data);
    setCopied(false);
  };

  const handleCopy = () => {
    if (selectedPrompt) {
      navigator.clipboard.writeText(selectedPrompt.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>
          {currentView === 'overview' 
            ? 'Futuristic RAG Project Ideas' 
            : 'Smart City Digital Twin Architecture'}
        </h1>
        <p>Click any node to copy the prompt</p>
        
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${currentView === 'overview' ? 'active' : ''}`}
            onClick={() => setCurrentView('overview')}
          >
            RAG Overview
          </button>
          <button 
            className={`toggle-btn ${currentView === 'smart-city' ? 'active' : ''}`}
            onClick={() => setCurrentView('smart-city')}
          >
            Smart City Deep Dive
          </button>
        </div>
      </header>

      <div className="flow-container">
        {currentView === 'overview' ? (
          <OverviewFlow onNodeClick={onNodeClick} />
        ) : (
          <SmartCityFlow onNodeClick={onNodeClick} />
        )}
      </div>

      <AnimatePresence>
        {selectedPrompt && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPrompt(null)}
          >
            <motion.div 
              className="modal-content"
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                borderTop: `4px solid ${selectedPrompt.color}`
              }}
            >
              <button className="close-btn" onClick={() => setSelectedPrompt(null)}>
                <X size={20} />
              </button>
              
              <div className="modal-header">
                <div className="modal-icon" style={{ color: selectedPrompt.color, backgroundColor: `${selectedPrompt.color}20` }}>
                  {selectedPrompt.icon && <selectedPrompt.icon size={24} />}
                </div>
                <div>
                  <h2>{selectedPrompt.title}</h2>
                  <p className="modal-subtitle">{selectedPrompt.subtitle}</p>
                </div>
              </div>
              
              <div className="prompt-container">
                <pre>{selectedPrompt.prompt}</pre>
                <button 
                  className={`copy-btn ${copied ? 'copied' : ''}`}
                  onClick={handleCopy}
                  style={{ 
                    backgroundColor: copied ? '#10b981' : `${selectedPrompt.color}30`,
                    color: copied ? '#fff' : selectedPrompt.color,
                    borderColor: copied ? '#10b981' : selectedPrompt.color
                  }}
                >
                  {copied ? (
                    <><CheckCircle2 size={16} /> Copied!</>
                  ) : (
                    <><Copy size={16} /> Copy Prompt</>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
