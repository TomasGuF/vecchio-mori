import { ArrowLeft, CalendarCheck, RefreshCw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';
import {
  generateRecommendation,
  type MomentOption,
  type PeopleOption,
  type PreferenceOption,
  type RecommendationResult,
} from '@/utils/recommender';

interface RecommenderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReserveWithSuggestion: (params: { guests: string; notes: string }) => void;
}

const PEOPLE_OPTIONS: Array<{ value: PeopleOption; label: string; hint: string }> = [
  { value: '1', label: '1 persona', hint: 'Almuerzo tranquilo o café' },
  { value: '2', label: '2 personas', hint: 'Mesa íntima en salón o terraza' },
  { value: '3-4', label: '3 a 4 personas', hint: 'Mesa de familia o amigos' },
  { value: '5+', label: '5 o más', hint: 'Celebración en la casona' },
];

const MOMENT_OPTIONS: Array<{ value: MomentOption; label: string; hint: string }> = [
  { value: 'almuerzo', label: 'Almuerzo italiano clásico', hint: 'Antipasto, pastas frescas, osobuco y tiramisú' },
  { value: 'terraza', label: 'Tarde de terraza & Spritz', hint: 'Pizza de masa madre, bruschettas y Limoncello Spritz' },
  { value: 'cena', label: 'Cena de Jueves a Sábado', hint: 'Recorrido completo con maridaje y dolce' },
];

const PREFERENCE_OPTIONS: Array<{ value: PreferenceOption; label: string; hint: string }> = [
  { value: 'all', label: 'De todo un poco', hint: 'Osobuco, pastas artesanales, pizzas y postres' },
  { value: 'pastas', label: 'Foco en pastas frescas', hint: 'Ravioles, fetuccini al pesto, lasagna y risotto' },
  { value: 'vegetarian', label: 'Opciones vegetarianas', hint: 'Pastas artesanales, risottos, pizza Margherita y dolci' },
];

function mapPeopleToGuestOption(people: PeopleOption | null): string {
  if (people === '1' || people === '2') return '2 personas';
  if (people === '3-4') return '4 personas';
  if (people === '5+') return '6 personas';
  return '4 personas';
}

export function RecommenderModal({
  isOpen,
  onClose,
  onReserveWithSuggestion,
}: RecommenderModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [people, setPeople] = useState<PeopleOption | null>(null);
  const [moment, setMoment] = useState<MomentOption | null>(null);
  const [preference, setPreference] = useState<PreferenceOption | null>(null);
  const [seenSignatures, setSeenSignatures] = useState<string[]>([]);
  const [result, setResult] = useState<RecommendationResult | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetWizard = () => {
    setStep(1);
    setPeople(null);
    setMoment(null);
    setPreference(null);
    setSeenSignatures([]);
    setResult(null);
  };

  const handleClose = () => {
    resetWizard();
    onClose();
  };

  const handleSelectPeople = (val: PeopleOption) => {
    setPeople(val);
    setStep(2);
  };

  const handleSelectMoment = (val: MomentOption) => {
    setMoment(val);
    setStep(3);
  };

  const handleSelectPreference = (val: PreferenceOption) => {
    setPreference(val);
    if (!people || !moment) return;
    const rec = generateRecommendation({ people, moment, preference: val }, []);
    setSeenSignatures([rec.signature]);
    setResult(rec);
    setStep(4);
  };

  const handleTryAnother = () => {
    if (!people || !moment || !preference) return;
    const rec = generateRecommendation({ people, moment, preference }, seenSignatures);
    const nextSeen = seenSignatures.includes(rec.signature)
      ? [rec.signature]
      : [...seenSignatures, rec.signature];
    setSeenSignatures(nextSeen);
    setResult(rec);
  };

  const handleReserve = () => {
    if (!result) return;
    const summary = result.entries.map((e) => `${e.quantity}x ${e.item.name}`).join(', ');
    onReserveWithSuggestion({
      guests: mapPeopleToGuestOption(people),
      notes: `Sugerencia para la mesa: ${summary}`,
    });
    resetWizard();
    onClose();
  };

  const progressPct = step === 4 ? 100 : (step / 3) * 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231A11]/55 p-4 backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-label={`Te armamos la mesa en ${SITE_CONFIG.brandName}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-[#FAF6EE] text-[#231E18] shadow-[0_28px_64px_-22px_rgba(35,26,17,0.3)]">
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <div className="flex items-center gap-3">
            {step > 1 ? (
              <Button
                variant="iconLight"
                size="icon-sm"
                onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                aria-label="Volver al paso anterior"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              </Button>
            ) : null}
            <p className="eyebrow text-[#8F6E24]">
              {step <= 3 ? `PASO ${step} DE 3` : 'PROPUESTA DE LA CASA'}
            </p>
          </div>
          <Button
            variant="iconLight"
            size="icon-sm"
            onClick={handleClose}
            aria-label="Cerrar recomendador"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </Button>
        </div>

        <div className="h-1 w-full bg-[#EAE0CE]">
          <div
            className="h-full bg-[#183526] transition-[width] duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-6">
          {step === 1 ? (
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#231E18]">
                ¿Cuántos vienen a la mesa?
              </h3>
              <p className="mt-1 text-sm text-[#6C6255]">
                Armamos una sugerencia italiana equilibrada entre antipasti, pastas y dolci.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PEOPLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectPeople(opt.value)}
                    className="group cursor-pointer rounded-2xl bg-[#EFE7D8] p-4 text-left transition-colors duration-200 hover:bg-[#183526] hover:text-[#FAF6EE]"
                  >
                    <p className="font-display text-xl font-semibold group-hover:text-[#E5CE8E]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6C6255] group-hover:text-[#DFD8CC]">
                      {opt.hint}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#231E18]">
                ¿Cuál es el momento?
              </h3>
              <p className="mt-1 text-sm text-[#6C6255]">
                Adaptamos el ritmo entre terraza, almuerzo en casona o cena italiana.
              </p>
              <div className="mt-6 space-y-2.5">
                {MOMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectMoment(opt.value)}
                    className="group block w-full cursor-pointer rounded-2xl bg-[#EFE7D8] p-4 text-left transition-colors duration-200 hover:bg-[#183526] hover:text-[#FAF6EE]"
                  >
                    <p className="font-display text-xl font-semibold group-hover:text-[#E5CE8E]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6C6255] group-hover:text-[#DFD8CC]">
                      {opt.hint}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#231E18]">
                ¿Alguna preferencia?
              </h3>
              <p className="mt-1 text-sm text-[#6C6255]">
                Elegimos los platos mejor evaluados de {SITE_CONFIG.brandName} para tu mesa.
              </p>
              <div className="mt-6 space-y-2.5">
                {PREFERENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectPreference(opt.value)}
                    className="group block w-full cursor-pointer rounded-2xl bg-[#EFE7D8] p-4 text-left transition-colors duration-200 hover:bg-[#183526] hover:text-[#FAF6EE]"
                  >
                    <p className="font-display text-xl font-semibold group-hover:text-[#E5CE8E]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6C6255] group-hover:text-[#DFD8CC]">
                      {opt.hint}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 4 && result ? (
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#231E18]">
                {result.headline}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#6C6255]">{result.note}</p>

              <div className="mt-5 space-y-2.5">
                {result.entries.map((entry) => (
                  <div
                    key={entry.item.id}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-[#EFE7D8] px-4 py-3.5"
                  >
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#8F6E24]">
                        {entry.role}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#231E18]">
                        {entry.quantity}× {entry.item.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Button variant="primary" size="lg" onClick={handleReserve} className="flex-1">
                  <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
                  <span>Reservar mesa</span>
                </Button>
                <Button variant="linen" size="lg" onClick={handleTryAnother}>
                  <RefreshCw className="h-4 w-4" strokeWidth={1.6} />
                  <span>Otra propuesta</span>
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
