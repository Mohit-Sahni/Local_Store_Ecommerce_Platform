import { useTheme } from '../context/ThemeContext';

export default function Background() {
  const { isDark } = useTheme();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Base gradient */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-animated'
            : 'bg-gradient-to-br from-slate-50 via-blue-50/50 to-emerald-50/30'
        }`}
      />

      {/* Floating glassmorphism blobs */}
      <div
        className={`absolute top-[10%] left-[5%] w-[30vw] h-[30vw] max-w-80 max-h-80 rounded-full animate-float ${
          isDark ? 'bg-electric/[.06]' : 'bg-electric/[.08]'
        } blur-3xl`}
      />
      <div
        className={`absolute top-[50%] right-[8%] w-[35vw] h-[35vw] max-w-96 max-h-96 rounded-full animate-float-delay ${
          isDark ? 'bg-emerald/[.05]' : 'bg-emerald/[.07]'
        } blur-3xl`}
      />
      <div
        className={`absolute bottom-[15%] left-[30%] w-[28vw] h-[28vw] max-w-72 max-h-72 rounded-full animate-float ${
          isDark ? 'bg-purple-500/[.04]' : 'bg-purple-400/[.06]'
        } blur-3xl`}
        style={{ animationDelay: '4s' }}
      />
      <div
        className={`absolute top-[25%] right-[35%] w-[20vw] h-[20vw] max-w-60 max-h-60 rounded-full animate-float-delay ${
          isDark ? 'bg-pink-500/[.03]' : 'bg-pink-400/[.05]'
        } blur-3xl`}
        style={{ animationDelay: '1s' }}
      />

      {/* Animated glassmorphism shapes */}
      <div
        className={`absolute top-[20%] left-[60%] w-32 h-32 rotate-45 rounded-3xl animate-float ${
          isDark
            ? 'bg-white/[.02] border border-white/[.04]'
            : 'bg-white/40 border border-white/60'
        } backdrop-blur-sm`}
        style={{ animationDuration: '10s' }}
      />
      <div
        className={`absolute top-[60%] left-[15%] w-24 h-24 rotate-12 rounded-2xl animate-float-delay ${
          isDark
            ? 'bg-white/[.015] border border-white/[.03]'
            : 'bg-white/30 border border-white/50'
        } backdrop-blur-sm`}
        style={{ animationDuration: '12s' }}
      />
      <div
        className={`absolute bottom-[30%] right-[20%] w-20 h-20 -rotate-12 rounded-xl animate-float ${
          isDark
            ? 'bg-electric/[.03] border border-electric/[.05]'
            : 'bg-electric/[.05] border border-electric/[.08]'
        } backdrop-blur-sm`}
        style={{ animationDuration: '9s', animationDelay: '3s' }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isDark ? 0.015 : 0.025,
          backgroundImage: `linear-gradient(${
            isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.06)'
          } 1px, transparent 1px), linear-gradient(90deg, ${
            isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.06)'
          } 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Radial glow at top center */}
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vh] ${
          isDark
            ? 'bg-gradient-to-b from-electric/[.06] via-transparent to-transparent'
            : 'bg-gradient-to-b from-electric/[.04] via-transparent to-transparent'
        }`}
        style={{ borderRadius: '0 0 50% 50%' }}
      />
    </div>
  );
}
