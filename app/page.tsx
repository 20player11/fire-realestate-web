'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Building, Check, ChevronRight, GraduationCap, House,
  Mail, Sun, Moon, Menu, Users, X
} from 'lucide-react';

// Zvětšená a přesně zarovnaná komponenta Logo
const Logo = ({ darkMode, className = "h-11 sm:h-12" }: { darkMode?: boolean; className?: string }) => (
  <div className="flex items-center gap-3.5">
    <img 
      src="/logo.svg" 
      alt="FIRE Logo" 
      className={`w-auto object-contain transition-all ${className} ${
        darkMode ? 'brightness-0 invert' : ''
      }`}
    />
    <div className="flex flex-col justify-center leading-none">
      <span className={`font-extrabold tracking-wider text-xl sm:text-2xl ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
        FIRE
      </span>
      <span className={`text-[10px] sm:text-[11px] tracking-[0.28em] font-semibold uppercase mt-1 ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
        REAL ESTATE
      </span>
    </div>
  </div>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const RENTAL_CATEGORIES = [
  {
    id: 'student-housing',
    title: 'Byty pro studenty',
    description: 'Bydlení k pronájmu pro studenty v rámci školního projektu.',
    icon: House,
  },
  {
    id: 'workspaces',
    title: 'Kanceláře a pracovní prostory',
    description: 'Prostory k pronájmu pro práci v rámci školního projektu.',
    icon: Building,
  },
] as const;

type View = 'home' | 'portfolio' | 'about' | 'team' | 'contact';
const CONTACT_EMAIL = 'fiktivnifirma@gcbrod.cz';

export default function FireRealEstatePremium() {
  const [activeView, setActiveView] = useState<View>('home');
  const [contactIntent, setContactIntent] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const theme = {
    bg: darkMode ? 'bg-[#0b1322] text-slate-200' : 'bg-[#f6f8fc] text-slate-700',
    header: darkMode ? 'bg-[#0b1322]/95 border-slate-700/70' : 'bg-white/95 border-slate-200',
    card: darkMode ? 'bg-[#131f34] border-slate-700/70' : 'bg-white border-slate-200 shadow-sm',
    cardAlt: darkMode ? 'bg-[#13223a] border-slate-700/70' : 'bg-[#edf3fc] border-slate-200',
    heading: darkMode ? 'text-white' : 'text-[#122342]',
    muted: darkMode ? 'text-slate-300' : 'text-slate-700',
    subtle: darkMode ? 'text-slate-400' : 'text-slate-600',
    accent: darkMode ? 'text-[#ecc47e]' : 'text-[#815318]',
    btnPrimary: darkMode ? 'bg-[#ecc47e] text-[#17243a] hover:bg-[#f7d8a1]' : 'bg-[#14356a] text-white hover:bg-[#23477d]',
    btnSecondary: darkMode ? 'bg-[#1c3052] text-white border-slate-700 hover:bg-[#25406a]' : 'bg-[#edf3fc] text-[#14356a] border-slate-200 hover:bg-blue-100',
    btnNavActive: darkMode ? 'bg-[#25406a] text-white shadow-sm' : 'bg-[#dce9fa] text-[#14356a] shadow-sm',
    btnNavInactive: darkMode ? 'text-slate-300 hover:bg-slate-800 hover:text-white' : 'text-slate-700 hover:bg-slate-100 hover:text-[#14356a]',
    innerCard: darkMode ? 'bg-[#1c3052]' : 'bg-[#e2ecfb]',
    iconBg: darkMode ? 'bg-[#1c3052] text-[#ecc47e]' : 'bg-[#dce9fa] text-[#14356a]',
    footer: darkMode ? 'bg-[#101b2d] border-slate-700/70' : 'bg-white border-slate-200',
    mobileMenuBg: darkMode ? 'bg-[#0b1322] border-slate-700' : 'bg-white border-slate-200',
  };

  const navItems: ReadonlyArray<{ id: View; label: string }> = [
    { id: 'home', label: 'Přehled' },
    { id: 'portfolio', label: 'Pronájmy' },
    { id: 'about', label: 'O nás' },
    { id: 'team', label: 'Náš tým' },
  ];

  const handleNavClick = (view: View) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-amber-200 selection:text-slate-950 flex flex-col transition-colors duration-300 ${theme.bg}`}>

      {/* Navigace */}
      <header className={`fixed top-0 inset-x-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${theme.header}`}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <button onClick={() => handleNavClick('home')} className="flex items-center text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500">
            <Logo darkMode={darkMode} className="h-10 sm:h-11" />
          </button>

          {/* Desktop Navigace */}
          <nav aria-label="Hlavní navigace" className={`hidden md:flex gap-0.5 rounded-full border p-1 ${darkMode ? 'bg-[#13223a] border-slate-700/70' : 'bg-white border-slate-200'}`}>
            {navItems.map(tab => (
              <button
                key={tab.id}
                onClick={() => handleNavClick(tab.id)}
                aria-current={activeView === tab.id ? 'page' : undefined}
                className={`px-3 lg:px-5 whitespace-nowrap py-2 rounded-full text-sm font-medium transition-all ${
                  activeView === tab.id ? theme.btnNavActive : theme.btnNavInactive
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Dark / Light mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-full border transition-colors ${
                darkMode ? 'bg-zinc-900 border-white/10 text-amber-400 hover:bg-zinc-800' : 'bg-zinc-100 border-zinc-300 text-zinc-700 hover:bg-zinc-200'
              }`}
              aria-label={darkMode ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'}
              title={darkMode ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button 
              onClick={() => handleNavClick('contact')}
              className={`hidden md:block text-sm font-medium px-5 py-2.5 rounded-full transition-colors ${theme.btnPrimary}`}
            >
              Kontakt
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(open => !open)}
              aria-label={mobileMenuOpen ? 'Zavřít navigaci' : 'Otevřít navigaci'}
              aria-expanded={mobileMenuOpen}
              className={`md:hidden p-2.5 rounded-full border transition-colors ${
                darkMode ? 'bg-zinc-900 border-white/10 text-white' : 'bg-zinc-100 border-zinc-300 text-zinc-900'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigace */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-b px-6 py-6 backdrop-blur-2xl ${theme.mobileMenuBg}`}
            >
              <nav aria-label="Mobilní navigace" className="flex flex-col gap-2">
                {navItems.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => handleNavClick(tab.id)}
                    aria-current={activeView === tab.id ? 'page' : undefined}
                    className={`py-3 px-4 rounded-xl text-left font-medium text-base transition-colors ${
                      activeView === tab.id ? theme.btnNavActive : theme.btnNavInactive
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                <button
                  onClick={() => handleNavClick('contact')}
                  className={`mt-2 py-3 px-4 rounded-xl text-center font-medium text-base transition-colors ${theme.btnPrimary}`}
                >
                  Kontakt
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hlavní obsah */}
      <main ref={mainRef} tabIndex={-1} className="focus:outline-none flex-1 pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 max-w-[1400px] mx-auto w-full">
        <AnimatePresence mode="wait">

          {/* VIEW: Přehled */}
          {activeView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-20 sm:space-y-32"
            >
              <section className={`rounded-[2rem] border px-5 py-9 sm:px-12 sm:py-14 lg:px-16 lg:py-20 ${darkMode ? 'border-slate-700/70 bg-gradient-to-br from-[#1c3052] via-[#131f34] to-[#0f182a]' : 'border-slate-200 bg-gradient-to-br from-[#e7effc] via-white to-[#faf4e9]'}`}>
                <p className={`mb-4 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase ${theme.accent}`}>
                  <span aria-hidden="true" className="inline-block h-px w-5 bg-current" /> Školní fiktivní firma
                </p>
                <h1 className={`text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tighter mb-6 sm:mb-8 leading-[1.1] ${theme.heading}`}>
                  Bydlení pro studenty. <br />
                  <span className={darkMode ? 'text-[#c0d5f6]' : 'text-[#26558c]'}>Prostor pro práci.</span>
                </h1>
                <p className={`text-base sm:text-xl max-w-2xl font-light leading-relaxed ${theme.muted}`}>
                  FIRE Real Estate je školní fiktivní firma. V našem projektu se věnujeme pronájmu bytů pro studenty, kanceláří a pracovních prostor.
                </p>
                <div className="mt-8 sm:mt-10 flex flex-wrap gap-4">
                  <button onClick={() => handleNavClick('portfolio')} className={`w-full sm:w-auto px-8 py-4 rounded-full font-medium transition-colors flex items-center justify-center gap-2 ${theme.btnPrimary}`}>
                    Prohlédnout pronájmy <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </section>

              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {[
                  { icon: House, t: 'Byty pro studenty', d: 'Bydlení je v našem projektu určené výhradně studentům.' },
                  { icon: Building, t: 'Pracovní prostory', d: 'Druhou část našeho projektu tvoří pronájem kanceláří a pracovních prostor.' },
                  { icon: GraduationCap, t: 'Školní fiktivní firma', d: 'FIRE je projekt Gymnázia Český Brod. Nejde o skutečnou nabídku nemovitostí.' },
                ].map((f, i) => (
                  <div key={i} className={`p-6 sm:p-8 rounded-[2rem] border transition-colors ${theme.cardAlt}`}>
                    <f.icon aria-hidden="true" className={`w-6 h-6 mb-6 ${theme.accent}`} />
                    <h3 className={`text-lg sm:text-xl font-medium mb-3 ${theme.heading}`}>{f.t}</h3>
                    <p className={`text-sm leading-relaxed ${theme.subtle}`}>{f.d}</p>
                  </div>
                ))}
              </section>
            </motion.div>
          )}

          {/* VIEW: Nabídka */}
          {activeView === 'portfolio' && (
            <motion.div
              key="portfolio"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8 sm:space-y-12"
            >
              <div>
                <h2 className={`text-3xl sm:text-4xl font-medium tracking-tight mb-2 sm:mb-4 ${theme.heading}`}>Pronájmy</h2>
                <p className={theme.muted}>Dvě oblasti, kterým se věnujeme v našem školním projektu. Nejde o skutečné inzeráty.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {RENTAL_CATEGORIES.map(category => (
                  <article key={category.id} className={`group rounded-[2rem] border overflow-hidden flex flex-col transition-all ${theme.card}`}>
                    <div className={`relative h-40 sm:h-48 flex items-center justify-center ${theme.innerCard}`}>
                      <category.icon aria-hidden="true" className={`w-16 h-16 transition-transform group-hover:scale-105 ${theme.accent}`} />
                    </div>
                    <div className="p-6 flex-1">
                      <h3 className={`text-xl sm:text-2xl font-medium ${theme.heading}`}>{category.title}</h3>
                      <p className={`mt-2 text-sm sm:text-base ${theme.muted}`}>{category.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          )}

          {/* VIEW: O nás */}
          {activeView === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl space-y-12 sm:space-y-16"
            >
              <div>
                <h2 className={`text-3xl sm:text-4xl font-medium tracking-tight mb-6 ${theme.heading}`}>O FIRE Real Estate</h2>
                <div className={`space-y-6 text-base sm:text-lg font-light leading-relaxed ${theme.muted}`}>
                  <p>
                    <strong className={theme.heading}>FIRE Real Estate</strong> je školní fiktivní firma Gymnázia Český Brod.
                  </p>
                  <p>
                    Na projektu si zkoušíme, jak funguje fiktivní firma zaměřená na pronájem. Na tomto webu nepřijímáme rezervace ani neuzavíráme nájemní smlouvy.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div className={`p-6 sm:p-8 rounded-[2rem] border transition-colors ${darkMode ? 'bg-[#1c3052] text-white border-slate-700' : 'bg-[#14356a] text-white border-transparent'}`}>
                  <h3 className="text-2xl font-medium tracking-tight mb-2">Bydlení pro studenty</h3>
                  <p className={`mb-6 text-sm text-slate-200`}>V rámci projektu se věnujeme pronájmu bytů výhradně studentům.</p>
                </div>

                <div className={`p-6 sm:p-8 rounded-[2rem] border ${theme.cardAlt}`}>
                  <h3 className={`text-2xl font-medium tracking-tight mb-2 ${theme.heading}`}>Prostory pro práci</h3>
                  <p className={`mb-6 text-sm ${theme.subtle}`}>Vedle bytů se v projektu věnujeme také pronájmu kanceláří a pracovních prostor.</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW: Náš tým */}
          {activeView === 'team' && (
            <motion.div
              key="team"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-5xl mx-auto space-y-8 sm:space-y-12"
            >
              <section aria-labelledby="team-heading">
                <p className={`mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${theme.accent}`}>
                  <Users aria-hidden="true" className="h-4 w-4" /> Lidé za FIRE
                </p>
                <h1 id="team-heading" className={`text-4xl sm:text-5xl font-medium tracking-tight ${theme.heading}`}>Náš tým</h1>
                <p className={`mt-4 max-w-xl text-base sm:text-lg ${theme.muted}`}>
                  Seznamte se s vedením studentského týmu FIRE Real Estate z Gymnázia Český Brod.
                </p>
              </section>

              <div className="grid gap-5 md:grid-cols-2 sm:gap-6">
                <article className={`rounded-[2rem] overflow-hidden border ${theme.card}`}>
                  <div className={`relative aspect-[4/3] ${theme.innerCard}`}>
                    <Image src="/team/director.webp" alt="Filip Doucha" fill sizes="(min-width: 1080px) 500px, (min-width: 768px) 50vw, 100vw" className="object-contain" />
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className={`mb-2 text-xs font-semibold uppercase tracking-wider ${theme.accent}`}>Ředitel</p>
                    <h2 className={`text-2xl font-medium ${theme.heading}`}>Filip Doucha</h2>
                  </div>
                </article>
                <article className={`rounded-[2rem] overflow-hidden border ${theme.card}`}>
                  <div className={`relative aspect-[4/3] ${theme.innerCard}`}>
                    <Image src="/team/operations.webp" alt="Jaroslav Záboj a Michal Jelínek" fill sizes="(min-width: 1080px) 500px, (min-width: 768px) 50vw, 100vw" className="object-contain" />
                  </div>
                  <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
                    <div>
                      <p className={`mb-2 text-xs font-semibold uppercase tracking-wider ${theme.accent}`}>Zástupce ředitele</p>
                      <h2 className={`text-xl font-medium ${theme.heading}`}>Jaroslav Záboj</h2>
                    </div>
                    <div>
                      <p className={`mb-2 text-xs font-semibold uppercase tracking-wider ${theme.accent}`}>Hlavní tiskový mluvčí</p>
                      <h2 className={`text-xl font-medium ${theme.heading}`}>Michal Jelínek</h2>
                    </div>
                  </div>
                </article>
              </div>
              <button onClick={() => handleNavClick('contact')} className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium transition-colors ${theme.btnPrimary}`}>
                Kontaktovat tým <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </motion.div>
          )}

          {/* VIEW: Kontakt */}
          {activeView === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-2xl mx-auto"
            >
              <div className={`p-6 sm:p-10 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] border ${theme.card}`}>
                {contactIntent === null ? (
                  <div className="space-y-6 sm:space-y-8">
                    <div>
                      <h3 className={`text-2xl sm:text-3xl font-medium tracking-tight ${theme.heading}`}>Na co se chcete zeptat?</h3>
                      <p className={`mt-2 text-sm sm:text-base ${theme.subtle}`}>Vyberte téma a otevřete rozepsaný e-mail pro tým FIRE.</p>
                    </div>

                    <div className="grid gap-3">
                      {[
                        'Bydlení pro studenty',
                        'Kanceláře a pracovní prostory',
                        'Dotaz ke školnímu projektu',
                      ].map(intent => (
                        <button
                          key={intent}
                          onClick={() => setContactIntent(intent)}
                          className={`p-4 sm:p-5 rounded-2xl border text-left transition-all flex justify-between items-center group ${theme.btnSecondary}`}
                        >
                          <span className="font-medium text-sm sm:text-base pr-2">{intent}</span>
                          <ChevronRight className="w-5 h-5 shrink-0 opacity-60 group-hover:opacity-100" />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 sm:py-8 space-y-6">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${theme.iconBg}`}>
                      <Check className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className={`text-2xl font-medium ${theme.heading}`}>Napište týmu FIRE</h3>
                      <p className={`mt-2 text-sm sm:text-base max-w-sm mx-auto ${theme.muted}`}>
                        Vybrané téma doplníme do předmětu. E-mail odešlete až ze své poštovní aplikace.
                      </p>
                    </div>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`FIRE: ${contactIntent}`)}`}
                      className={`block w-full py-4 rounded-2xl font-medium transition-colors mt-4 ${theme.btnPrimary}`}
                    >
                      Napsat e-mail
                    </a>
                    <button onClick={() => setContactIntent(null)} className={`text-sm ${theme.subtle} hover:underline block mx-auto`}>
                      ← Zpět k výběru
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Patička */}
      <footer className={`border-t py-12 px-4 sm:px-6 transition-colors duration-300 ${theme.footer}`}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="sm:col-span-2 space-y-4">
            <Logo darkMode={darkMode} className="h-9 sm:h-10" />
            <p className={`text-sm max-w-sm ${theme.subtle}`}>
              Školní fiktivní firma zaměřená na pronájem bytů pro studenty, kanceláří a pracovních prostor.
            </p>
          </div>
          <div>
            <h4 className={`font-medium mb-4 ${theme.heading}`}>Kontakt</h4>
            <ul className={`space-y-3 text-sm ${theme.subtle}`}>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 shrink-0" /> <a className="hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li className="flex items-center gap-2 mt-4"><InstagramIcon className="w-4 h-4 shrink-0" /> <a className="hover:underline" href="https://www.instagram.com/fire.s.r.o/">@fire.s.r.o</a></li>
            </ul>
          </div>
          <div>
            <h4 className={`font-medium mb-4 ${theme.heading}`}>Školní projekt</h4>
            <ul className={`space-y-2 text-sm ${theme.subtle}`}>
              <li>Gymnázium Český Brod</li>
              <li>Fiktivní firma</li>
              <li><button onClick={() => handleNavClick('team')} className="hover:underline">Náš tým</button></li>
            </ul>
          </div>
        </div>
        <div className={`max-w-[1400px] mx-auto pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs border-white/5 ${theme.subtle}`}>
          <p>© {new Date().getFullYear()} FIRE Real Estate</p>
        </div>
      </footer>
    </div>
  );
}
