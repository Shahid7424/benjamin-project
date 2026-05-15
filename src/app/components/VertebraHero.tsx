"use client";
import Image from "next/image";
export default function VertebraHero() {
  const cards = [
    {
      title: "Alignement spinal optimisé",
      value: "+4 cm",
      desc: "de taille en moyenne",
      position: "top-[8%] -right-[2%]",
      dotRight: false,
      icon: (
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5" />
        </svg>
      ),
    },
    {
      title: "Technologie neuro-adaptative",
      value: "85%",
      desc: "de réduction des douleurs",
      position: "top-[44%] left-[4%]",
      dotRight: true,
      icon: (
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12h3l3-9 4 18 3-9h7" />
        </svg>
      ),
    },
    {
      title: "Batterie longue durée",
      value: "9H",
      desc: "d'autonomie active",
      position: "top-[55%] -right-[1%]",
      dotRight: false,
      icon: (
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="7" width="16" height="10" rx="2" />
          <line x1="22" y1="11" x2="22" y2="13" />
          <line x1="6" y1="12" x2="14" y2="12" />
        </svg>
      ),
    },
    {
      title: "Mémoire biométrique",
      value: "89%",
      desc: "de constance posturale",
      position: "bottom-[10%] right-[12%]",
      dotRight: false,
      icon: (
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-white text-[#111111] font-sans antialiased overflow-hidden">
      {/* Navbar */}
      <header className="absolute top-0 left-0 right-0 z-50">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-center gap-10">
          {/* Logo pill */}

          <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-1.5 ">
            <div className="relative w-28 h-10">
              <Image
                src="/logo.png"
                alt="Vertebra"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          {/* Links */}
          <div className="hidden md:flex items-center gap-8">
            {["Technology", "Safety", "Products", "Results", "FAQs"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm font-medium text-gray-700 hover:text-[#2D7DFF] transition-colors"
                >
                  {item}
                </a>
              ),
            )}
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="relative pt-16 overflow-hidden bg-[radial-gradient(circle_at_75%_45%,#e8f0ff_0%,#ffffff_55%)]">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.05fr_1fr] gap-8 items-center min-h-[calc(100vh-64px)]">
          {/* Left */}
          <div className="relative z-10 py-10">
            {/* Eyebrow with brackets */}
            <div className="inline-flex items-center mb-6">
              <div className="relative px-3 py-1.5">
                <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gray-400" />
                <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gray-400" />
                <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gray-400" />
                <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gray-400" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
                  Soutien Spinal Intelligent
                </span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-6 tracking-tight text-gray-900">
              Conçu pour soutenir
              <br />
              la posture naturelle
              <br />
              du corps humain
            </h1>

            <p className="text-sm md:text-base text-gray-500 leading-relaxed mb-8 max-w-md">
              Une nouvelle génération de soutien spinal alimentée par une
              intelligence neuro-adaptative et une mémoire biométrique, qui
              ajuste votre posture en temps réel.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <button className="bg-[#2D7DFF] text-white px-6 py-3 rounded-lg text-sm font-semibold shadow-md shadow-blue-500/20 hover:bg-blue-600 transition-colors">
                Découvrir l&apos;expérience
              </button>

              <button className="bg-[#EBEFF4] text-[#111111] px-6 py-3 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
                En savoir plus
              </button>
            </div>

            <div className="flex items-center gap-2 mb-10">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-gray-400"
              >
                <rect x="2" y="6" width="20" height="14" rx="2" />
                <line x1="2" y1="11" x2="22" y2="11" />
              </svg>
              <span className="text-xs text-gray-500">
                Aucune carte bancaire requise
              </span>
            </div>

            {/* Product Card */}
            <div className="bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl p-5 flex items-center gap-5 max-w-md shadow-sm">
              <div className="w-25 h-25 bg-white rounded-xl flex items-center justify-center p-2 shadow-sm shrink-0">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkSXg0XakxKpZ0ucBclUNxB5wLhbtBjHyue-yT33iUi_YOoJ9jbSzbmoW3Z-7iMlXC_259JkZUXB0iQOPVfjyjtB_-rxgmYvbUdKpgRFQ_JKQKY8IMC0IIQDHeQoBNVTNs9XzOtoVkv4Eqv9HDPh3FsesfubI17ZhjvnDReI3EQqYRSRlCkea344evBYTmws9KfX_VJnklichSTpoPKfVN1hBVPozWG2yHUJ9q6FvXWmloacD3xNLUXcqF3REtF4v2vwPgHhdB8XQ"
                  alt="Vertebra X"
                  className="w-full h-auto object-contain"
                />
              </div>

              <div>
                <h3 className="font-bold text-base mb-1">Vertebra X</h3>

                <p className="text-xs text-gray-500 leading-relaxed mb-2">
                  Un système spinal intelligent conçu pour améliorer la posture,
                  optimiser le mouvement et préserver durablement la santé
                  musculo-squelettique.
                </p>

                <a
                  href="#"
                  className="text-xs font-bold inline-flex items-center group text-gray-900"
                >
                  En savoir plus
                  <span className="ml-1">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="relative flex justify-center lg:justify-end items-center h-full">
            <div className="relative w-full max-w-[440px]">
              {/* Main Image */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuALSAC3WLIoGG-K82FajxGayom4bewZDvYr8XCj58C3Y4XKNFiIBjK6Gzdx2xPQkpvoSS3mlQlT7QUbNuxWDLWbw-YfHOpKWUeJevMVpm_nrs9PF4MUX1yz1jtO9dtYRxLk1FJebnzfS3XPQcDYBKFr3VKt8zBiVugJ1j-HRZFL32bK6nN2nEWZcdMr1Chu_oS0y8H63ciXZoKMTads1iegFen04brBpNqfJCYZux6H7hP-TbjldyvBoj2IPkdl3ngWDoKeXe8QVWM"
                alt="Person wearing Vertebra"
                className="w-full h-auto relative z-0"
              />

              {/* Floating Cards */}
              {cards.map((card, i) => (
                <div key={i} className={`absolute ${card.position} z-20`}>
                  <div
                    className={`flex items-center ${card.dotRight ? "flex-row-reverse" : ""}`}
                  >
                    {/* Dot */}
                    <div
                      className={`w-2.5 h-2.5 bg-slate-400 rounded-full border-2 border-white shadow-[0_0_0_3px_rgba(148,163,184,0.35),0_1px_4px_rgba(0,0,0,0.15)] shrink-0 ${card.dotRight ? "ml-2" : "mr-2"}`}
                    />

                    <div className="bg-[rgba(70,70,70,0.55)] backdrop-blur-xl border border-white/10 text-white px-3 py-2 rounded-lg min-w-[140px] shadow-xl">
                      <div className="flex items-center gap-1.5 mb-1 opacity-90">
                        {card.icon}
                        <span className="text-[9px] uppercase tracking-wider font-medium">
                          {card.title}
                        </span>
                      </div>

                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xs font-semibold leading-none">
                          {card.value}
                        </span>

                        <span className="text-[9px] opacity-70">
                          {card.desc}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
