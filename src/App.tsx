import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Mail,
  Clock,
  Phone,
  ShieldCheck,
  ExternalLink,
  Camera,
} from 'lucide-react';
import {
  BEFORE_AFTER_CASES,
  CLIENT_EMAIL,
  CLIENT_MAILTO,
  CLIENT_MAPS_URL,
  CLIENT_NAME,
  DETAILING_PACKAGES,
  DETAILING_SERVICES,
  TRUST_PILLARS,
} from './data/detailingData';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { GallerySection } from './components/GallerySection';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState('');

  const openQuote = (service = '') => {
    setQuoteService(service);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#F5F6F8]">
      {/* Preview notice top bar */}
      <div className="bg-[#121418] border-b border-white/10 px-4 py-2 text-center text-xs text-[#9CA3AF]">
        Wstępny bezpłatny podgląd strony dla <strong className="text-white">{CLIENT_NAME}</strong> — po potwierdzeniu podepniemy potwierdzony telefon, adres i domenę <strong className="text-white">.pl</strong>.
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#0A0B0D]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-[#D99B52] text-[#0A0B0D] flex items-center justify-center font-display font-extrabold text-base shrink-0">
              KL
            </span>
            <div className="leading-tight min-w-0">
              <span className="block font-display font-bold text-sm sm:text-base tracking-tight text-white truncate">
                Car Detailing
              </span>
              <span className="block text-[11px] text-[#9CA3AF] truncate">
                Konrad Lichtenstein · Gdynia
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9CA3AF]">
            <a href="#przed-po" className="hover:text-white transition-colors">
              Przed / Po
            </a>
            <a href="#uslugi" className="hover:text-white transition-colors">
              Usługi
            </a>
            <a href="#efekty" className="hover:text-white transition-colors">
              Efekty prac
            </a>
            <a href="#pakiety" className="hover:text-white transition-colors">
              Wycena
            </a>
            <a href="#kontakt" className="hover:text-white transition-colors">
              Kontakt
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={CLIENT_MAILTO}
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-[#D1D5DB] hover:text-[#D99B52] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#D99B52]" />
              {CLIENT_EMAIL}
            </a>
            <button
              type="button"
              onClick={() => openQuote('')}
              className="px-4 py-2 rounded-xl bg-[#D99B52] hover:bg-[#C6863B] text-[#0A0B0D] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              Umów wycenę
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121418] border border-white/15 text-xs font-semibold text-[#D99B52]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Gdynia i okolice · Wycena indywidualna</span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.08] tracking-tight text-white mt-5">
                  Car Detailing Konrad Lichtenstein
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed max-w-xl">
                  Profesjonalna pielęgnacja samochodów w Gdyni. Korekta lakieru, powłoki ceramiczne i&nbsp;kwarcowe, regeneracja reflektorów oraz dokładne czyszczenie wnętrza.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
                  <button
                    type="button"
                    onClick={() => openQuote('')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D99B52] hover:bg-[#C6863B] text-[#0A0B0D] font-bold text-sm sm:text-base transition-colors cursor-pointer"
                  >
                    Umów wycenę
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#przed-po"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#121418] border border-white/15 hover:border-[#D99B52] text-white font-semibold text-sm sm:text-base transition-colors"
                  >
                    Zobacz efekty Przed / Po
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#9CA3AF]">
                  <a
                    href={CLIENT_MAILTO}
                    className="inline-flex items-center gap-2 text-white hover:text-[#D99B52] transition-colors font-medium"
                  >
                    <Mail className="w-4 h-4 text-[#D99B52]" />
                    {CLIENT_EMAIL}
                  </a>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#D99B52]" />
                    Wizyty po wcześniejszym umówieniu
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="lg:col-span-6"
              >
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#121418] shadow-2xl">
                  <img
                    src="./images/hero-detailing.jpg"
                    alt="Studio auto detailingu — zdjęcie poglądowe"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#0A0B0D]/80 backdrop-blur-sm border border-white/15 text-[11px] text-[#D1D5DB]">
                    Zdjęcie poglądowe
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Interactive Before / After Slider (Real Google Maps Client Photos) */}
        <BeforeAfterSlider cases={BEFORE_AFTER_CASES} />

        {/* Services */}
        <section id="uslugi" className="py-16 sm:py-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mb-10"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B52]">
                <Sparkles className="w-4 h-4" />
                Zakres usług
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">
                Kompleksowa kosmetyka i ochrona pojazdu
              </h2>
              <p className="mt-3 text-[#9CA3AF]">
                Zakres zabiegów dobierany na podstawie oględzin stanu lakieru oraz wnętrza. Pozycje oznaczone informacją pomocniczą dostosujemy wspólnie do finalnej oferty.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DETAILING_SERVICES.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-[#121418] rounded-2xl border border-white/10 p-6 flex flex-col justify-between hover:border-[#D99B52]/50 transition-colors"
                >
                  <div>
                    {service.badge ? (
                      <span className="inline-block px-2.5 py-1 rounded-md bg-[#D99B52]/15 text-[#D99B52] text-[11px] font-semibold mb-3">
                        {service.badge}
                      </span>
                    ) : (
                      <span className="inline-block px-2.5 py-1 rounded-md bg-white/5 text-[#9CA3AF] text-[11px] font-semibold mb-3">
                        Wycena indywidualna
                      </span>
                    )}
                    <h3 className="font-display text-xl font-bold text-white">{service.title}</h3>
                    <p className="mt-2.5 text-sm text-[#9CA3AF] leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {service.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2 text-sm text-[#D1D5DB]">
                          <CheckCircle2 className="w-4 h-4 text-[#D99B52] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openQuote(service.title)}
                    className="mt-6 w-full py-2.5 rounded-xl bg-[#181B21] border border-white/10 hover:border-[#D99B52] hover:text-[#D99B52] text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    Zapytaj o wycenę
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <GallerySection />

        {/* Packages + Quick Photo Quote */}
        <section id="pakiety" className="py-16 sm:py-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="max-w-2xl"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B52]">
                  Orientacyjne pakiety
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">
                  Wycena dopasowana do rozmiaru i stanu auta
                </h2>
              </motion.div>

              <button
                type="button"
                onClick={() => openQuote('Wycena na podstawie zdjęcia auta')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D99B52] hover:bg-[#C6863B] text-[#0A0B0D] font-bold text-sm transition-colors shrink-0 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                Wyślij zdjęcie auta do wyceny
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DETAILING_PACKAGES.map((pkg, idx) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-[#121418] rounded-2xl border border-white/10 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{pkg.name}</h3>
                    <p className="mt-1 text-sm text-[#9CA3AF]">{pkg.subtitle}</p>
                    <div className="mt-4 inline-block px-3 py-1 rounded-lg bg-[#D99B52]/15 text-[#D99B52] text-xs font-bold">
                      {pkg.priceLabel}
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {pkg.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#D1D5DB]">
                          <CheckCircle2 className="w-4 h-4 text-[#D99B52] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openQuote(pkg.name)}
                    className="mt-7 w-full py-3 rounded-xl border border-white/15 hover:bg-[#D99B52] hover:border-[#D99B52] hover:text-[#0A0B0D] text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    Wybierz i zapytaj o termin
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust / Why choose */}
        <section className="py-16 sm:py-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mb-10"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B52]">
                <ShieldCheck className="w-4 h-4" />
                Standard pracy
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">
                Dlaczego kierowcy z Gdyni wybierają to studio
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TRUST_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-[#121418] rounded-2xl border border-white/10 p-6"
                >
                  <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm text-[#9CA3AF] leading-relaxed">{pillar.text}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-[#121418] border border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#D99B52]">
                  Opinie klientów Google
                </div>
                <p className="mt-1 text-sm text-[#9CA3AF]">
                  Po uruchomieniu finalnej wersji możemy podpiąć tutaj Państwa rzeczywiste opinie oraz odnośnik do wizytówki Google Maps.
                </p>
              </div>
              <a
                href={CLIENT_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#181B21] border border-white/15 hover:border-[#D99B52] text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
              >
                Sprawdź w Google Maps
                <ExternalLink className="w-3.5 h-3.5 text-[#D99B52]" />
              </a>
            </div>
          </div>
        </section>

        {/* Contact & Location */}
        <section id="kontakt" className="py-16 sm:py-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 bg-[#121418] rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B52]">
                    Kontakt i lokalizacja
                  </span>
                  <h2 className="font-display text-3xl font-bold text-white mt-2">
                    Umów oględziny lub wyślij zapytanie
                  </h2>

                  <div className="mt-7 space-y-5 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#D99B52] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white">CarGlow Detailing · ul. Apollina 31, Gdynia</div>
                        <div className="text-[#9CA3AF]">
                          Lokalizacja do potwierdzenia (rejon Gdynia / Suchy Dwór)
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-[#D99B52] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white">E-mail</div>
                        <a
                          href={CLIENT_MAILTO}
                          className="text-[#D99B52] hover:underline font-medium"
                        >
                          {CLIENT_EMAIL}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-[#D99B52] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white">Telefon kontaktowy</div>
                        <div className="text-[#9CA3AF]">
                          Numer telefonu do potwierdzenia przy uruchomieniu strony
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-[#D99B52] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white">Godziny pracy</div>
                        <div className="text-[#9CA3AF]">
                          Wizyty po wcześniejszym umówieniu · Godziny do potwierdzenia
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => openQuote('')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D99B52] hover:bg-[#C6863B] text-[#0A0B0D] font-bold text-sm transition-colors cursor-pointer"
                  >
                    Wyślij zdjęcie auta do wyceny
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={CLIENT_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#181B21] border border-white/15 hover:border-[#D99B52] text-white font-semibold text-sm transition-colors"
                  >
                    Otwórz w Google Maps
                    <ExternalLink className="w-4 h-4 text-[#D99B52]" />
                  </a>
                </div>
              </div>

              {/* Clean Location Card */}
              <div className="lg:col-span-6 bg-[#121418] rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#D99B52]/15 text-[#D99B52] text-xs font-semibold">
                    Gdynia · Obsługa Trójmiasta
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-4">
                    Dojazd z Gdyni, Sopotu, Gdańska i okolic Kosakowa
                  </h3>
                  <p className="mt-3 text-sm text-[#9CA3AF] leading-relaxed">
                    Przed przyjazdem zachęcamy do kontaktu mailowego lub przez formularz wyceny, aby zarezerwować dogodne stanowisko i czas na spokojną inspekcję lakieru.
                  </p>
                </div>

                <div className="mt-8 rounded-xl bg-[#0A0B0D] border border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#9CA3AF]">Wizytówka Google Maps (do potwierdzenia)</div>
                    <div className="text-base font-bold text-white mt-0.5">
                      CarGlow Detailing · ul. Apollina 31, Gdynia
                    </div>
                  </div>
                  <a
                    href={CLIENT_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#181B21] border border-white/15 hover:border-[#D99B52] text-xs font-semibold text-white whitespace-nowrap transition-colors"
                  >
                    Wyznacz trasę
                    <ExternalLink className="w-3.5 h-3.5 text-[#D99B52]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#07080A] border-t border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <div>
            <span className="font-semibold text-white">{CLIENT_NAME}</span> · Gdynia
          </div>
          <div>
            Wstępny bezpłatny podgląd projektu — po potwierdzeniu wstawimy docelowy numer telefonu, adres oraz domenę .pl.
          </div>
        </div>
      </footer>

      <QuoteModal
        isOpen={quoteOpen}
        initialService={quoteService}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
