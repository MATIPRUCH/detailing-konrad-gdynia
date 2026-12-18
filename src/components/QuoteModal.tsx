import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Mail, Upload } from 'lucide-react';
import { CLIENT_EMAIL, CLIENT_MAILTO } from '../data/detailingData';

interface QuoteModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
}

export function QuoteModal({ isOpen, initialService, onClose }: QuoteModalProps) {
  const [name, setName] = useState('');
  const [carModel, setCarModel] = useState('');
  const [contactBack, setContactBack] = useState('');
  const [serviceNote, setServiceNote] = useState(initialService);
  const [photoName, setPhotoName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setServiceNote(initialService);
      setSubmitted(false);
    }
  }, [isOpen, initialService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildDirectMailto = () => {
    const subject = `Wycena detailingu — ${carModel || 'Samochód'} (${name || 'Klient'})`;
    const body = [
      `Dzień dobry,`,
      `proszę o wstępną wycenę usług auto detailingu.`,
      `Auto: ${carModel || 'do podania'}`,
      `Zakres / pakiet: ${serviceNote || 'wycena indywidualna'}`,
      `Kontakt zwrotny: ${contactBack || 'odpowiedź na e-mail'}`,
      photoName ? `Wybrane zdjęcie do załączenia: ${photoName}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${CLIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#121418] rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-white/15 shadow-2xl relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              aria-label="Zamknij okno wyceny"
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#181B21] border border-white/10 hover:border-[#D99B52] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B52]">
                  Wycena indywidualna
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  Wyślij auto do wyceny
                </h3>
                <p className="mt-2 text-sm text-[#9CA3AF]">
                  Opisz krótko zakres prac lub dołącz zdjęcie lakieru/wnętrza, aby otrzymać orientacyjny koszt i termin.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="det-name" className="block text-xs font-semibold uppercase tracking-wider text-[#D1D5DB] mb-1.5">
                        Imię
                      </label>
                      <input
                        id="det-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="np. Tomasz"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#0A0B0D] border border-white/15 focus:border-[#D99B52] focus:outline-none text-sm text-white placeholder:text-white/35"
                      />
                    </div>
                    <div>
                      <label htmlFor="det-car" className="block text-xs font-semibold uppercase tracking-wider text-[#D1D5DB] mb-1.5">
                        Marka i model auta
                      </label>
                      <input
                        id="det-car"
                        type="text"
                        required
                        value={carModel}
                        onChange={(e) => setCarModel(e.target.value)}
                        placeholder="np. BMW Seria 3, czarny"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#0A0B0D] border border-white/15 focus:border-[#D99B52] focus:outline-none text-sm text-white placeholder:text-white/35"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="det-contact" className="block text-xs font-semibold uppercase tracking-wider text-[#D1D5DB] mb-1.5">
                      Telefon lub e-mail do odpowiedzi
                    </label>
                    <input
                      id="det-contact"
                      type="text"
                      required
                      value={contactBack}
                      onChange={(e) => setContactBack(e.target.value)}
                      placeholder="+48 ... lub adres@email.pl"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0A0B0D] border border-white/15 focus:border-[#D99B52] focus:outline-none text-sm text-white placeholder:text-white/35"
                    />
                  </div>

                  <div>
                    <label htmlFor="det-service" className="block text-xs font-semibold uppercase tracking-wider text-[#D1D5DB] mb-1.5">
                      Interesująca usługa
                    </label>
                    <textarea
                      id="det-service"
                      rows={3}
                      value={serviceNote}
                      onChange={(e) => setServiceNote(e.target.value)}
                      placeholder="Korekta lakieru, powłoka ceramiczna, pranie wnętrza..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0A0B0D] border border-white/15 focus:border-[#D99B52] focus:outline-none text-sm text-white placeholder:text-white/35 resize-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="det-photo"
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#0A0B0D] border border-dashed border-white/20 hover:border-[#D99B52]/70 transition-colors cursor-pointer text-sm"
                    >
                      <span className="inline-flex items-center gap-2 text-[#D1D5DB] truncate">
                        <Upload className="w-4 h-4 text-[#D99B52] shrink-0" />
                        {photoName ? `Wybrano: ${photoName}` : 'Dodaj zdjęcie auta (opcjonalnie)'}
                      </span>
                      <span className="text-xs font-semibold text-[#D99B52] shrink-0">Wybierz plik</span>
                    </label>
                    <input
                      id="det-photo"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setPhotoName(e.target.files?.[0]?.name || '')}
                      className="sr-only"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#D99B52] hover:bg-[#C6863B] text-[#0A0B0D] font-bold text-sm transition-colors cursor-pointer"
                  >
                    Wyślij zapytanie o wycenę
                  </button>
                </form>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9CA3AF]">
                  <span>Bezpośredni kontakt e-mail:</span>
                  <a
                    href={CLIENT_MAILTO}
                    className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#D99B52] whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#D99B52]" />
                    {CLIENT_EMAIL}
                  </a>
                </div>
              </>
            ) : (
              <div className="py-5 text-center">
                <div className="w-14 h-14 rounded-full bg-[#D99B52]/15 text-[#D99B52] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mt-4">
                  Podgląd zgłoszenia gotowy!
                </h3>
                <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">
                  To wstępny podgląd strony — w docelowej wersji formularz wysyła powiadomienie bezpośrednio na telefon oraz skrzynkę <strong className="text-white">{CLIENT_EMAIL}</strong>.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={buildDirectMailto()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D99B52] hover:bg-[#C6863B] text-[#0A0B0D] text-sm font-bold transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Otwórz w poczcie e-mail
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-3 rounded-xl bg-[#181B21] hover:bg-white/10 border border-white/15 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Zamknij
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
