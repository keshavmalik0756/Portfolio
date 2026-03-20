export default function Loading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="flex flex-col items-center gap-6">
        {/* Premium glowing spinner/pulse effect */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-white/10 animate-ping"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-white animate-spin"></div>
        </div>
        <div className="text-gray-400 font-mono text-sm tracking-widest animate-pulse">
          INITIALIZING...
        </div>
      </div>
    </div>
  );
}
