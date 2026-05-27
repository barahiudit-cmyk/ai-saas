export const BackgroundEffect = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#030303]">
    {/* Aurora Glows */}
    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/20 rounded-full blur-[120px] animate-pulse" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
    
    {/* Noise Texture Overlay */}
    <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" 
         style={{ backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')` }} />
  </div>
);