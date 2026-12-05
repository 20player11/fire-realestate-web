/* eslint-disable @next/next/no-img-element -- Preserve the original gallery and illustration sizing. */
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ArrowRight,
  MapPin,
  Building,
  ChevronRight,
  GraduationCap,
  Ruler,
  Shield,
  Mail,
  Camera,
  Sun,
  Moon,
  Menu,
  X,
  MessageSquare,
  Send,
  Bot,
  Minimize2,
  Maximize2,
  Compass,
  Layers,
  UserCheck,
} from "lucide-react";
const ChatText = ({ children }) => (
  <span className="whitespace-pre-line">{children}</span>
);
const Logo = ({ darkMode: darkMode, className = "" }) => (
  <div className={`flex items-center gap-3.5 ${className}`}>
    <img
      src="/logo.svg"
      alt="FIRE Real Estate"
      className={`h-9 sm:h-10 w-auto object-contain transition-all duration-500 ${darkMode ? "brightness-0 invert opacity-95" : "opacity-90"}`}
    />
    <div className="flex flex-col justify-center leading-none">
      <span
        className={`font-semibold tracking-[0.18em] text-xl sm:text-[1.35rem] ${darkMode ? "text-[#f5efe4]" : "text-[#201d18]"}`}
      >
        {"FIRE"}
      </span>
      <span
        className={`text-[9px] sm:text-[10px] tracking-[0.36em] font-medium uppercase mt-1.5 ${darkMode ? "text-[#938a7d]" : "text-[#7c7266]"}`}
      >
        {"REAL ESTATE"}
      </span>
    </div>
  </div>
);
const PROPERTIES = [
  {
    id: "p1",
    title: "Residence Labská",
    location: "Pardubice - centrum",
    type: "2+kk",
    area: "71,4 m²",
    price: "14 500 Kč / měs.",
    status: "Pro studenty",
    description: `Moderní a prostorný byt 2+kk situovaný v prestižní lokalitě v centru Pardubic u řeky Elbe/Labská. Byt nabízí nadstandardní prosvětlení díky velkoformátovým okno a jihozápadní orientaci. 

Dispozice zahrnuje velkorysý obývací pokoj s plně vybaveným kuchyňským koutem, samostatnou ložnici se vstupem na balkon a praktickou samostatnou spižírnu. `,
    params: [
      {
        label: "Podlaží",
        value: "4. NP z 6",
      },
      {
        label: "Stav",
        value: "Po rekonstrukci (2023)",
      },
      {
        label: "Energetická třída",
        value: "B - Úsporná",
      },
      {
        label: "Orientace",
        value: "Jihozápad",
      },
      {
        label: "Vytápění",
        value: "Dálkové / Ústřední",
      },
      {
        label: "Parkování",
        value: "Abonentské v zóně",
      },
    ],
    images: [
      "/rental/labska-pokoj.webp",
      "/rental/labska-kuchynobyvak.webp",
      "/rental/labska-planek.webp",
    ],
    tags: ["Balkon", "Spižírna", "Výhled na centrum"],
  },
  {
    id: "p2",
    title: "Residence u Synagogy",
    location: "Plzeň",
    type: "4 ložnice",
    area: "81,8 m²",
    price: "12 000 Kč / měs.",
    status: "Pro studenty",
    description: `Unikátní koncept více-ložnicového bytového prostoru navržený speciálně pro stabilní studijní společenství a spolubydlení. Byt se nachází přímo v historickém jádru Plzně v těsné blízkosti Velké synagogy a fakult ZČU.

Každá ze 4 ložnic je plně neprůchozí a vybavená studijními stoly a úložnými prostory. Prostor je v katalogu určen až pro osm studentů.`,
    params: [
      {
        label: "Podlaží",
        value: "2. NP",
      },
      {
        label: "Stav",
        value: "Kompletně zařízeno",
      },
      {
        label: "Energetická třída",
        value: "C - Úsporná",
      },
      {
        label: "Orientace",
        value: "Východ / Západ",
      },
      {
        label: "Kapacita",
        value: "Až 8 studentů",
      },
      {
        label: "Internet",
        value: "Optické připojení 1 Gbps",
      },
    ],
    images: [
      "/rental/synagoga-pokoj.webp",
      "/rental/synagoga-kuchynobyvak.webp",
      "/rental/synagoga-planek.webp",
    ],
    tags: ["Studentský byt", "Pro 8 nájemníků", "Nízké nájemné"],
  },
  {
    id: "p3",
    title: "Residence Špilberk",
    location: "Brno - střed",
    type: "2+1",
    area: "76,1 m²",
    price: "18 500 Kč / měs.",
    status: "Pro studenty",
    description: `Prémiový byt v historické cihlové zástavbě pod hradem Špilberk v Brně. Nemovitost kombinuje původní prky jako vysoké stropy a repasované parkety s nejmodernějšími technologiemi a designovým nábytkem na míru.

Lokalita zaručuje pětiminutovou pěší dostupnost na Hlavní nádraží i náměstí Svobody. `,
    params: [
      {
        label: "Podlaží",
        value: "3. NP s výtahem",
      },
      {
        label: "Stav",
        value: "Luxusní renovace",
      },
      {
        label: "Energetická třída",
        value: "B",
      },
      {
        label: "Výška stropů",
        value: "3,2 m",
      },
      {
        label: "Vytápění",
        value: "Vlastní plynový kotel",
      },
      {
        label: "Sklep",
        value: "Ano (6 m²)",
      },
    ],
    images: [
      "/rental/spilberk-pokoj.webp",
      "/rental/spilberk-kuchynobyvak.webp",
      "/rental/spilberk-planek.webp",
    ],
    tags: ["Balkon", "Plně vybaveno", "Poblíž nádraží"],
  },
  {
    id: "p4",
    title: "Residence Vinohrady",
    location: "Praha 2 - Královské Vinohrady",
    type: "4+kk",
    area: "113,8 m²",
    price: "34 000 Kč / měs.",
    status: "Pro studenty",
    description: `Prostorný byt ke studentskému spolubydlení na Královských Vinohradech jen pár kroků od Riegrových sadů. Zrekonstruovaný secesní dům s elegantním výtahem a vysokou mírou soukromí.

Dispozice nabízí obrovský obývací pokoj s kuchyňským ostrůvkem, 3 samostatné ložnice, 2 koupelny a balkón směřující do klidného vnitrobloku se vzrostlou zelení. `,
    params: [
      {
        label: "Podlaží",
        value: "5. NP",
      },
      {
        label: "Stav",
        value: "Špičkový standard",
      },
      {
        label: "Energetická třída",
        value: "C",
      },
      {
        label: "Orientace",
        value: "Sever / Jih",
      },
      {
        label: "Balkon",
        value: "Ano (4.2 m²)",
      },
      {
        label: "Klimatizace",
        value: "Ano (všechny pokoje)",
      },
    ],
    images: [
      "/rental/vinohrady-pokoj.webp",
      "/rental/vinohrady-kuchynobyvak.webp",
      "/rental/vinohrady-planek.webp",
    ],
    tags: ["Prestižní lokalita", "3 ložnice", "Prostorný"],
  },
  {
    id: "p5",
    title: "Residence u Nemocnice",
    location: "Pardubice",
    type: "2+kk",
    area: "77,2 m²",
    price: "16 000 Kč / měs.",
    status: "Pro studenty",
    description: `Stylový byt v industriálně laděném projektu s charakteristickými velkoformátovými okny a dřevěnými parketami. Výborné uspořádání prostoru pro jednoho nebo dva studenty.

Sklopné zakázkové řešení úložných prostor a otevřený koncept kuchyně propojené s obývacím pokojem. V blízkosti krajské nemocnice.`,
    params: [
      {
        label: "Podlaží",
        value: "2. NP",
      },
      {
        label: "Stav",
        value: "Výborný stav",
      },
      {
        label: "Energetická třída",
        value: "B",
      },
      {
        label: "Orientace",
        value: "Jiho východ",
      },
      {
        label: "Okna",
        value: "Hliníková trojskla",
      },
      {
        label: "Plocha sklepa",
        value: "3,5 m²",
      },
    ],
    images: [
      "/rental/nemocnice-pokoj.webp",
      "/rental/nemocnice-kuchynobyvak.webp",
      "/rental/nemocnice-planek.webp",
    ],
    tags: ["Industriální okno", "Parkety", "Stylový interiér"],
  },
];
const PropertyCard = ({
  prop: property,
  theme: theme,
  darkMode: darkMode,
  onOpenDetail: onOpenDetail,
  featured = !1,
}) => {
  let [imageIndex, setImageIndex] = useState(0);
  return (
    <article
      className={`group relative overflow-hidden rounded-[2rem] border transition-all duration-500 ${theme.card} ${featured ? "lg:col-span-2 lg:grid lg:grid-cols-[1.22fr_0.78fr]" : "flex flex-col"}`}
    >
      <div
        className={`relative overflow-hidden cursor-pointer ${featured ? "h-[360px] sm:h-[460px] lg:h-full lg:min-h-[570px]" : "h-[300px]"}`}
        onClick={() => onOpenDetail(property)}
      >
        <img
          src={property.images[imageIndex]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.035]"
        />
        <div
          className={`absolute inset-0 ${darkMode ? "bg-gradient-to-t from-black/55 via-black/5 to-black/15" : "bg-gradient-to-t from-[#231c12]/48 via-transparent to-[#231c12]/10"}`}
        />
        <div className="absolute top-5 left-5 right-5 flex items-start justify-between gap-3">
          <span className="bg-black/45 backdrop-blur-xl px-3.5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em] text-white border border-white/15">
            {property.status}
          </span>
          <button
            onClick={(t) => {
              t.stopPropagation();
              onOpenDetail(property);
            }}
            className="w-10 h-10 rounded-full bg-black/35 hover:bg-black/65 backdrop-blur-xl text-white border border-white/15 flex items-center justify-center transition-all"
            aria-label={`Otevřít detail ${property.title}`}
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
        {featured && (
          <div className="absolute left-6 right-6 bottom-6 sm:left-8 sm:right-8 sm:bottom-8">
            <div className="flex items-end justify-between gap-6">
              <div className="text-white">
                <div className="flex items-center gap-1.5 text-xs text-white/70 mb-2">
                  <MapPin className="w-3.5 h-3.5" /> {property.location}
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl tracking-[-0.04em]">
                  {property.title}
                </h3>
              </div>
              <div className="hidden sm:block text-right text-white">
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                  {"Plocha"}
                </div>
                <div className="text-2xl font-medium mt-1">{property.area}</div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div
        className={`flex flex-col ${featured ? "p-6 sm:p-8 lg:p-9" : "p-6 sm:p-7 flex-1"}`}
      >
        {!featured && (
          <div className="mb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div
                  className={`flex items-center gap-1.5 text-xs mb-2 ${theme.subtle}`}
                >
                  <MapPin className="w-3.5 h-3.5" /> {property.location}
                </div>
                <h3
                  onClick={() => onOpenDetail(property)}
                  className={`text-[1.65rem] font-serif font-medium tracking-[-0.035em] cursor-pointer hover:opacity-75 transition-opacity ${theme.heading}`}
                >
                  {property.title}
                </h3>
              </div>
              <ArrowRight
                className={`w-5 h-5 mt-1 transition-transform duration-300 group-hover:translate-x-1 ${theme.subtle}`}
              />
            </div>
          </div>
        )}
        {featured && (
          <div className="mb-7">
            <span
              className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${theme.subtle}`}
            >
              {"Z katalogu"}
            </span>
            <h3
              className={`font-serif text-2xl sm:text-3xl tracking-[-0.03em] mt-2 ${theme.heading}`}
            >
              {"Studentský pronájem"}
            </h3>
            <p className={`text-sm leading-[1.8] mt-3 ${theme.muted}`}>
              {"Dispozice, vybavení a modelové nájemné."}
            </p>
          </div>
        )}
        <div
          className={`grid ${featured ? "grid-cols-2 gap-x-6 gap-y-5" : "grid-cols-2 gap-4"} mb-6`}
        >
          <div
            className={`border-t pt-4 ${darkMode ? "border-[#d7bd88]/12" : "border-[#8d7144]/12"}`}
          >
            <div
              className={`text-[10px] uppercase tracking-[0.16em] ${theme.subtle}`}
            >
              {"Nájemné"}
            </div>
            <div
              className={`text-base sm:text-lg font-medium mt-1 ${theme.heading}`}
            >
              {property.price}
            </div>
          </div>
          <div
            className={`border-t pt-4 ${darkMode ? "border-[#d7bd88]/12" : "border-[#8d7144]/12"}`}
          >
            <div
              className={`text-[10px] uppercase tracking-[0.16em] ${theme.subtle}`}
            >
              {"Dispozice"}
            </div>
            <div
              className={`text-base sm:text-lg font-medium mt-1 ${theme.heading}`}
            >
              {property.type}{" "}
              <span className={`text-sm font-normal ${theme.subtle}`}>
                {"/ "}
                {property.area}
              </span>
            </div>
          </div>
          <div
            className={`border-t pt-4 ${darkMode ? "border-[#d7bd88]/12" : "border-[#8d7144]/12"}`}
          >
            <div
              className={`text-[10px] uppercase tracking-[0.16em] ${theme.subtle}`}
            >
              {"Určeno pro"}
            </div>
            <div className="text-base sm:text-lg font-medium mt-1 text-[#c5a15f] flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> {"Studenty"}
            </div>
          </div>
          <div
            className={`border-t pt-4 ${darkMode ? "border-[#d7bd88]/12" : "border-[#8d7144]/12"}`}
          >
            <div
              className={`text-[10px] uppercase tracking-[0.16em] ${theme.subtle}`}
            >
              {"Podlaží"}
            </div>
            <div
              className={`text-base sm:text-lg font-medium mt-1 ${theme.heading}`}
            >
              {property.params[0].value}
            </div>
          </div>
        </div>
        <div
          className={`grid grid-cols-3 gap-2 mb-6 ${featured ? "mt-auto" : ""}`}
        >
          {property.images.map((t, i) => (
            <button
              onClick={() => setImageIndex(i)}
              className={`relative h-16 rounded-xl overflow-hidden border transition-all duration-300 ${imageIndex === i ? (darkMode ? "border-[#d7bd88]/75 opacity-100" : "border-[#9b7b43]/75 opacity-100") : "border-transparent opacity-45 hover:opacity-85"}`}
              key={i}
            >
              <img
                src={t}
                alt={`${property.title} náhled ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {property.tags.map((e) => (
            <span
              className={`px-3 py-1.5 rounded-full text-[10px] tracking-[0.08em] ${darkMode ? "bg-[#d7bd88]/7 text-[#a9a093] border border-[#d7bd88]/8" : "bg-[#e9e0d0] text-[#6f6557] border border-[#8d7144]/8"}`}
              key={e}
            >
              {e}
            </span>
          ))}
        </div>
        <button
          onClick={() => onOpenDetail(property)}
          className={`w-full py-3.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${featured ? theme.btnPrimary : theme.btnSecondary}`}
        >
          {"Detail nemovitosti "}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
const PropertyDetail = ({
  property: property,
  onClose: onClose,
  darkMode: darkMode,
  theme: theme,
  onSelectImage: onSelectImage,
  onContactInterest: onContactInterest,
}) => {
  const [imageIndex, setImageIndex] = useState(0);
  if (!property) return null;
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 md:p-10">
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-lg"
        />
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            y: 20,
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-title"
          className={`relative w-full max-w-5xl rounded-[2rem] sm:rounded-[2.5rem] border overflow-hidden z-10 flex flex-col max-h-[min(90dvh,calc(100dvh-2rem))] sm:max-h-[min(90dvh,calc(100dvh-3rem))] md:max-h-[min(90dvh,calc(100dvh-5rem))] ${darkMode ? "bg-[#0c0c0b]/95 border-[#d7bd88]/15 text-white shadow-[0_35px_100px_rgba(0,0,0,0.65)]" : "bg-[#fbf8f1]/95 border-[#9b7b43]/15 text-zinc-900 shadow-[0_35px_100px_rgba(58,45,20,0.18)]"}`}
        >
          <button
            onClick={onClose}
            aria-label="Zavřít detail bytu"
            className={`absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-3 rounded-full backdrop-blur-md border transition-all ${darkMode ? "bg-black/45 border-[#d7bd88]/15 text-white hover:bg-black/70" : "bg-[#fffaf2]/85 border-[#8d7144]/14 text-[#292219] hover:bg-white"}`}
          >
            <X className="w-5 h-5" />
          </button>
          <div className="min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-10 space-y-8">
            <div className="pr-10 sm:pr-12">
              <span
                className={`inline-flex text-[10px] uppercase tracking-[0.2em] font-semibold px-3.5 py-2 rounded-full bg-[#c5a15f]/10 border border-[#d7bd88]/25 ${darkMode ? "text-[#d7bd88]" : "text-[#805c27]"}`}
              >
                {property.status}
              </span>
              <h2
                id="property-title"
                className={`text-3xl sm:text-5xl font-serif font-medium tracking-[-0.035em] mt-4 wrap-break-word ${theme.heading}`}
              >
                {property.title}
              </h2>
              <div
                className={`flex items-center gap-2 text-base mt-2 ${theme.muted}`}
              >
                <MapPin className="w-4 h-4 text-[#c5a15f]" />{" "}
                {property.location}
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative h-72 sm:h-[440px] rounded-2xl overflow-hidden group bg-black/40 border border-white/5">
                <img
                  src={property.images[imageIndex]}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
                <button
                  onClick={() => onSelectImage(property.images[imageIndex])}
                  className="absolute bottom-4 right-4 bg-black/55 hover:bg-black/75 backdrop-blur-xl text-white text-xs font-medium px-4 py-2.5 rounded-xl flex items-center gap-2 border border-white/10 transition-all"
                >
                  <Maximize2 className="w-4 h-4" />
                  {" Zvětšit foto na celou obrazovku"}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {property.images.map((e, t) => (
                  <button
                    onClick={() => setImageIndex(t)}
                    className={`relative h-20 sm:h-24 rounded-xl overflow-hidden border transition-all duration-300 ${imageIndex === t ? (darkMode ? "border-[#d7bd88]/70 ring-2 ring-[#d7bd88]/10" : "border-[#9b7b43]/70 ring-2 ring-[#9b7b43]/10") : "border-transparent opacity-60 hover:opacity-100"}`}
                    key={t}
                  >
                    <img
                      src={e}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
            <div
              className={`grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl border ${theme.innerCard}`}
            >
              <div>
                <div
                  className={`text-xs uppercase tracking-wider ${theme.subtle}`}
                >
                  {"Nájemné"}
                </div>
                <div
                  className={`text-xl sm:text-2xl font-semibold mt-1 ${theme.heading}`}
                >
                  {property.price}
                </div>
              </div>
              <div>
                <div
                  className={`text-xs uppercase tracking-wider ${theme.subtle}`}
                >
                  {"Dispozice"}
                </div>
                <div
                  className={`text-xl sm:text-2xl font-semibold mt-1 ${theme.heading}`}
                >
                  {property.type}
                  {" ("}
                  {property.area}
                  {")"}
                </div>
              </div>
              <div>
                <div
                  className={`text-xs uppercase tracking-wider ${theme.subtle}`}
                >
                  {"Určeno pro"}
                </div>
                <div
                  className={`text-xl sm:text-2xl font-semibold mt-1 flex flex-wrap items-center gap-1 ${darkMode ? "text-[#d7bd88]" : "text-[#805c27]"}`}
                >
                  <GraduationCap className="w-5 h-5 shrink-0" /> {"Studenty"}
                </div>
              </div>
              <div>
                <div
                  className={`text-xs uppercase tracking-wider ${theme.subtle}`}
                >
                  {"Podlaží"}
                </div>
                <div
                  className={`text-xl sm:text-2xl font-semibold mt-1 ${theme.heading}`}
                >
                  {property.params[0].value}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <h3 className={`text-xl font-medium ${theme.heading}`}>
                  {"O nemovitosti"}
                </h3>
                <div
                  className={`whitespace-pre-line leading-relaxed font-light text-base sm:text-lg ${theme.muted}`}
                >
                  {property.description}
                </div>
              </div>
              <div
                className={`p-6 rounded-2xl border space-y-4 ${theme.cardAlt}`}
              >
                <h3
                  className={`text-lg font-medium border-b pb-3 ${theme.heading} ${darkMode ? "border-[#d7bd88]/12" : "border-[#8d7144]/12"}`}
                >
                  {"Specifikace a parametry"}
                </h3>
                <div className="space-y-3">
                  {property.params.map((e, t) => (
                    <div
                      className="flex flex-wrap justify-between items-baseline gap-x-3 gap-y-1 text-sm"
                      key={t}
                    >
                      <span className={theme.subtle}>{e.label}</span>
                      <span className={`font-medium ${theme.heading}`}>
                        {e.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-center">
              <div className="flex flex-wrap gap-2">
                {property.tags.map((e) => (
                  <span
                    className={`px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wide ${darkMode ? "bg-[#d7bd88]/7 text-[#b9afa1] border border-[#d7bd88]/8" : "bg-[#e9e0d0] text-[#655b4e] border border-[#8d7144]/8"}`}
                    key={e}
                  >
                    {"#"}
                    {e}
                  </span>
                ))}
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={() => {
                    onClose();
                    onContactInterest();
                  }}
                  className={`flex-1 sm:flex-none px-8 py-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${theme.btnPrimary}`}
                >
                  {"Zeptat se na tento byt "}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
const ImageLightbox = ({ imgUrl: imageUrl, onClose: onClose }) =>
  imageUrl ? (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
        role="dialog"
        aria-modal="true"
        aria-label="Zvětšená fotografie"
      >
        <button
          onClick={onClose}
          aria-label="Zavřít zvětšenou fotografii"
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-10"
        >
          <X className="w-6 h-6" />
        </button>
        <motion.img
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 0.9,
          }}
          src={imageUrl}
          alt="Enlarged view"
          className="max-w-full max-h-[min(92dvh,calc(100dvh-2rem))] object-contain rounded-lg shadow-2xl"
        />
      </div>
    </AnimatePresence>
  ) : null;
export default function FireSite() {
  let [view, setView] = useState("home"),
    [contactTopic, setContactTopic] = useState(null),
    [darkMode, setDarkMode] = useState(!0),
    [menuOpen, setMenuOpen] = useState(!1),
    [selectedProperty, setSelectedProperty] = useState(null),
    [zoomImage, setZoomImage] = useState(null),
    [chatOpen, setChatOpen] = useState(!1),
    [draft, setDraft] = useState(""),
    [messages, setMessages] = useState([
      {
        id: "1",
        sender: "bot",
        text: "Dobrý den! Tady najdete stručné odpovědi k pronájmům a projektu FIRE.",
        time: "",
      },
    ]),
    chatEndRef = useRef(null),
    theme = {
      bg: darkMode
        ? "bg-[#090908] text-[#c8c1b5]"
        : "bg-[#f4f0e7] text-[#5d584f]",
      header: darkMode
        ? "bg-[#090908]/78 border-[#d7bd88]/15"
        : "bg-[#f8f4ec]/82 border-[#8d7144]/15",
      card: darkMode
        ? "bg-[#12110f]/72 border-[#d7bd88]/14 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.26)] hover:border-[#d7bd88]/28 hover:shadow-[0_30px_90px_rgba(0,0,0,0.42)]"
        : "bg-[#fffdf8]/82 border-[#8d7144]/14 backdrop-blur-xl shadow-[0_20px_60px_rgba(73,57,31,0.08)] hover:border-[#8d7144]/24 hover:shadow-[0_26px_75px_rgba(73,57,31,0.14)]",
      cardAlt: darkMode
        ? "bg-[#12110f]/58 border-[#d7bd88]/12 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
        : "bg-[#eee8dc]/72 border-[#8d7144]/12 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]",
      heading: darkMode ? "text-[#f5efe4]" : "text-[#201d18]",
      muted: darkMode ? "text-[#aaa194]" : "text-[#6e675d]",
      subtle: darkMode ? "text-[#a19586]" : "text-[#6b5d4d]",
      btnPrimary: darkMode
        ? "bg-[#d7bd88] text-[#17130d] hover:bg-[#ead8b0] shadow-[0_10px_35px_rgba(215,189,136,0.15)] hover:shadow-[0_14px_42px_rgba(215,189,136,0.24)]"
        : "bg-[#292219] text-[#fffaf0] hover:bg-[#17130f] shadow-[0_10px_30px_rgba(41,34,25,0.14)]",
      btnSecondary: darkMode
        ? "bg-[#171611]/78 text-[#eee6d8] border-[#d7bd88]/14 hover:bg-[#1d1a14] hover:border-[#d7bd88]/28"
        : "bg-[#fffaf1]/75 text-[#2a241c] border-[#8d7144]/16 hover:bg-white hover:border-[#8d7144]/28",
      btnNavActive: darkMode
        ? "bg-[#d7bd88] text-[#17130d] shadow-[0_6px_20px_rgba(215,189,136,0.14)]"
        : "bg-[#2a241c] text-[#fffaf1] shadow-[0_6px_20px_rgba(42,36,28,0.12)]",
      btnNavInactive: darkMode
        ? "text-[#a19586] hover:text-[#f4ecdf]"
        : "text-[#6b5d4d] hover:text-[#231f19]",
      innerCard: darkMode
        ? "bg-[#0d0d0b]/66 border-[#d7bd88]/10"
        : "bg-[#f8f3e9]/82 border-[#8d7144]/10",
      footer: darkMode
        ? "bg-[#0a0a09]/88 border-[#d7bd88]/12 backdrop-blur-xl"
        : "bg-[#eee8dd]/84 border-[#8d7144]/12 backdrop-blur-xl",
      chatBg: darkMode
        ? "bg-[#11100e] border-[#d7bd88]/16"
        : "bg-[#fffaf2] border-[#8d7144]/16 shadow-2xl",
    };
  useEffect(() => {
    const chatScrollArea = chatEndRef.current?.parentElement;
    if (chatScrollArea && messages.length > 1)
      chatScrollArea.scrollTop = chatScrollArea.scrollHeight;
  }, [messages, chatOpen]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);
  useEffect(() => {
    if (!selectedProperty && !zoomImage) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProperty, zoomImage]);
  useEffect(() => {
    const closeOverlay = (event) => {
      if (event.key !== "Escape") return;
      if (zoomImage) setZoomImage(null);
      else if (selectedProperty) setSelectedProperty(null);
      else if (menuOpen) setMenuOpen(false);
      else if (chatOpen) setChatOpen(false);
    };
    window.addEventListener("keydown", closeOverlay);
    return () => window.removeEventListener("keydown", closeOverlay);
  }, [chatOpen, menuOpen, selectedProperty, zoomImage]);
  let navigation = [
      {
        id: "home",
        label: "Přehled",
      },
      {
        id: "portfolio",
        label: "Pronájmy",
      },
      {
        id: "about",
        label: "Metodika & O nás",
      },
      {
        id: "team",
        label: "Náš tým",
      },
    ],
    sendMessage = (prompt) => {
      const question = (prompt || draft).trim();
      if (!question) return;
      const normalized = question
        .toLocaleLowerCase("cs")
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "");
      const answer = /kancelar|pracovni/.test(normalized)
        ? "V projektu nabízíme fiktivní pronájem kanceláří a pracovních prostor. Na podrobnosti se zeptejte týmu přes záložku Kontakt."
        : /byt|student|bydlen/.test(normalized)
          ? "Byty jsou v našem školním katalogu určené výhradně studentům. Nejde o skutečné inzeráty."
          : "FIRE je školní fiktivní firma. Máte-li otázku k projektu nebo katalogu, napište na fiktivnifirma@gcbrod.cz.";
      const time = new Intl.DateTimeFormat("cs", {
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
      const id = Date.now();
      setMessages((previous) => [
        ...previous,
        {
          id: `${id}-question`,
          sender: "user",
          text: question,
          time,
        },
        {
          id: `${id}-answer`,
          sender: "bot",
          text: answer,
          time,
        },
      ]);
      if (!prompt) setDraft("");
    };
  return (
    <div
      className={`min-h-screen font-sans selection:bg-[#d7bd88] selection:text-[#17130d] flex flex-col transition-colors duration-500 relative overflow-hidden ${theme.bg}`}
    >
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${darkMode ? "opacity-[0.24] saturate-[0.85]" : "opacity-[0.18] saturate-[0.75]"}`}
          style={{
            backgroundImage: "url('/rental/hero-bg.webp')",
          }}
        />
        <div
          className={`absolute inset-0 transition-colors duration-700 ${darkMode ? "bg-[linear-gradient(180deg,rgba(9,9,8,0.34)_0%,rgba(9,9,8,0.78)_72%,rgba(9,9,8,0.98)_100%)]" : "bg-[linear-gradient(180deg,rgba(244,240,231,0.18)_0%,rgba(244,240,231,0.72)_72%,rgba(244,240,231,0.96)_100%)]"}`}
        />
        <div
          className={`absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full blur-[140px] transition-all duration-500 ${darkMode ? "bg-[#b9975b]/10" : "bg-[#c7a86c]/18"}`}
        />
        <div
          className={`absolute top-[40%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[160px] transition-all duration-500 ${darkMode ? "bg-[#5f5340]/10" : "bg-[#d8c9ad]/26"}`}
        />
      </div>
      <header
        className={`fixed top-0 inset-x-0 z-40 border-b backdrop-blur-2xl transition-colors duration-500 ${theme.header}`}
      >
        <div className="max-w-[1500px] mx-auto px-4 sm:px-8 h-[84px] flex items-center justify-between gap-6">
          <button
            onClick={() => setView("home")}
            className="flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b7b43] shrink-0"
          >
            <Logo darkMode={darkMode} />
          </button>
          <nav
            className={`hidden lg:flex items-center gap-1 rounded-full border p-1 ${darkMode ? "bg-[#11100d]/58 border-[#d7bd88]/10" : "bg-[#eee7da]/72 border-[#8d7144]/12"}`}
          >
            {navigation.map((n) => (
              <button
                onClick={() => setView(n.id)}
                className={`px-5 xl:px-6 py-2.5 rounded-full text-[12px] font-medium tracking-[0.04em] transition-all duration-300 ${view === n.id ? theme.btnNavActive : theme.btnNavInactive}`}
                key={n.id}
              >
                {n.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${darkMode ? "bg-[#15140f]/80 border-[#d7bd88]/14 text-[#d7bd88] hover:border-[#d7bd88]/30" : "bg-[#fffaf2]/80 border-[#8d7144]/14 text-[#6d5634] hover:border-[#8d7144]/28"}`}
              aria-label="Přepnout vzhled"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => setView("contact")}
              className={`hidden sm:flex items-center gap-2 text-sm font-medium px-5 py-3 rounded-full transition-all duration-300 ${theme.btnPrimary}`}
            >
              {"Privátní konzultace "}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden w-10 h-10 rounded-full border flex items-center justify-center transition-all ${theme.btnSecondary}`}
              aria-label={menuOpen ? "Zavřít navigaci" : "Otevřít navigaci"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: -8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -8,
              }}
              className={`lg:hidden absolute top-[84px] left-4 right-4 max-h-[calc(100dvh-6.25rem)] overflow-y-auto overscroll-contain rounded-2xl border p-2 shadow-2xl ${darkMode ? "bg-[#0e0d0b]/96 border-[#d7bd88]/14" : "bg-[#fffaf2]/96 border-[#8d7144]/14"}`}
            >
              {navigation.map((n) => (
                <button
                  onClick={() => {
                    setView(n.id);
                    setMenuOpen(false);
                  }}
                  className={`w-full px-4 py-3.5 rounded-xl text-left text-sm transition-all ${view === n.id ? theme.btnNavActive : theme.btnNavInactive}`}
                  key={n.id}
                >
                  {n.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setView("contact");
                  setMenuOpen(false);
                }}
                className={`w-full mt-2 px-4 py-3.5 rounded-xl text-sm font-medium ${theme.btnPrimary}`}
              >
                {"Privátní konzultace"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <main className="flex-1 pt-28 sm:pt-32 pb-24 px-4 sm:px-8 max-w-[1500px] mx-auto w-full relative z-10">
        <AnimatePresence mode="wait">
          {"home" === view && (
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              className="space-y-20 sm:space-y-28"
              key={"home"}
            >
              <section className="min-h-[calc(100vh-9rem)] flex items-center py-6 sm:py-10">
                <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 xl:gap-20 items-center w-full">
                  <div className="max-w-2xl order-2 lg:order-1">
                    <div
                      className={`inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] font-semibold mb-7 ${theme.subtle}`}
                    >
                      <span className="w-8 h-px bg-[#c5a15f]" />
                      {" Školní fiktivní firma · Gymnázium Český Brod"}
                    </div>
                    <h1
                      className={`text-[3.15rem] sm:text-[4.5rem] xl:text-[6.25rem] font-serif font-medium tracking-[-0.065em] leading-[0.91] ${theme.heading}`}
                    >
                      {"Bydlení pro studenty."}
                      <br />
                      <span
                        className={
                          darkMode ? "text-[#a88d5b]" : "text-[#9b7b43]"
                        }
                      >
                        {"Prostor pro práci."}
                      </span>
                    </h1>
                    <p
                      className={`text-base sm:text-lg max-w-xl font-light leading-[1.8] mt-8 ${theme.muted}`}
                    >
                      {
                        "FIRE Real Estate je školní fiktivní firma. V našem katalogu najdete byty pro studenty a kanceláře."
                      }
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 mt-9">
                      <button
                        onClick={() => setView("portfolio")}
                        className={`px-7 py-4 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 ${theme.btnPrimary}`}
                      >
                        {"Prohlédnout pronájmy "}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setView("about")}
                        className={`px-7 py-4 rounded-full font-medium border transition-all duration-300 flex items-center justify-center gap-2 ${theme.btnSecondary}`}
                      >
                        {"Jak vybíráme nemovitosti"}
                      </button>
                    </div>
                    <div
                      className={`mt-10 pt-6 border-t flex flex-wrap gap-x-7 gap-y-3 text-xs ${darkMode ? "border-[#d7bd88]/12" : "border-[#8d7144]/12"} ${theme.subtle}`}
                    >
                      <span className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#c5a15f]" />
                        {" Studentské byty"}
                      </span>
                      <span className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#c5a15f]" />
                        {" Kanceláře"}
                      </span>
                      <span className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#c5a15f]" />
                        {" Školní projekt"}
                      </span>
                    </div>
                  </div>
                  <div className="order-1 lg:order-2 relative">
                    <div
                      className={`relative h-[470px] sm:h-[610px] xl:h-[700px] rounded-[2.2rem] overflow-hidden border ${darkMode ? "border-[#d7bd88]/14 shadow-[0_35px_110px_rgba(0,0,0,0.42)]" : "border-[#8d7144]/14 shadow-[0_35px_100px_rgba(67,49,24,0.16)]"}`}
                    >
                      <img
                        src={PROPERTIES[3].images[0]}
                        alt={PROPERTIES[3].title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />
                      <div className="absolute top-6 left-6 sm:top-8 sm:left-8">
                        <span className="inline-flex items-center gap-2 bg-black/32 backdrop-blur-xl border border-white/15 rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-white/90">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d7bd88]" />
                          {" Ukázka z katalogu"}
                        </span>
                      </div>
                      <div className="absolute left-6 right-6 bottom-6 sm:left-9 sm:right-9 sm:bottom-9 text-white">
                        <div className="flex items-end justify-between gap-6">
                          <div>
                            <div className="flex items-center gap-1.5 text-xs text-white/65 mb-2">
                              <MapPin className="w-3.5 h-3.5" />{" "}
                              {PROPERTIES[3].location}
                            </div>
                            <h2 className="text-3xl sm:text-4xl xl:text-5xl font-serif tracking-[-0.045em]">
                              {PROPERTIES[3].title}
                            </h2>
                          </div>
                          <button
                            onClick={() => setSelectedProperty(PROPERTIES[3])}
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/25 bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-xl flex items-center justify-center transition-all duration-300 shrink-0"
                          >
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div
                      className={`absolute -bottom-7 left-4 sm:left-auto sm:-left-8 xl:-left-12 w-[calc(100%-2rem)] sm:w-[280px] p-5 rounded-2xl border backdrop-blur-2xl ${darkMode ? "bg-[#0f0e0c]/88 border-[#d7bd88]/16 shadow-[0_20px_70px_rgba(0,0,0,0.35)]" : "bg-[#fffaf2]/92 border-[#8d7144]/16 shadow-[0_20px_60px_rgba(65,48,26,0.14)]"}`}
                    >
                      <div
                        className={`text-[10px] uppercase tracking-[0.18em] ${theme.subtle}`}
                      >
                        {"Přehled pronájmu"}
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                          <div
                            className={`text-2xl font-medium ${theme.heading}`}
                          >
                            {PROPERTIES[3].price}
                          </div>
                          <div className={`text-[11px] mt-1 ${theme.subtle}`}>
                            {"nájemné"}
                          </div>
                        </div>
                        <div>
                          <div
                            className={`text-2xl font-medium ${theme.heading}`}
                          >
                            {PROPERTIES[3].area}
                          </div>
                          <div className={`text-[11px] mt-1 ${theme.subtle}`}>
                            {"plocha"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section
                className={`rounded-[2rem] border overflow-hidden ${theme.cardAlt}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3">
                  {[
                    [
                      "5",
                      "ukázkových bytů",
                      "Byty v katalogu jsou určené výhradně studentům.",
                    ],
                    [
                      "Bydlení",
                      "pro studenty",
                      "U bytů uvádíme modelové nájemné a dispozici.",
                    ],
                    [
                      "Kanceláře",
                      "a pracovní prostory",
                      "Druhá část naší nabídky fiktivních pronájmů.",
                    ],
                  ].map((e, t) => (
                    <div
                      className={`p-7 sm:p-9 ${t < 2 ? (darkMode ? "md:border-r border-[#d7bd88]/10" : "md:border-r border-[#8d7144]/10") : ""}`}
                      key={t}
                    >
                      <div
                        className={`text-3xl sm:text-4xl font-serif tracking-[-0.04em] ${theme.heading}`}
                      >
                        {e[0]}
                      </div>
                      <div
                        className={`text-xs uppercase tracking-[0.16em] mt-2 ${theme.subtle}`}
                      >
                        {e[1]}
                      </div>
                      <p
                        className={`text-sm leading-[1.7] mt-4 ${theme.muted}`}
                      >
                        {e[2]}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
              <section>
                <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-10 lg:gap-16 items-start">
                  <div className="lg:sticky lg:top-32">
                    <span
                      className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${theme.subtle}`}
                    >
                      {"FIRE standard"}
                    </span>
                    <h2
                      className={`text-3xl sm:text-5xl font-serif tracking-[-0.045em] leading-[1.02] mt-4 ${theme.heading}`}
                    >
                      {"Méně nabídek."}
                      <br />
                      {"Více jistoty v datech."}
                    </h2>
                    <p
                      className={`text-base leading-[1.8] mt-5 max-w-md ${theme.muted}`}
                    >
                      {
                        "U každého ukázkového bytu popisujeme nájemné, dispozici a vybavení. Katalog neslouží k rezervaci skutečných bytů."
                      }
                    </p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {[
                      {
                        icon: Ruler,
                        no: "01",
                        t: "Ekonomika",
                        d: "Modelové měsíční nájemné a základní údaje pro porovnání bytů.",
                      },
                      {
                        icon: Compass,
                        no: "02",
                        t: "Lokalita",
                        d: "Dostupnost školy, dopravy a služeb.",
                      },
                      {
                        icon: Layers,
                        no: "03",
                        t: "Technický stav",
                        d: "Dispozice, stav a vybavení.",
                      },
                      {
                        icon: Shield,
                        no: "04",
                        t: "Využití",
                        d: "Byty pro studenty a kanceláře pro práci.",
                      },
                    ].map((e, t) => (
                      <div
                        className={`p-7 sm:p-8 rounded-[1.75rem] border min-h-[250px] flex flex-col transition-all duration-500 hover:-translate-y-1 ${0 === t ? (darkMode ? "bg-[#d7bd88] text-[#17130d] border-transparent" : "bg-[#2a241c] text-[#fffaf1] border-transparent") : theme.cardAlt}`}
                        key={e.no}
                      >
                        <div className="flex items-center justify-between">
                          <e.icon className="w-5 h-5" />
                          <span
                            className={`text-[10px] tracking-[0.18em] ${0 === t ? "opacity-55" : theme.subtle}`}
                          >
                            {e.no}
                          </span>
                        </div>
                        <div className="mt-auto pt-12">
                          <h3
                            className={`text-xl font-serif tracking-[-0.02em] ${0 === t ? "" : theme.heading}`}
                          >
                            {e.t}
                          </h3>
                          <p
                            className={`text-sm leading-[1.75] mt-3 ${0 === t ? "opacity-65" : theme.muted}`}
                          >
                            {e.d}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}
          {"portfolio" === view && (
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              className="space-y-12 sm:space-y-16"
              key={"portfolio"}
            >
              <div className="grid lg:grid-cols-[1fr_auto] gap-6 items-end">
                <div>
                  <div
                    className={`text-[10px] uppercase tracking-[0.22em] font-semibold mb-4 ${theme.subtle}`}
                  >
                    {"Ukázkový katalog · "}
                    {PROPERTIES.length}
                    {" bytů"}
                  </div>
                  <h2
                    className={`text-4xl sm:text-6xl font-serif font-medium tracking-[-0.05em] leading-[0.98] ${theme.heading}`}
                  >
                    {"Byty pro studenty"}
                    <br />
                    {"a kanceláře."}
                  </h2>
                </div>
                <p
                  className={`max-w-sm text-sm leading-[1.8] lg:text-right ${theme.muted}`}
                >
                  {
                    "Ukázky ze školního katalogu, ne skutečné inzeráty. U bytů najdete dispozici, vybavení a modelové měsíční nájemné."
                  }
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                {PROPERTIES.map((e, t) => (
                  <PropertyCard
                    prop={e}
                    theme={theme}
                    darkMode={darkMode}
                    featured={0 === t}
                    onOpenDetail={(e) => setSelectedProperty(e)}
                    key={e.id}
                  />
                ))}
                <article
                  className={`flex flex-col overflow-hidden rounded-[2rem] border ${theme.card}`}
                >
                  <div
                    className={`grid h-[300px] place-items-center border-b ${theme.innerCard}`}
                  >
                    <Building
                      aria-hidden="true"
                      className="h-14 w-14 text-[#c5a15f]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3
                      className={`font-serif text-[1.65rem] font-medium tracking-[-0.035em] ${theme.heading}`}
                    >
                      Kanceláře a pracovní prostory
                    </h3>
                    <p
                      className={`mb-6 mt-3 text-sm leading-[1.8] ${theme.muted}`}
                    >
                      Kanceláře jsou součástí našeho fiktivního projektu.
                      Aktuální informace vám dá tým FIRE.
                    </p>
                    <button
                      className={`mt-auto rounded-2xl px-5 py-3 font-medium ${theme.btnPrimary}`}
                      onClick={() => {
                        setContactTopic("Zajímá mě kancelář");
                        setView("contact");
                      }}
                    >
                      Zeptat se na kanceláře
                    </button>
                  </div>
                </article>
              </div>
            </motion.div>
          )}
          {"about" === view && (
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              className="space-y-20 sm:space-y-28"
              key={"about"}
            >
              <section className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-20 items-start">
                <div>
                  <span
                    className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${theme.subtle}`}
                  >
                    {"Metodika FIRE"}
                  </span>
                  <h2
                    className={`text-4xl sm:text-6xl xl:text-7xl font-serif font-medium tracking-[-0.055em] leading-[0.95] mt-5 ${theme.heading}`}
                  >
                    {"Nemovitost není"}
                    <br />
                    {"jen hezký interiér."}
                  </h2>
                  <p
                    className={`text-lg sm:text-xl font-light leading-[1.85] mt-8 max-w-xl ${theme.muted}`}
                  >
                    {
                      "Ve školní fiktivní firmě se věnujeme pronájmu bytů pro studenty a kanceláří."
                    }
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    ["01", "Předvýběr", "Lokalita, dispozice a stav prostoru."],
                    [
                      "02",
                      "Nájemné",
                      "Porovnání modelového měsíčního nájemného a vybavení.",
                    ],
                    [
                      "03",
                      "Příprava katalogu",
                      "Přehled nabídky a základních parametrů.",
                    ],
                  ].map((e) => (
                    <div
                      className={`grid grid-cols-[54px_1fr] gap-4 sm:gap-6 p-5 sm:p-6 rounded-2xl border ${theme.cardAlt}`}
                      key={e[0]}
                    >
                      <div className={`text-xs pt-1 ${theme.subtle}`}>
                        {e[0]}
                      </div>
                      <div>
                        <h3 className={`text-xl font-serif ${theme.heading}`}>
                          {e[1]}
                        </h3>
                        <p
                          className={`text-sm leading-[1.75] mt-2 ${theme.muted}`}
                        >
                          {e[2]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              <section className="grid lg:grid-cols-2 gap-5 sm:gap-6">
                <div
                  className={`p-8 sm:p-10 rounded-[2rem] border min-h-[360px] flex flex-col ${darkMode ? "bg-[#d7bd88] text-[#17130d] border-transparent" : "bg-[#2a241c] text-[#fffaf1] border-transparent"}`}
                >
                  <div className="flex items-center justify-between">
                    <GraduationCap className="w-6 h-6" />
                    <span className="text-[10px] uppercase tracking-[0.2em] opacity-55">
                      {"Student"}
                    </span>
                  </div>
                  <div className="mt-auto pt-16">
                    <h3 className="text-3xl sm:text-4xl font-serif tracking-[-0.035em]">
                      {"Bydlení pro studenty."}
                    </h3>
                    <p className="mt-4 text-sm leading-[1.8] opacity-65 max-w-md">
                      {"Studentské byty najdete v našem ukázkovém katalogu."}
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-3 mt-7 text-sm font-medium">
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        {" Dispozice a vybavení"}
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        {" Měsíční nájemné"}
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className={`p-8 sm:p-10 rounded-[2rem] border min-h-[360px] flex flex-col ${theme.card}`}
                >
                  <div className="flex items-center justify-between">
                    <Building className={`w-6 h-6 ${theme.heading}`} />
                    <span
                      className={`text-[10px] uppercase tracking-[0.2em] ${theme.subtle}`}
                    >
                      {"Práce"}
                    </span>
                  </div>
                  <div className="mt-auto pt-16">
                    <h3
                      className={`text-3xl sm:text-4xl font-serif tracking-[-0.035em] ${theme.heading}`}
                    >
                      {"Kanceláře a pracovní prostory."}
                    </h3>
                    <p
                      className={`mt-4 text-sm leading-[1.8] max-w-md ${theme.muted}`}
                    >
                      {
                        "Kromě studentských bytů se v projektu věnujeme také pronájmu pracovních prostor."
                      }
                    </p>
                    <ul
                      className={`grid sm:grid-cols-2 gap-3 mt-7 text-sm font-medium ${theme.muted}`}
                    >
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#c5a15f]" />
                        {" Kanceláře"}
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#c5a15f]" />
                        {" Pracovní prostory"}
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
          {"team" === view && (
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              className="space-y-12 sm:space-y-16"
              key={"team"}
            >
              <div className="max-w-3xl">
                <span
                  className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${theme.subtle}`}
                >
                  {"Lidé za FIRE"}
                </span>
                <h2
                  className={`text-4xl sm:text-6xl font-serif font-medium tracking-[-0.05em] leading-[0.98] mt-4 ${theme.heading}`}
                >
                  {"Osobní odpovědnost."}
                  <br />
                  {"Jasné role."}
                </h2>
                <p
                  className={`text-base leading-[1.8] mt-5 max-w-xl ${theme.muted}`}
                >
                  {
                    "Vedení společnosti, které zodpovídá za strategii, kvalitu portfolia, každodenní provoz i komunikaci."
                  }
                </p>
              </div>
              <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
                <article
                  className={`lg:col-span-7 rounded-[2rem] border overflow-hidden ${theme.card}`}
                >
                  <div className="grid md:grid-cols-[1.05fr_0.95fr] min-h-[560px]">
                    <div className="relative min-h-[400px] md:min-h-full overflow-hidden bg-[#0d0d0b]">
                      <img
                        src="/team/director.webp"
                        alt="Filip Doucha - Ředitel"
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1200ms] hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
                      <span className="absolute top-6 left-6 bg-black/40 backdrop-blur-xl border border-white/15 text-white text-[10px] uppercase tracking-[0.18em] px-4 py-2 rounded-full">
                        {"Ředitel"}
                      </span>
                    </div>
                    <div className="p-7 sm:p-9 flex flex-col">
                      <div
                        className={`text-[10px] uppercase tracking-[0.2em] ${theme.subtle}`}
                      >
                        {"Strategie a vedení"}
                      </div>
                      <div className="mt-auto pt-16">
                        <h3
                          className={`text-3xl sm:text-4xl font-serif tracking-[-0.04em] ${theme.heading}`}
                        >
                          {"Filip Doucha"}
                        </h3>
                        <p
                          className={`text-sm leading-[1.85] mt-5 ${theme.muted}`}
                        >
                          {
                            "Ředitel společnosti FIRE Real Estate. Zodpovídá za celkovou strategii, akvizice nových projektů a přípravu katalogu pronájmů."
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article
                  className={`lg:col-span-5 rounded-[2rem] border overflow-hidden flex flex-col ${theme.card}`}
                >
                  <div className="relative h-[340px] overflow-hidden bg-[#0d0d0b]">
                    <img
                      src="/team/operations.webp"
                      alt="Jaroslav Záboj a Michal Jelínek"
                      className="w-full h-full object-cover object-top transition-transform duration-[1200ms] hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
                    <span className="absolute top-6 left-6 bg-black/40 backdrop-blur-xl border border-white/15 text-white text-[10px] uppercase tracking-[0.18em] px-4 py-2 rounded-full">
                      {"Vedení & komunikace"}
                    </span>
                  </div>
                  <div className="p-7 sm:p-8 flex-1 flex flex-col">
                    <div
                      className={`grid grid-cols-2 gap-5 pb-6 border-b ${darkMode ? "border-[#d7bd88]/10" : "border-[#8d7144]/10"}`}
                    >
                      <div>
                        <span
                          className={`text-[9px] uppercase tracking-[0.15em] ${theme.subtle}`}
                        >
                          {"Zástupce ředitele"}
                        </span>
                        <h4
                          className={`text-lg font-serif mt-2 ${theme.heading}`}
                        >
                          {"Jaroslav Záboj"}
                        </h4>
                      </div>
                      <div>
                        <span
                          className={`text-[9px] uppercase tracking-[0.15em] ${theme.subtle}`}
                        >
                          {"Hl. tiskový mluvčí"}
                        </span>
                        <h4
                          className={`text-lg font-serif mt-2 ${theme.heading}`}
                        >
                          {"Michal Jelínek"}
                        </h4>
                      </div>
                    </div>
                    <p className={`text-sm leading-[1.85] mt-6 ${theme.muted}`}>
                      {
                        "Řízení denního chodu, operativy a klientského servisu společně s kompletní externí komunikací a prezentací společnosti vůči veřejnosti a médiím."
                      }
                    </p>
                  </div>
                </article>
              </div>
            </motion.div>
          )}
          {"contact" === view && (
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="min-h-[calc(100vh-12rem)] flex items-center"
              key={"contact"}
            >
              <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-16 items-center w-full max-w-6xl mx-auto">
                <div className="max-w-lg">
                  <span
                    className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${theme.subtle}`}
                  >
                    {"Privátní konzultace"}
                  </span>
                  <h2
                    className={`text-4xl sm:text-6xl font-serif tracking-[-0.05em] leading-[0.98] mt-5 ${theme.heading}`}
                  >
                    {"Začněme vaším cílem."}
                  </h2>
                  <p className={`text-base leading-[1.85] mt-6 ${theme.muted}`}>
                    {"Vyberte téma a napište týmu FIRE."}
                  </p>
                  <div
                    className={`mt-9 pt-7 border-t space-y-4 text-sm ${darkMode ? "border-[#d7bd88]/12" : "border-[#8d7144]/12"} ${theme.muted}`}
                  >
                    <div className="flex items-center gap-3">
                      <UserCheck className="w-4 h-4 text-[#c5a15f]" />
                      {" Individuální přístup"}
                    </div>
                    <div className="flex items-center gap-3">
                      <Ruler className="w-4 h-4 text-[#c5a15f]" />
                      {" Informace o projektu"}
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="w-4 h-4 text-[#c5a15f]" />
                      {" Bez závazku"}
                    </div>
                  </div>
                </div>
                <div
                  className={`p-6 sm:p-9 rounded-[2rem] border ${theme.card}`}
                >
                  {contactTopic === null ? (
                    <div className="space-y-7">
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <div
                            className={`text-[10px] uppercase tracking-[0.18em] ${theme.subtle}`}
                          >
                            {"Krok 1 / 2"}
                          </div>
                          <h3
                            className={`text-2xl sm:text-3xl font-serif tracking-[-0.03em] mt-2 ${theme.heading}`}
                          >
                            {"Jaký je váš záměr?"}
                          </h3>
                        </div>
                        <div
                          className={`w-12 h-12 rounded-full border flex items-center justify-center ${theme.innerCard}`}
                        >
                          <ArrowRight className={`w-4 h-4 ${theme.subtle}`} />
                        </div>
                      </div>
                      <div className="grid gap-3">
                        {[
                          "Mám dotaz k projektu",
                          "Zajímá mě studentský byt",
                          "Zajímá mě kancelář",
                        ].map((e, t) => (
                          <button
                            onClick={() => setContactTopic(e)}
                            className={`p-5 rounded-2xl border text-left flex justify-between items-center group transition-all duration-300 ${theme.btnSecondary}`}
                            key={e}
                          >
                            <div className="flex items-center gap-4">
                              <span className={`text-[10px] ${theme.subtle}`}>
                                {"0"}
                                {t + 1}
                              </span>
                              <span className="font-medium text-base">{e}</span>
                            </div>
                            <ChevronRight className="w-5 h-5 opacity-45 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 sm:py-12 space-y-7">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${darkMode ? "bg-[#d7bd88] text-[#17130d]" : "bg-[#2a241c] text-[#fff9ed]"}`}
                      >
                        <Check className="w-7 h-7" />
                      </div>
                      <div>
                        <div
                          className={`text-[10px] uppercase tracking-[0.18em] mb-3 ${theme.subtle}`}
                        >
                          {"Krok 2 / 2"}
                        </div>
                        <h3
                          className={`text-3xl font-serif tracking-[-0.03em] ${theme.heading}`}
                        >
                          {"Rozumíme vašemu záměru."}
                        </h3>
                        <p
                          className={`mt-3 max-w-sm mx-auto leading-[1.75] ${theme.muted}`}
                        >
                          {
                            "Otevře se rozepsaný e-mail. Z webu se nic neodesílá."
                          }
                        </p>
                      </div>
                      <a
                        href={`mailto:fiktivnifirma@gcbrod.cz?subject=${encodeURIComponent(`FIRE: ${contactTopic}`)}`}
                        className={`block w-full py-4 rounded-2xl font-medium transition-all duration-300 ${theme.btnPrimary}`}
                      >
                        Napsat e-mail
                      </a>
                      <button
                        onClick={() => setContactTopic(null)}
                        className={`text-sm ${theme.subtle} hover:underline`}
                      >
                        {"← Změnit výběr"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <footer
        className={`border-t px-4 sm:px-8 py-12 sm:py-14 mt-auto relative z-10 transition-colors duration-500 ${theme.footer}`}
      >
        <div className="max-w-[1500px] mx-auto">
          <div className="grid lg:grid-cols-[1.3fr_0.7fr_0.7fr] gap-10 lg:gap-16 pb-10">
            <div>
              <Logo darkMode={darkMode} />
              <p
                className={`text-sm leading-[1.8] max-w-md mt-5 ${theme.subtle}`}
              >
                {
                  "FIRE Real Estate je školní fiktivní firma zaměřená na pronájem studentských bytů a kanceláří."
                }
              </p>
            </div>
            <div>
              <div
                className={`text-[10px] uppercase tracking-[0.2em] mb-4 ${theme.subtle}`}
              >
                {"Navigace"}
              </div>
              <div className="space-y-3 text-sm">
                {navigation.map((e) => (
                  <button
                    onClick={() => setView(e.id)}
                    className={`block hover:opacity-70 transition-opacity ${theme.heading}`}
                    key={e.id}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div
                className={`text-[10px] uppercase tracking-[0.2em] mb-4 ${theme.subtle}`}
              >
                {"Kontakt"}
              </div>
              <ul className={`space-y-3 text-sm ${theme.muted}`}>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0 text-[#c5a15f]" />
                  <a
                    className="hover:underline"
                    href="mailto:fiktivnifirma@gcbrod.cz"
                  >
                    fiktivnifirma@gcbrod.cz
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Camera className="w-4 h-4 shrink-0 text-[#c5a15f]" />
                  <a
                    className="hover:underline"
                    href="https://www.instagram.com/fire.s.r.o/"
                  >
                    @fire.s.r.o
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div
            className={`pt-6 border-t flex flex-col sm:flex-row justify-between gap-3 text-[11px] ${darkMode ? "border-[#d7bd88]/10" : "border-[#8d7144]/10"} ${theme.subtle}`}
          >
            <span>{"© 2026 FIRE Real Estate"}</span>
            <span>{"Studentské byty · Kanceláře"}</span>
          </div>
        </div>
      </footer>
      <PropertyDetail
        key={selectedProperty?.id ?? "closed"}
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        darkMode={darkMode}
        theme={theme}
        onSelectImage={(e) => setZoomImage(e)}
        onContactInterest={() => {
          setView("contact");
          setContactTopic(null);
        }}
      />
      <ImageLightbox imgUrl={zoomImage} onClose={() => setZoomImage(null)} />
      <div className="fixed bottom-6 sm:bottom-8 right-6 sm:right-8 z-50 flex flex-col items-end">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              transition={{
                duration: 0.2,
                ease: "easeOut",
              }}
              className={`w-[calc(100vw-3rem)] sm:w-[420px] h-[600px] max-h-[min(80dvh,calc(100dvh-7.25rem))] sm:max-h-[min(80dvh,calc(100dvh-7.75rem))] rounded-[2rem] border backdrop-blur-2xl flex flex-col overflow-hidden mb-6 [@media(max-height:500px)]:mb-0 [@media(max-height:500px)]:max-h-[calc(100dvh-3rem)] sm:[@media(max-height:500px)]:max-h-[calc(100dvh-4rem)] shadow-2xl origin-bottom-right ${darkMode ? "bg-[#0d0d0b]/92 border-[#d7bd88]/16 shadow-[0_28px_90px_rgba(0,0,0,0.55)]" : "bg-[#fffaf2]/92 border-[#8d7144]/16 shadow-[0_28px_90px_rgba(73,57,31,0.16)]"}`}
            >
              <div
                className={`p-5 [@media(max-height:500px)]:px-4 [@media(max-height:500px)]:py-2 border-b flex items-center justify-between shrink-0 ${darkMode ? "border-[#d7bd88]/12 bg-[#0a0a09]/58" : "border-[#8d7144]/12 bg-[#fffaf2]/62"}`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2.5 rounded-2xl border ${darkMode ? "bg-[#17150f] border-[#d7bd88]/14 text-[#d7bd88] shadow-inner" : "bg-[#f2eadc] border-[#8d7144]/12 text-[#5f4b2f]"}`}
                  >
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h4
                      className={`font-semibold text-sm tracking-wide ${darkMode ? "text-[#f5efe4]" : "text-[#201d18]"}`}
                    >
                      {"FIRE Asistent"}
                    </h4>
                    <span
                      className={`text-[10px] tracking-wider uppercase font-semibold flex items-center gap-1.5 mt-1 ${darkMode ? "text-[#938a7d]" : "text-[#7c7266]"}`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 relative">
                        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                      </span>
                      {"Rychlá nápověda"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setChatOpen(false)}
                  aria-label="Minimalizovat nápovědu"
                  className={`p-2 rounded-full transition-colors ${darkMode ? "text-[#8d8477] hover:text-[#f5efe4] hover:bg-[#d7bd88]/8" : "text-[#7c7266] hover:text-[#201d18] hover:bg-[#8d7144]/6"}`}
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
              </div>
              <div className="min-h-0 flex-1 p-5 [@media(max-height:500px)]:px-4 [@media(max-height:500px)]:py-2 overflow-y-auto overscroll-contain space-y-6">
                {messages.map((e) => (
                  <div
                    className={`flex gap-3 ${"user" === e.sender ? "justify-end" : "justify-start"}`}
                    key={e.id}
                  >
                    {"bot" === e.sender && (
                      <div
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-1 ${darkMode ? "bg-[#17150f] border-[#d7bd88]/12 text-[#d7bd88]" : "bg-[#f0e8da] border-[#8d7144]/12 text-[#5f4b2f]"}`}
                      >
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`min-w-0 max-w-[85%] wrap-anywhere rounded-2xl px-5 py-4 text-sm leading-[1.8] shadow-sm ${"user" === e.sender ? (darkMode ? "bg-[#d7bd88] text-[#17130d] font-medium rounded-tr-sm" : "bg-[#2a241c] text-[#fffaf1] font-medium rounded-tr-sm") : darkMode ? "bg-[#17150f]/76 border border-[#d7bd88]/10 text-[#d2c9bb] rounded-tl-sm backdrop-blur-md" : "bg-[#fffdf8] border border-[#8d7144]/12 text-[#62594d] rounded-tl-sm"}`}
                    >
                      {"bot" === e.sender ? (
                        <div className="prose prose-sm max-w-none text-inherit [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:ml-4 [&_ol]:list-decimal [&_ol]:ml-4 [&_h3]:text-base [&_h3]:font-bold [&_h3]:mt-3 [&_h3]:mb-1 [&_p]:mb-2">
                          <ChatText>{e.text}</ChatText>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap">{e.text}</p>
                      )}
                      <span
                        className={`text-[10px] block mt-2 ${"user" === e.sender ? "text-right opacity-60" : "text-left opacity-40"}`}
                      >
                        {e.time}
                      </span>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} className="h-1" />
              </div>
              <div
                className={`px-5 py-3 [@media(max-height:500px)]:px-4 [@media(max-height:500px)]:py-1.5 border-t flex gap-2 overflow-x-auto no-scrollbar shrink-0 ${darkMode ? "border-[#d7bd88]/8 bg-[#0a0a09]/38" : "border-[#8d7144]/8 bg-[#f4eee4]/58"}`}
              >
                <button
                  onClick={() => sendMessage("Pro koho jsou studentské byty?")}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap ${darkMode ? "bg-[#17150f]/70 border-[#d7bd88]/10 text-[#b9afa1] hover:bg-[#211d15] hover:text-[#f4ecdf] hover:border-[#d7bd88]/20" : "bg-[#fffaf2] border-[#8d7144]/12 text-[#6b6155] hover:bg-white hover:text-[#261f18] hover:border-[#8d7144]/22"}`}
                >
                  {"Vysvětli mi správu bytů"}
                </button>
                <button
                  onClick={() => sendMessage("Nabízíte také kanceláře?")}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap ${darkMode ? "bg-[#17150f]/70 border-[#d7bd88]/10 text-[#b9afa1] hover:bg-[#211d15] hover:text-[#f4ecdf] hover:border-[#d7bd88]/20" : "bg-[#fffaf2] border-[#8d7144]/12 text-[#6b6155] hover:bg-white hover:text-[#261f18] hover:border-[#8d7144]/22"}`}
                >
                  {"Kanceláře"}
                </button>
              </div>
              <div
                className={`p-4 [@media(max-height:500px)]:p-2 border-t shrink-0 ${darkMode ? "border-[#d7bd88]/12 bg-[#0a0a09]/82" : "border-[#8d7144]/12 bg-[#fffaf2]/82"}`}
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage();
                  }}
                  className={`flex gap-2 p-1.5 rounded-2xl border transition-colors focus-within:ring-2 focus-within:ring-offset-0 ${darkMode ? "bg-[#15140f]/70 border-[#d7bd88]/12 focus-within:border-[#d7bd88]/28 focus-within:ring-[#d7bd88]/10" : "bg-[#f7f0e5] border-[#8d7144]/12 focus-within:border-[#8d7144]/28 focus-within:ring-[#8d7144]/8"}`}
                >
                  <input
                    type="text"
                    aria-label="Dotaz pro FIRE"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Zeptejte se na cokoliv..."
                    className={`min-w-0 flex-1 bg-transparent px-4 py-2 text-sm focus:outline-none ${darkMode ? "text-[#f2eadf] placeholder:text-[#a19586]" : "text-[#2a241c] placeholder:text-[#6b5d4d]"}`}
                  />
                  <button
                    type="submit"
                    aria-label="Odeslat dotaz"
                    disabled={!draft.trim()}
                    className={`shrink-0 p-3 rounded-xl flex items-center justify-center transition-all disabled:opacity-40 disabled:scale-100 active:scale-95 ${darkMode ? "bg-[#d7bd88] text-[#17130d] hover:bg-[#ead8b0]" : "bg-[#2a241c] text-[#fffaf1] hover:bg-[#17130f]"}`}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setChatOpen(!chatOpen)}
          aria-label={chatOpen ? "Zavřít nápovědu" : "Otevřít nápovědu"}
          aria-expanded={chatOpen}
          className={`p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 relative ${chatOpen ? "[@media(max-height:500px)]:hidden" : ""} ${chatOpen ? (darkMode ? "bg-[#17150f] text-[#f2eadf] border border-[#d7bd88]/14 hover:bg-[#211d15]" : "bg-[#fffaf2] text-[#2a241c] border border-[#8d7144]/14 hover:bg-white") : darkMode ? "bg-[#d7bd88] text-[#17130d] shadow-[0_0_42px_rgba(215,189,136,0.22)]" : "bg-[#2a241c] text-[#fffaf1] shadow-[0_0_42px_rgba(42,36,28,0.18)]"}`}
        >
          {chatOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <MessageSquare className="w-6 h-6" />
          )}
          {!chatOpen && (
            <span
              className={`absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 ${darkMode ? "border-[#090908]" : "border-[#fffaf2]"}`}
            />
          )}
        </button>
      </div>
    </div>
  );
}
