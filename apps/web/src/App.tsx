import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, MapPin, ShieldAlert, Wifi, Users, Plus, X } from 'lucide-react';
import { io } from 'socket.io-client';
import { MapView } from './components/Map';

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [isReporting, setIsReporting] = useState(false);

  useEffect(() => {
    const socket = io('http://localhost:5000');

    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('join_region', 'region_sf_01');
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-6 gap-6 relative">
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-panel rounded-2xl p-4 flex justify-between items-center z-10"
      >
        <div className="flex items-center gap-3">
          <div className="bg-red-500/20 p-2 rounded-lg">
            <ShieldAlert className="text-red-500 w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-400">
              ResiliNet
            </h1>
            <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">Command Center</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsReporting(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-red-500/20"
          >
            <Plus className="w-4 h-4" /> Report Incident
          </button>
          <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-full text-sm border-slate-700/50 border hidden md:flex">
            <Wifi className={`w-4 h-4 ${isConnected ? 'text-green-400' : 'text-red-400 animate-pulse'}`} />
            <span className={isConnected ? 'text-green-400' : 'text-red-400'}>
              {isConnected ? 'Telemetry Active' : 'Offline Mode'}
            </span>
          </div>
        </div>
      </motion.header>

      {/* Main Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Sidebar - Active Incidents */}
        <motion.aside 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 glass-panel rounded-2xl p-4 flex flex-col gap-4"
        >
          <div className="flex justify-between items-center pb-2 border-b border-slate-700/50">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5 text-orange-400" /> Live Incidents
            </h2>
            <span className="bg-slate-800 text-xs px-2 py-1 rounded-md text-slate-300">3 Active</span>
          </div>
          
          <div className="flex-1 flex flex-col gap-3 overflow-y-auto">
            {/* Mock Incident Card */}
            <div className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 rounded-xl p-3 cursor-pointer transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold px-2 py-1 bg-red-500/20 text-red-400 rounded">FIRE - URGENT</span>
                <span className="text-xs text-slate-400">2 min ago</span>
              </div>
              <h3 className="font-medium text-sm mb-1">Structural Fire at Main St</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Sector 4
              </p>
            </div>
          </div>
        </motion.aside>

        {/* Center - Map View */}
        <motion.main 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 relative min-h-[500px]"
        >
          <MapView />
        </motion.main>

        {/* Right Sidebar - Resource Allocation */}
        <motion.aside 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-1 glass-panel rounded-2xl p-4 flex flex-col gap-4"
        >
          <div className="flex justify-between items-center pb-2 border-b border-slate-700/50">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" /> Active Units
            </h2>
          </div>
          
          <div className="flex flex-col gap-3">
             <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-3">
               <div className="flex justify-between items-center">
                 <span className="font-medium text-sm">Medic-Alpha</span>
                 <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full">Available</span>
               </div>
             </div>
             <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 opacity-50">
               <div className="flex justify-between items-center">
                 <span className="font-medium text-sm">Engine-4</span>
                 <span className="text-xs px-2 py-1 bg-orange-500/20 text-orange-400 rounded-full">Dispatched</span>
               </div>
             </div>
          </div>
        </motion.aside>

      </div>

      {/* Distress Form Modal (PWA Logic) */}
      <AnimatePresence>
        {isReporting && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-panel w-full max-w-md rounded-2xl p-6 relative border border-slate-600/50"
            >
              <button 
                onClick={() => setIsReporting(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <ShieldAlert className="text-red-400 w-5 h-5" /> Report Incident
              </h2>
              
              <form className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Incident Type</label>
                  <select className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-red-400">
                    <option>FIRE</option>
                    <option>MEDICAL</option>
                    <option>STRUCTURAL_COLLAPSE</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Description</label>
                  <textarea 
                    rows={3} 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-red-400"
                    placeholder="Describe the situation..."
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Severity (1-10)</label>
                  <input 
                    type="number" 
                    min="1" max="10" 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-red-400"
                  />
                </div>
                
                <button type="button" onClick={() => setIsReporting(false)} className="mt-2 w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                  Submit Report (Offline Ready)
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
