"use client";
export default function NeuralHero() {
  return (
    <div className="bg-[#080808] text-white overflow-x-hidden min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── Header ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#080808]/80 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-6 h-[52px] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-white">
              <path d="M8 1L15 8L8 15L1 8L8 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M8 5L11 8L8 11L5 8L8 5Z" fill="currentColor" />
            </svg>
            <span className="text-[11px] tracking-[0.3em] font-medium text-white">NEURAL</span>
          </div>

          <div className="hidden md:flex items-center gap-7 bg-[#141414] border border-white/[0.07] px-5 py-2 rounded-[6px] text-[11px] tracking-[0.1em] text-gray-400">
            {["Home", "Product", "Customers", "Contact", "Pricing"].map((item) => (
              <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
            ))}
          </div>

          <button className="flex items-center gap-2 bg-[#141414] border border-white/[0.07] text-white px-3.5 py-1.5 rounded-[6px] text-[11px] font-medium hover:bg-[#1a1a1a] transition-all">
            <span className="tracking-[0.05em]">View Products</span>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <rect x="1" y="1" width="5" height="5" rx="1" />
              <rect x="8" y="1" width="5" height="5" rx="1" />
              <rect x="1" y="8" width="5" height="5" rx="1" />
              <rect x="8" y="8" width="5" height="5" rx="1" />
            </svg>
          </button>
        </nav>
      </header>

      {/* ── Hero ── */}
      <main className="relative pt-[52px] overflow-hidden">

        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute rounded-full bg-blue-500/10 blur-[200px]"
            style={{ width: 700, height: 700, top: "20%", left: "50%", transform: "translateX(-50%)" }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">

          {/* Tag */}
          <div className="inline-flex items-center justify-center mt-12 mb-8">
            <div className="relative px-6 py-2">
              <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-white/40" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-white/40" />
              <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-white/40" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-white/40" />
              <span className="text-[9px] uppercase tracking-[0.45em] text-gray-300 whitespace-nowrap">
                Entrez dans une nouvelle dimension
              </span>
            </div>
          </div>

          {/* H1 */}
          <h1
            className="font-semibold leading-[1.0] tracking-tight text-white"
            style={{ fontSize: "clamp(44px, 6.5vw, 76px)", letterSpacing: "-0.03em" }}
          >
            Découvrez le Futur des
            <br />
            Casques Immersifs
          </h1>

          <p className="text-gray-400 text-sm max-w-sm mx-auto mt-5 leading-relaxed">
            Une technologie pensée pour effacer la frontière entre
            <br />
            le monde physique et le monde numérique.
          </p>

          {/* Features */}
          <div className="flex items-center justify-center mt-9 mb-0">
            <div className="flex items-center gap-0 border border-white/[0.08] divide-x divide-white/[0.08]">
              <div className="flex items-center gap-2 px-7 py-2.5">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 shrink-0">
                  <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                <span className="text-[8.5px] uppercase tracking-[0.22em] text-gray-400 whitespace-nowrap">Résolution 8K par oeil</span>
              </div>
              <div className="flex items-center gap-2 px-7 py-2.5">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 shrink-0">
                  <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /><line x1="12" y1="2" x2="12" y2="6" /><line x1="12" y1="18" x2="12" y2="22" /><line x1="2" y1="12" x2="6" y2="12" /><line x1="18" y1="12" x2="22" y2="12" />
                </svg>
                <span className="text-[8.5px] uppercase tracking-[0.22em] text-gray-400 whitespace-nowrap">Tracking Neuronal Ultra-Précis</span>
              </div>
              <div className="flex items-center gap-2 px-7 py-2.5">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 shrink-0">
                  <path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><circle cx="12" cy="20" r="1" fill="currentColor" />
                </svg>
                <span className="text-[8.5px] uppercase tracking-[0.22em] text-gray-400 whitespace-nowrap">Audio Spatial Adaptatif</span>
              </div>
            </div>
          </div>

          <div
            className="relative max-w-6xl mx-auto mt-0"
            style={{ minHeight: 560 }}
          >

            {/* Person image + headset glow */}
            <div className="relative flex justify-start">
              <div
                className="absolute pointer-events-none"
                style={{
                  top: "14%", left: "30%",
                  width: 280, height: 280,
                  background: "radial-gradient(circle, rgba(200,220,255,0.55) 0%, rgba(120,180,255,0.25) 35%, transparent 70%)",
                  filter: "blur(30px)",
                  borderRadius: "50%",
                  zIndex: 1,
                }}
              />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDz0AEuG8KUFRvt49_rFTg1-4QpHRt03AqqxDKuxjZsio3swKFka--ptyPxb_rtiBTmbMBesXM1shr16n5IOwuNEt3LAv6vt7maaQzFAqvakT1Hr2ieotgnH6dVtWM-HV_dGdtYfHU5ha2sTjArgJB_blrAQcwlXsU_Ue5tSs92BZuDexTlW-dfIW-E-LmDMgThdDVSlvzz9P7tahujZQ9ENY3yAWN70QkRfbD8EfzNLO0YCpLbffWkzk-5t9QJUaXxriyw82KqZKs"
                alt="Person wearing Neural headset"
                className="w-[60%] ml-[8%] object-contain relative"
                style={{ zIndex: 2 }}
                
              />
            </div>

            {/* Product Card */}
            <div
              className="absolute z-30"
              style={{ width: "200.63px", height: "230.36px", left: "820.6px", top: "60.88px" }}
            >
              <div
                className="relative text-left shadow-2xl"
                style={{
                  width: "100%",
                  height: "100%",
                  // background: "rgba(18,18,18,0.82)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "3px",
                  padding: "12.66px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  boxSizing: "border-box",
                }}
              >
                <span className="absolute -top-[1px] -left-[1px] w-3 h-3 border-t-[1.5px] border-l-[1.5px] border-white/50" />
                <span className="absolute -top-[1px] -right-[1px] w-3 h-3 border-t-[1.5px] border-r-[1.5px] border-white/50" />
                <span className="absolute -bottom-[1px] -left-[1px] w-3 h-3 border-b-[1.5px] border-l-[1.5px] border-white/50" />
                <span className="absolute -bottom-[1px] -right-[1px] w-3 h-3 border-b-[1.5px] border-r-[1.5px] border-white/50" />

                <div style={{
                  flex: 1,
                  // background: "rgba(255,255,255,0.03)",
                  borderRadius: "2px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  minHeight: 0,
                }}>
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi6utNsf5xd2mN8LFzUfvVS5Vx0BbZlvoJ3JyIAFBpGaXYuRz_7CSTBlZkDnilEChhDoUxY3jbXOYj6ONs7c41VMUv5jDJ77B8z5dTbrqbZcbPvos2efcGq6RrUcUADa8i0joKFjHmjMMW_iKhICxPRCOxeZJ_4uM7Tm41C81_HqvNkOyyuzYuz6dxW9dUlFLap5tbO9HygT-oghKrI-Zh44xwgkjt44p_YJLwA2VU4YiBPElBLLCbwjTxYhZUI_mY7kVO3RZWwuQ"
                    alt="Neural 2.0"
                    style={{ maxHeight: "100%", width: "auto", objectFit: "contain" }}
                  />
                </div>

                <div>
                  <h3 style={{ fontSize: "12px", fontWeight: 600, color: "white", margin: 0, letterSpacing: "-0.02em" }}>Neural 2.0</h3>
                  <p style={{ fontSize: "10.5px", color: "#9ca3af", margin: "3px 0 0 0" }}>3 290€</p>
                </div>

                <button style={{
                  width: "70%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "white",
                  color: "black",
                  border: "none",
                  padding: "4px 4px 4px 8px",
                  fontSize: "7.5px",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  borderRadius: "2px",
                  cursor: "pointer",
                  flexShrink: 0,
                }}>
                  <span>Pré-commander</span>
                  <div style={{
                    background: "black",
                    width: 18,
                    height: 18,
                    borderRadius: "2px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round">
                      <rect x="1" y="1" width="4" height="4" rx="0.5" />
                      <rect x="7" y="1" width="4" height="4" rx="0.5" />
                      <rect x="1" y="7" width="4" height="4" rx="0.5" />
                      <rect x="7" y="7" width="4" height="4" rx="0.5" />
                    </svg>
                  </div>
                </button>
              </div>
            </div>

            {/* Focus image — hand aur eye ke beech */}
            <img
              src="/focus.png"
              alt=""
              aria-hidden="true"
              className="absolute pointer-events-none z-25 hidden md:block"
              style={{
                left: "40%",
                top: "16%",
                width: "23%",
                opacity: 1,
              }}
            />

            {/* Wire PNG */}
            <img
              src="/vector.png"
              alt=""
              aria-hidden="true"
              className="absolute pointer-events-none z-20 hidden md:block"
              style={{
                left: "40%",
                top: "28%",
                width: "30%",
                transformOrigin: "top left",
                transform: "rotate(deg)",
                opacity: 1,
                
              }}
              
            />

            {/* Node dot */}
            <div
              aria-hidden="true"
              className="absolute pointer-events-none z-40 hidden md:block"
              style={{
                right: "calc(12% + 195px)",
                top: "calc(18% + 140px)",
                transform: "translate(50%, -50%)",
              }}
            >
              <div style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.07)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 14px 5px rgba(255,255,255,0.18)",
              }}>
                <div style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "white",
                }} />
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}