import React from 'react';
import { LoginPage } from './components/LoginPage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#F8F9FA] flex items-center justify-center p-4">
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[100px] pointer-events-none" />
      
      <LoginPage />
      
      {/* System Status Footer */}
      <div className="absolute bottom-8 left-0 w-full flex justify-center items-center gap-2 text-[10px] tracking-[0.2em] font-medium text-gray-400 uppercase pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>Systèmes Opérationnels • v2.4.0</span>
      </div>
    </div>
  );
};

export default App;