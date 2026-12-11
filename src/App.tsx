import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Compass,
  Leaf,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
  Waves,
  X,
  Zap,
} from 'lucide-react';

const heroImage = '/javanese-magnetism-award.webp';
const offeringImages = {
  healing: 'https://images.pexels.com/photos/13865964/pexels-photo-13865964.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  javanese: 'https://images.pexels.com/photos/3228845/pexels-photo-3228845.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  reset: 'https://images.pexels.com/photos/5002751/pexels-photo-5002751.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};
const practitionerImage = '/sandeep-sharma.webp';
const whatsappUrl = 'https://wa.me/918287705632';

type ServiceId = 'healing' | 'javanese' | 'reset';
type Answers = Record<number, string>;

const services: Record<ServiceId, {
  title: string;
  duration: string;
  image: string;
  description: string;
  outcomes: string[];
  mode: string;
}> = {
  healing: {
    title: '1-on-1 Magnetism Healing',
    duration: '60 min · Guided session',
    image: offeringImages.healing,
    description: 'A quiet, personal reset for your bio-magnetic field, emotional ease, and grounded presence.',
    outcomes: ['Sense where your energy feels scattered', 'Release stagnant emotional charge', 'Leave with a calmer daily rhythm'],
    mode: 'Online / In-Person',
  },
  javanese: {
    title: 'Javanese Magnetism Training',
    duration: '4 weeks · Small group',
    image: offeringImages.javanese,
    description: 'A considered path into the Ultimate Javanese Magnetism through stillness, discipline, and self-mastery.',
    outcomes: ['Build deep energetic stillness', 'Cultivate refined inner magnetism', 'Practice conscious channeling'],
    mode: 'Online / In-Person',
  },
  reset: {
    title: 'Personal Energy Reset',
    duration: '30 min · Focus session',
    image: offeringImages.reset,
    description: 'A compact alignment session for busy days when you need to return to clarity, focus, and lightness.',
    outcomes: ['Clear mental restlessness', 'Rebalance your personal field', 'Take away one simple integration ritual'],
    mode: 'Online',
  },
};

const pillars = [
  {
    title: 'Grounding & Stillness',
    detail: 'Return to the quiet center beneath the noise, so your natural presence can be felt without force.',
    icon: Leaf,
  },
  {
    title: 'Deep Clearing',
    detail: 'Gently notice and soften patterns that leave your energy heavy, reactive, or disconnected.',
    icon: Waves,
  },
  {
    title: 'Conscious Channeling',
    detail: 'Learn to direct your attention and life-force with awareness, responsibility, and a clear heart.',
    icon: Compass,
  },
];

const journey = [
  { number: '01', title: 'Awareness Check', detail: 'We begin by listening to what your body, mind, and energy are already communicating.' },
  { number: '02', title: 'Blockage Sensing', detail: 'Together, we notice where your natural flow feels constricted, scattered, or overextended.' },
  { number: '03', title: 'Gentle Realignment', detail: 'A calm, non-invasive practice brings your field back toward balance and ease.' },
  { number: '04', title: 'Daily Integration', detail: 'You leave with simple awareness tools to keep that steadiness present in real life.' },
];

const faqs = [
  { question: 'What is Magnetism Healing?', answer: 'Magnetism Healing is a gentle awareness-based practice that supports bio-magnetic alignment, emotional lightness, and a more grounded sense of presence.' },
  { question: 'Is a session non-invasive?', answer: 'Yes. Sessions are guided through conversation, attention, breath, and subtle energetic awareness. You remain fully present and in control throughout.' },
  { question: 'What is The Ultimate Javanese Magnetism?', answer: 'It is a structured path of deep stillness, inner magnetic cultivation, and conscious self-mastery inspired by an ethical Javanese approach to energy work.' },
  { question: 'Can I join from anywhere?', answer: 'Yes. Personal sessions and selected trainings are available online, with in-person guidance offered from Greater Noida, U.P.' },
  { question: 'How do I know which session is right for me?', answer: 'Take the 30-second Energy Alignment Check below, or send a WhatsApp message and we will help you choose a clear, comfortable starting point.' },
];

const checkQuestions = [
  { question: 'What feels heaviest right now?', options: ['Busy mind', 'Emotional heaviness', 'Low energy'] },
  { question: 'Your primary goal?', options: ['Feel calm', 'Deep self-mastery', 'Reset & refocus'] },
  { question: 'Preferred format?', options: ['Online', 'In-person', 'Not sure yet'] },
];

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<ServiceId>('healing');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [activePillar, setActivePillar] = useState(0);
  const [activeOffer, setActiveOffer] = useState<ServiceId>('healing');
  const [answers, setAnswers] = useState<Answers>({});
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 3500);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileMenuOpen(false);
  };

  const openBooking = (service: ServiceId = 'healing') => {
    setBookingService(service);
    setBookingSubmitted(false);
    setIsBookingOpen(true);
    setMobileMenuOpen(false);
  };

  const recommendation = useMemo<ServiceId>(() => {
    if (answers[1] === 'Deep self-mastery') return 'javanese';
    if (answers[0] === 'Busy mind' || answers[0] === 'Emotional heaviness') return 'healing';
    return 'reset';
  }, [answers]);

  const checkComplete = Object.keys(answers).length === checkQuestions.length;

  const handleAnswer = (questionIndex: number, answer: string) => {
    setAnswers((current) => ({ ...current, [questionIndex]: answer }));
  };

  const handleBookingSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBookingSubmitted(true);
    showToast('Your consultation request is ready. We will be in touch shortly.');
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#173a24]">
      <header className="sticky top-0 z-40 h-16 border-b border-[#dfe8db]/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5">
          <button type="button" onClick={() => scrollTo('top')} aria-label="Back to top" className="group relative shrink-0 transition-transform hover:scale-[1.02]">
            <img src="/sacred-energy-vastu-logo.webp" alt="Sacred Energy Vastu" className="relative h-12 w-[120px] object-contain sm:w-[150px]" />
          </button>

          <nav className="hidden items-center gap-0 rounded-full border border-[#e1e9de] bg-[#f6faf4] p-1 md:flex">
            <button type="button" onClick={() => scrollTo('magnetism')} className="rounded-full bg-white px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#0e3b1e] shadow-sm transition-all hover:text-[#2e7d32]">Magnetism</button>
            <button type="button" onClick={() => scrollTo('javanese')} className="rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#58745d] transition-all hover:bg-white hover:text-[#0e3b1e] hover:shadow-sm">Javanese Magnetism</button>
            <button type="button" onClick={() => scrollTo('sessions')} className="rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#58745d] transition-all hover:bg-white hover:text-[#0e3b1e] hover:shadow-sm">Sessions</button>
            <button type="button" onClick={() => scrollTo('journey')} className="rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#58745d] transition-all hover:bg-white hover:text-[#0e3b1e] hover:shadow-sm">How It Works</button>
            <button type="button" onClick={() => scrollTo('faq')} className="rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#58745d] transition-all hover:bg-white hover:text-[#0e3b1e] hover:shadow-sm">FAQ</button>
          </nav>

          <div className="flex items-center gap-2.5">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#cfe0ca] bg-[#f7fbf5] text-[#2e7d32] transition-all hover:-translate-y-0.5 hover:border-[#2e7d32] hover:bg-[#eaf4e8] sm:flex">
              <MessageCircle size={16} strokeWidth={2} />
            </a>
            <button type="button" onClick={() => openBooking()} className="hidden items-center gap-2 rounded-full bg-[#f5a623] px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0e3b1e] shadow-[0_6px_16px_rgba(245,166,35,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#ffb83e] sm:inline-flex">Book a Session <ArrowUpRight size={14} /></button>
            <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle menu" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8e5d5] bg-[#f7fbf5] text-[#0e3b1e] transition-colors hover:bg-[#eaf4e8] md:hidden">
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="border-b border-[#dfe8db] bg-[#f7fbf5]/95 px-5 py-4 shadow-[0_14px_30px_rgba(14,59,30,0.1)] backdrop-blur-xl md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col gap-1 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#477052]">
              {['magnetism', 'javanese', 'sessions', 'journey', 'faq'].map((id, index) => {
                const labels = ['Magnetism', 'Javanese Magnetism', 'Sessions', 'How It Works', 'FAQ'];
                return <button key={id} type="button" onClick={() => scrollTo(id)} className="border-b border-[#e5eee2] py-3 text-left transition-colors hover:text-[#0e3b1e] last:border-0">{labels[index]}</button>;
              })}
              <button type="button" onClick={() => openBooking()} className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#f5a623] px-4 py-3 text-center text-[10px] font-extrabold tracking-[0.12em] text-[#0e3b1e] shadow-[0_6px_14px_rgba(245,166,35,0.18)]">Book a Session <ArrowUpRight size={14} /></button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section id="magnetism" className="relative min-h-[540px] overflow-hidden bg-[#fbfcf9]">
          <div className="pointer-events-none absolute -left-28 top-8 h-72 w-72 rounded-full bg-[#d7ebd6]/60 blur-3xl" />
          <div className="pointer-events-none absolute right-[-5%] top-[-25%] h-96 w-96 rounded-full bg-[#f9e2ae]/35 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e7c47a] bg-[#fffaf0] px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8c4a19]">
                <Sparkles size={13} className="text-[#f5a623]" /> Magnetism Healing <span className="text-[#d3ae69]">•</span> Bio-Energy Alignment
              </div>
              <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#0e3b1e] sm:text-5xl lg:text-[58px]">Awaken Your Natural Magnetism <span className="text-[#2e7d32]">& Inner Calm</span></h1>
              <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#56705b]">Release hidden energetic blockages and experience the grounded depth of Magnetism Healing & Javanese Magnetism—guided through awareness, never fear.</p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <button type="button" onClick={() => openBooking()} className="group inline-flex items-center gap-3 rounded-full bg-[#f5a623] px-5 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.13em] text-[#0e3b1e] shadow-[0_10px_24px_rgba(245,166,35,0.22)] transition-all hover:-translate-y-1 hover:bg-[#ffb83e]">Book a Session <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>
                <button type="button" onClick={() => scrollTo('energy-check')} className="group inline-flex items-center gap-2 rounded-full border border-[#2e7d32] px-5 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.13em] text-[#1c5b2c] transition-all hover:bg-[#eaf4e8]">Take 30-Sec Energy Check <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></button>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#6d866f]">
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#f5a623]" /> 50+ Workshops</span>
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#2e7d32]" /> 45+ Healers Trained</span>
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#8c4a19]" /> 100% Non-Invasive</span>
              </div>
            </div>
            <div className="relative flex justify-start lg:col-span-5 lg:justify-end">
              <div className="pointer-events-none absolute -inset-5 rounded-[34px] bg-[radial-gradient(circle_at_70%_35%,rgba(245,166,35,0.35),transparent_53%),radial-gradient(circle_at_25%_75%,rgba(46,125,50,0.23),transparent_54%)] blur-xl" />
              <div className="relative overflow-hidden rounded-2xl border-8 border-white shadow-[0_20px_50px_rgba(14,59,30,0.12)]">
                <img src={heroImage} alt="Sandeep Sharma receiving his Javanese Magnetism award" className="h-[400px] w-full max-w-[500px] rounded-2xl object-cover lg:h-[440px]" />
              </div>
            </div>
          </div>
        </section>

        <section id="ultimate-magnetism" className="relative overflow-hidden bg-[#0e3b1e] py-14 text-white lg:py-20">
          <div className="pointer-events-none absolute -right-28 -top-24 h-96 w-96 rounded-full bg-[#f5a623]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 left-0 h-96 w-96 rounded-full bg-[#70a96a]/15 blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-5">
            <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div><p className="section-label section-label-dark">Tradition, recognition & practice</p><h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">The Ultimate <span className="text-[#f5c66f]">Javanese Magnetism</span></h2></div>
              <p className="max-w-sm text-sm leading-6 text-[#c5d8c2]">Meet Sandeep Sharma and explore the practice through a personal introduction and a moment of recognition.</p>
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#173f27] p-3 shadow-[0_22px_60px_rgba(0,0,0,0.2)] sm:p-5">
              <div className="mb-3 flex items-center justify-between px-1 sm:mb-4"><span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#f5c66f]">A closer look</span><span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] text-[#d0dfcc]">Watch the introduction</span></div>
              <video className="aspect-[2/1] w-full rounded-2xl bg-black object-contain sm:rounded-[20px]" controls preload="metadata" playsInline poster="/javanese-magnetism-award.webp" aria-label="Sandeep Sharma, Magnetism Healing video"><source src="/Magnetism-Healing.mp4" type="video/mp4" />Your browser does not support embedded video.</video>
            </div>
          </div>
        </section>

        <section className="bg-[#faf8f2] py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="section-label">The shift you can feel</p>
                <h2 className="mt-2 max-w-lg font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#0e3b1e] sm:text-4xl">Why Magnetism Matters</h2>
              </div>
              <p className="max-w-xs text-sm leading-6 text-[#6b806e]">A quieter field creates room for a clearer life, one grounded choice at a time.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <BentoCard wide icon={Zap} title="Bio-Magnetic Field Realignment" copy="Restoring natural flow when daily stress leaves your energy heavy or scattered." />
              <BentoCard icon={Brain} title="Mental & Emotional Clarity" copy="Quieting restlessness and grounding your nervous system." />
              <BentoCard icon={Sun} title="Personal Presence & Magnetism" copy="Cultivating calm confidence and natural aura coherence." />
              <BentoCard dark wide icon={ShieldCheck} title="Awareness, Never Fear" copy="Ethical, practical energy work rooted in conscious understanding." />
            </div>
          </div>
        </section>

        <section id="javanese" className="scroll-mt-16 bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="relative overflow-hidden rounded-3xl bg-[#0e3b1e] p-7 text-white shadow-[0_18px_45px_rgba(14,59,30,0.16)] lg:p-12">
              <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#f5a623]/12 blur-3xl" />
              <div className="pointer-events-none absolute bottom-0 left-1/3 h-px w-2/3 bg-gradient-to-r from-transparent via-[#f5a623]/50 to-transparent" />
              <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <p className="section-label section-label-dark">A refined path inward</p>
                  <h2 className="mt-3 max-w-md font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">The Ultimate Javanese Magnetism</h2>
                  <p className="mt-5 max-w-md text-sm leading-6 text-[#c5d8c2]">An immersive approach to becoming still enough to feel your own natural pull—and wise enough to use it with care.</p>
                  <ul className="mt-7 space-y-3 text-sm text-[#e6efe3]">
                    {['Deep energetic stillness', 'Refined inner magnetic cultivation', 'Self-mastery through conscious practice'].map((item) => <li key={item} className="flex items-center gap-3"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f5a623] text-[#0e3b1e]"><Check size={12} strokeWidth={3} /></span>{item}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                    {pillars.map((pillar, index) => {
                      const Icon = pillar.icon;
                      const isActive = activePillar === index;
                      return <button key={pillar.title} type="button" onClick={() => setActivePillar(index)} className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${isActive ? 'border-[#f5a623] bg-white text-[#0e3b1e] shadow-[0_10px_25px_rgba(0,0,0,0.12)]' : 'border-white/15 bg-white/5 text-white hover:border-[#8dc38d]/60 hover:bg-white/10'}`}>
                        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${isActive ? 'bg-[#fff2d8] text-[#8c4a19]' : 'bg-[#265a31] text-[#f5c66f]'}`}><Icon size={20} /></span>
                        <span className="min-w-0 flex-1"><span className="block text-sm font-bold">{pillar.title}</span><span className={`mt-1 block text-xs ${isActive ? 'text-[#69806c]' : 'text-[#b2c9af]'}`}>{isActive ? pillar.detail : 'Explore this pillar'}</span></span>
                        <ChevronRight size={17} className={`shrink-0 transition-transform ${isActive ? 'text-[#f5a623] group-hover:translate-x-1' : 'text-[#91b291]'}`} />
                      </button>;
                    })}
                  </div>
                  <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-[#dbaa52]/40 bg-[#154822] p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div><p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f5c66f]">Current focus</p><p className="mt-1 text-sm font-semibold text-white">{pillars[activePillar].title}</p></div>
                    <button type="button" onClick={() => openBooking('javanese')} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#f5a623] px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0e3b1e] transition-transform hover:-translate-y-0.5">Inquire for Next Batch / Session <ArrowUpRight size={14} /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sessions" className="scroll-mt-16 bg-[#faf8f2] py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-xl">
              <p className="section-label">Choose your entry point</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#0e3b1e] sm:text-4xl">A session for where you are now</h2>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 rounded-2xl bg-[#edf4eb] p-1.5 sm:w-fit">
              {(Object.keys(services) as ServiceId[]).map((id) => <button key={id} type="button" onClick={() => setActiveOffer(id)} className={`rounded-xl px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.12em] transition-all ${activeOffer === id ? 'bg-[#0e3b1e] text-white shadow-md' : 'text-[#56705b] hover:bg-white hover:text-[#0e3b1e]'}`}>{id === 'healing' ? '1-on-1 Magnetism Healing' : id === 'javanese' ? 'Javanese Magnetism Training' : 'Personal Energy Reset'}</button>)}
            </div>
            <div className="mt-4 flex flex-col gap-7 rounded-2xl border border-[#e3eadd] bg-white p-4 shadow-[0_8px_30px_rgba(14,59,30,0.05)] lg:flex-row lg:items-center lg:p-6">
              <img src={services[activeOffer].image} alt={services[activeOffer].title} className="h-48 w-full rounded-xl object-cover lg:h-56 lg:w-72" />
              <div className="flex-1 py-1 lg:pr-5">
                <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#fff4da] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8c4a19]">{services[activeOffer].duration}</span><span className="rounded-full bg-[#eaf4e8] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#2e7d32]">{services[activeOffer].mode}</span></div>
                <h3 className="mt-4 font-serif text-2xl font-semibold tracking-[-0.02em] text-[#0e3b1e]">{services[activeOffer].title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#617764]">{services[activeOffer].description}</p>
                <div className="mt-5 grid gap-2 text-xs font-semibold text-[#365e3e] sm:grid-cols-3">{services[activeOffer].outcomes.map((outcome) => <div key={outcome} className="flex items-start gap-2"><Check size={14} className="mt-0.5 shrink-0 text-[#2e7d32]" />{outcome}</div>)}</div>
                <button type="button" onClick={() => openBooking(activeOffer)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#2e7d32] px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#1c5b2c] transition-all hover:bg-[#eaf4e8]">Book This Session <ArrowRight size={14} /></button>
              </div>
            </div>
          </div>
        </section>

        <section id="energy-check" className="scroll-mt-16 bg-white py-14 lg:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <p className="section-label">A gentle place to begin</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#0e3b1e] sm:text-4xl">Your 30-Second Energy Alignment Check</h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-[#617764]">There is no right answer. Choose what feels true today and receive a clear place to start.</p>
              <div className="mt-6 flex items-center gap-3 text-xs font-bold text-[#6b806e]"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fff2d8] text-[#8c4a19]"><Clock3 size={15} /></span> Three quick questions. Zero pressure.</div>
            </div>
            <div className="rounded-3xl border border-[#e5eadf] bg-[#faf8f2] p-5 sm:p-7">
              <div className="space-y-6">
                {checkQuestions.map((item, questionIndex) => <div key={item.question}><div className="mb-3 flex items-center gap-2"><span className="text-[10px] font-extrabold tracking-[0.14em] text-[#f0a11d]">0{questionIndex + 1}</span><p className="text-sm font-bold text-[#0e3b1e]">{item.question}</p></div><div className="flex flex-wrap gap-2">{item.options.map((option) => <button key={option} type="button" onClick={() => handleAnswer(questionIndex, option)} className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${answers[questionIndex] === option ? 'border-[#2e7d32] bg-[#2e7d32] text-white shadow-sm' : 'border-[#d5e1d2] bg-white text-[#547059] hover:border-[#8bb288] hover:text-[#0e3b1e]'}`}>{option}</button>)}</div></div>)}
              </div>
              {checkComplete && <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-[#cfe2cb] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#2e7d32]">Your gentle recommendation</p><p className="mt-1 font-serif text-xl font-semibold text-[#0e3b1e]">{services[recommendation].title}</p><p className="mt-1 text-xs leading-5 text-[#6b806e]">A grounded first step toward more clarity and ease.</p></div><button type="button" onClick={() => openBooking(recommendation)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#f5a623] px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0e3b1e] transition-transform hover:-translate-y-0.5">Book Recommended Session <ArrowUpRight size={14} /></button></div>}
            </div>
          </div>
        </section>

        <section id="journey" className="scroll-mt-16 bg-[#faf8f2] py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="section-label">Simple, considered, human</p><h2 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#0e3b1e] sm:text-4xl">The session journey</h2></div><p className="max-w-xs text-sm leading-6 text-[#6b806e]">Hover or tap each step to see how we move from awareness into everyday integration.</p></div>
            <div className="relative mt-10 grid gap-3 md:grid-cols-4 md:gap-0">
              <div className="absolute left-[12%] right-[12%] top-6 hidden h-px bg-[#d9e3d4] md:block" />
              {journey.map((step, index) => { const isActive = activeStep === index; return <button key={step.number} type="button" onClick={() => setActiveStep(index)} className="group relative z-10 flex items-start gap-4 text-left md:block md:text-center"><span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-[#faf8f2] text-xs font-extrabold transition-all md:mx-auto ${isActive ? 'bg-[#0e3b1e] text-[#f5c66f] shadow-[0_0_0_1px_#0e3b1e]' : 'bg-[#f5a623] text-[#0e3b1e] group-hover:bg-[#ffbf52]'}`}>{step.number}</span><span className="block pt-1 md:pt-4"><span className={`block text-sm font-bold ${isActive ? 'text-[#0e3b1e]' : 'text-[#57715b]'}`}>{step.title}</span><span className={`mt-2 block text-xs leading-5 text-[#718572] transition-opacity md:px-4 ${isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>{step.detail}</span></span></button>; })}
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mx-auto flex max-w-4xl flex-col gap-7 rounded-3xl border border-[#e2eadf] bg-[#fbfcf9] p-5 shadow-[0_14px_35px_rgba(14,59,30,0.06)] sm:p-7 lg:flex-row lg:items-center lg:p-8">
              <img src={practitionerImage} alt="Sandeep Sharma" className="h-44 w-44 shrink-0 self-center rounded-full border-4 border-white object-cover object-top shadow-[0_10px_24px_rgba(14,59,30,0.12)] ring-1 ring-[#e6d3a7] sm:h-48 sm:w-48 lg:self-start" />
              <div><p className="section-label">The person behind the practice</p><h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.03em] text-[#0e3b1e]">Sandeep Sharma</h2><p className="mt-1 text-xs font-bold uppercase tracking-[0.13em] text-[#8c4a19]">Holistic Spiritual & Magnetism Practitioner</p><p className="mt-4 max-w-xl text-sm leading-6 text-[#617764]">Sandeep trains healers and guides ethical magnetism work through a grounded, practical approach. His sessions create the space to notice what is already alive within you—and work with it consciously.</p><div className="mt-5 flex flex-wrap gap-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#477052]"><span className="rounded-full bg-[#eaf4e8] px-3 py-2">Ethical practice</span><span className="rounded-full bg-[#fff2d8] px-3 py-2 text-[#8c4a19]">Guided awareness</span><span className="rounded-full bg-[#eaf4e8] px-3 py-2">Healer training</span></div></div>
            </div>
            <div className="mt-12"><div className="flex items-end justify-between"><div><p className="section-label">Quiet words from the work</p><h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.03em] text-[#0e3b1e]">Client voices</h2></div><div className="hidden items-center gap-1 text-[#f5a623] sm:flex">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={15} fill="currentColor" />)}</div></div><div className="mt-6 grid gap-4 md:grid-cols-3">{[
              ['Hemant S.', 'I arrived carrying a lot of noise. I left with a lightness I could actually feel in my body.'],
              ['Riya G.', 'The work brought a gentle clarity to my choices. I feel more present, less pulled in every direction.'],
              ['Prateek R.', 'Nothing felt forced. The calm confidence that followed the session stayed with me for days.'],
            ].map(([name, quote]) => <div key={name} className="rounded-2xl border border-[#e2eadf] bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(14,59,30,0.08)]"><div className="flex gap-1 text-[#f5a623]">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={13} fill="currentColor" />)}</div><p className="mt-4 text-sm leading-6 text-[#45644c]">“{quote}”</p><p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#8c4a19]">{name}</p></div>)}</div></div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-16 bg-[#faf8f2] py-14 lg:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.7fr_1.3fr]">
            <div><p className="section-label">Clear answers, calm beginnings</p><h2 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#0e3b1e] sm:text-4xl">A little more clarity</h2><p className="mt-4 max-w-sm text-sm leading-6 text-[#617764]">If your question is not here, we are happy to meet you where you are.</p><a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#eaf4e8] px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1c5b2c] transition-colors hover:bg-[#dcefd9]"><MessageCircle size={15} /> WhatsApp: +91-82877 05632</a></div>
            <div className="space-y-2">{faqs.map((faq, index) => { const isOpen = openFaq === index; return <div key={faq.question} className="rounded-2xl border border-[#e1e9de] bg-white"><button type="button" onClick={() => setOpenFaq(isOpen ? null : index)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"><span className="text-sm font-bold text-[#0e3b1e]">{faq.question}</span><ChevronDown size={17} className={`shrink-0 text-[#2e7d32] transition-transform ${isOpen ? 'rotate-180' : ''}`} /></button>{isOpen && <div className="px-5 pb-5 text-sm leading-6 text-[#617764]">{faq.answer}</div>}</div>; })}</div>
          </div>
          <div className="mx-auto mt-14 max-w-6xl px-5"><div className="flex flex-col gap-6 rounded-3xl bg-[#0e3b1e] p-7 text-white sm:flex-row sm:items-center sm:justify-between lg:px-10"><div><p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f5c66f]">Begin with awareness</p><h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Ready to Reconnect with Your Natural Magnetism?</h2></div><div className="flex flex-wrap gap-2"><button type="button" onClick={() => openBooking()} className="inline-flex items-center gap-2 rounded-full bg-[#f5a623] px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0e3b1e] transition-transform hover:-translate-y-0.5">Book Consultation <ArrowUpRight size={14} /></button><a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#f5a623] hover:text-[#f5c66f]"><MessageCircle size={14} /> WhatsApp Us</a></div></div></div>
        </section>
      </main>

      <footer className="bg-[#0e3b1e] py-9 text-[#d8e7d4]">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-7 border-b border-white/10 pb-7 lg:flex-row lg:items-center lg:justify-between"><div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center"><img src="/sacred-energy-vastu-logo.webp" alt="Sacred Energy Vastu" className="h-16 w-[160px] rounded-lg bg-white object-contain p-1" /><p className="text-sm text-[#c5d8c2]">Holistic Magnetism Healing & Conscious Energy Alignment</p></div><div className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#a8c2a5]"><button type="button" onClick={() => scrollTo('magnetism')} className="transition-colors hover:text-white">Magnetism</button><button type="button" onClick={() => scrollTo('javanese')} className="transition-colors hover:text-white">Javanese Magnetism</button><button type="button" onClick={() => scrollTo('sessions')} className="transition-colors hover:text-white">Sessions</button><button type="button" onClick={() => scrollTo('faq')} className="transition-colors hover:text-white">FAQ</button></div></div>
          <div className="flex flex-col gap-3 pt-5 text-[11px] text-[#95b294] sm:flex-row sm:items-center sm:justify-between"><span className="flex items-center gap-2"><MessageCircle size={14} className="text-[#f5a623]" /> +91-82877 05632 <span className="text-white/25">•</span> Greater Noida, U.P.</span><span>© 2026 All Rights Reserved.</span></div>
        </div>
      </footer>

      {toast && <div className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#cfe2cb] bg-white px-4 py-3 text-xs font-bold text-[#0e3b1e] shadow-[0_12px_30px_rgba(14,59,30,0.16)]"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eaf4e8] text-[#2e7d32]"><Check size={14} /></span>{toast}<button type="button" onClick={() => setToast('')} aria-label="Dismiss notification" className="ml-1 text-[#7c937d]"><X size={14} /></button></div>}

      {isBookingOpen && <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#082611]/55 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsBookingOpen(false); }}>
        <div role="dialog" aria-modal="true" aria-labelledby="booking-title" className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8">
          <div className="flex items-start justify-between gap-4"><div><p className="section-label">A clear next step</p><h2 id="booking-title" className="mt-2 font-serif text-3xl font-semibold tracking-[-0.03em] text-[#0e3b1e]">Book a session</h2></div><button type="button" onClick={() => setIsBookingOpen(false)} aria-label="Close booking modal" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f2f7ef] text-[#0e3b1e] transition-colors hover:bg-[#e5f0e1]"><X size={18} /></button></div>
          {bookingSubmitted ? <div className="mt-8 rounded-2xl border border-[#cfe2cb] bg-[#f3f8f1] p-6 text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2e7d32] text-white"><Check size={23} /></span><h3 className="mt-4 font-serif text-2xl font-semibold text-[#0e3b1e]">You are on the list.</h3><p className="mt-2 text-sm leading-6 text-[#617764]">Thank you for trusting the process. We will reach out on WhatsApp to confirm your preferred time and format.</p><button type="button" onClick={() => setIsBookingOpen(false)} className="mt-6 rounded-full bg-[#0e3b1e] px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white">Close</button></div> : <form onSubmit={handleBookingSubmit} className="mt-7 space-y-5"><label className="block"><span className="form-label">Selected session</span><select value={bookingService} onChange={(event) => setBookingService(event.target.value as ServiceId)} className="form-field"><option value="healing">1-on-1 Magnetism Healing</option><option value="javanese">Javanese Magnetism Training</option><option value="reset">Personal Energy Reset</option></select></label><div className="grid gap-4 sm:grid-cols-2"><label className="block"><span className="form-label">Your name</span><input required name="name" type="text" placeholder="Your name" className="form-field" /></label><label className="block"><span className="form-label">WhatsApp number</span><input required name="phone" type="tel" placeholder="+91 ..." className="form-field" /></label></div><fieldset><legend className="form-label">Preferred format</legend><div className="grid grid-cols-2 gap-2"><label className="cursor-pointer"><input required type="radio" name="mode" value="online" className="peer sr-only" defaultChecked /><span className="flex items-center justify-center gap-2 rounded-xl border border-[#dbe6d8] px-3 py-3 text-xs font-bold text-[#56705b] transition-all peer-checked:border-[#2e7d32] peer-checked:bg-[#eaf4e8] peer-checked:text-[#1c5b2c]"><GlobeIcon /> Online</span></label><label className="cursor-pointer"><input type="radio" name="mode" value="in-person" className="peer sr-only" /><span className="flex items-center justify-center gap-2 rounded-xl border border-[#dbe6d8] px-3 py-3 text-xs font-bold text-[#56705b] transition-all peer-checked:border-[#2e7d32] peer-checked:bg-[#eaf4e8] peer-checked:text-[#1c5b2c]"><Users size={15} /> In-Person</span></label></div></fieldset><label className="block"><span className="form-label">Anything you would like us to know?</span><textarea name="notes" rows={3} placeholder="A little context helps us meet you well." className="form-field resize-none" /></label><button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#f5a623] px-5 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.13em] text-[#0e3b1e] shadow-[0_8px_20px_rgba(245,166,35,0.22)] transition-transform hover:-translate-y-0.5">Send Consultation Request <ArrowUpRight size={16} /></button><p className="text-center text-[11px] leading-5 text-[#819282]">We keep your details private and only use them to arrange your guidance.</p></form>}
        </div>
      </div>}
    </div>
  );
}

function BentoCard({ icon: Icon, title, copy, dark = false, wide = false }: { icon: typeof Zap; title: string; copy: string; dark?: boolean; wide?: boolean }) {
  return <div className={`${wide ? 'lg:col-span-2' : ''} group rounded-2xl border p-5 transition-all hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(14,59,30,0.08)] ${dark ? 'border-[#0e3b1e] bg-[#0e3b1e] text-white' : 'border-[#e1e9de] bg-white'}`}><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${dark ? 'bg-[#f5a623] text-[#0e3b1e]' : 'bg-[#eaf4e8] text-[#2e7d32]'}`}><Icon size={19} /></div><h3 className={`mt-6 font-serif text-xl font-semibold tracking-[-0.02em] ${dark ? 'text-white' : 'text-[#0e3b1e]'}`}>{title}</h3><p className={`mt-2 max-w-md text-sm leading-6 ${dark ? 'text-[#c5d8c2]' : 'text-[#6a806c]'}`}>{copy}</p><div className={`mt-5 h-px w-10 transition-all group-hover:w-16 ${dark ? 'bg-[#f5a623]' : 'bg-[#9dc498]'}`} /></div>;
}

function GlowingDot() {
  return <span className="relative block h-2 w-2 rounded-full bg-[#f5a623] shadow-[0_0_0_5px_rgba(245,166,35,0.16)]" />;
}

function GlobeIcon() {
  return <span className="flex h-[15px] w-[15px] items-center justify-center rounded-full border-[1.5px] border-current text-[9px]">○</span>;
}

export default App;
