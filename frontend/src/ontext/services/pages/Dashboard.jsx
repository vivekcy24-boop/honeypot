{/* Top Stats Row */ }
<div className="grid grid-cols-3 gap-4 mb-6">
    <div className="bg-[#0d1117] border border-[#1f2937] p-4 rounded-sm">
        <span className="text-cyan-400 text-xs font-bold">P</span>
        <div className="text-2xl font-bold text-cyan-400">{samples}/50</div>
        <div className="text-[10px] text-gray-500 uppercase">Profile Samples</div>
    </div>

    <div className="bg-[#0d1117] border border-[#1f2937] p-4 rounded-sm">
        <span className="text-yellow-500 text-xs font-bold">D</span>
        <div className="text-2xl font-bold text-yellow-500">{drift}</div>
        <div className="text-[10px] text-gray-500 uppercase">Behavioral Drift</div>
    </div>

    <div className="bg-[#0d1117] border border-[#1f2937] p-4 rounded-sm">
        <span className="text-orange-500 text-xs font-bold">S</span>
        <div className={`text-2xl font-bold ${watchdog === 'SHADOW' ? 'text-red-500' : 'text-orange-500'}`}>
            {watchdog}
        </div>
        <div className="text-[10px] text-gray-500 uppercase">Watchdog State</div>
    </div>
</div>

{/* Progress Bar Container */ }
<div className="mb-6">
    <div className="flex justify-between text-[10px] text-gray-400 mb-1">
        <span>REAL-TIME TYING ZONE</span>
        <span>{Math.round(progress)}%</span>
    </div>
    <div className="w-full bg-[#161b22] h-1.5 rounded-full">
        <div
            className="bg-cyan-500 h-full shadow-[0_0_10px_#06b6d4] transition-all duration-500"
            style={{ width: `${progress}%` }}
        ></div>
    </div>
</div>
