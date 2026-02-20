import { useState, useEffect } from 'react';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeLegal, setActiveLegal] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nume: '',
    telefon: '',
    email: '',
    mesaj: '',
    acceptTermeni: false
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [screenshotIndex, setScreenshotIndex] = useState(0);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.acceptTermeni) {
      alert('Te rugăm să accepți termenii și condițiile');
      return;
    }

    setFormStatus('sending');

    try {
      const formBody = new URLSearchParams({
        nume: formData.nume,
        telefon: formData.telefon,
        email: formData.email,
        mesaj: formData.mesaj
      }).toString();

      const response = await fetch('https://readdy.ai/api/form/d6bphiiohb161tfd7np0', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({
          nume: '',
          telefon: '',
          email: '',
          mesaj: '',
          acceptTermeni: false
        });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 5000);
      }
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const faqs = [
    {
      question: 'Este potrivit dacă sunt la început?',
      answer: 'Da. Explic materia de la zero, astfel încât să construim o bază solidă.'
    },
    {
      question: 'Cum se desfășoară ședințele?',
      answer: 'Online, în grupuri, cu explicații interactive și sesiuni de întrebări.'
    },
    {
      question: 'Ce se întâmplă dacă nu înțeleg un subiect?',
      answer: 'Reluăm explicația. Ședințele nu se termină până când toată lumea înțelege.'
    },
    {
      question: 'Cum se face plata?',
      answer: 'Detaliile sunt oferite în momentul înscrierii, după contact.'
    },
    {
      question: 'Pot participa din orice oraș?',
      answer: 'Da. Programul este 100% online.'
    }
  ];

  const screenshotImages = [
    '/images/1df789d1d5f9.webp',
    '/images/a80cc8530338.webp',
    '/images/5c4e66d588c4.webp',
    '/images/df116eb3b8af.webp',
  ];

  const textTestimonials = [
    { text: 'Salut! Mi s-a părut top cum ai explicat astăzi la webinar. M-ai făcut să înțeleg în două ore și ceva ce nu au reușit alții în câteva luni de pregătire 😂 Abia aștept următorul!' },
    { text: 'Mie chiar mi-a plăcut! Îmi place că ai insistat pe fiecare detaliu și nu lași niciodată nimic neexplicat.' },
    { text: 'Îmi pare rău că nu ai făcut webinare mai de mult, acum aș fi știut clar mai multe.' },
    { text: 'Mi-a plăcut mult! Mă bucur că am putut să pun întrebări și mulțumesc că mi-ai răspuns!' },
    { text: 'Explicațiile tale sunt foarte bune! Eu mă chinui de mult timp să înțeleg partea cu potențialul și transporturile. Chiar simt că am înțeles mai bine primul capitol! Mulțumesc!' },
    { text: 'A fost bine 😊 Aveam nevoie de o recapitulare. Mi-a plăcut că ne-ai întrebat și pe noi ce mai stim, m-a obligat să mai gândesc și eu.' },
    { text: 'Mi s-a părut super și chiar mă bucur că am putut participa. Mi-a plăcut mult cum ai explicat și că ai avut răbdare să ne mai spui încă o dată ce n-am înțeles. Mulțumim mult!!' },
    { text: 'Ce să zic, ești top pe explicație!! Dacă ieșeam regretam sincere.' },
    { text: 'Mi-a plăcut foarte mult. Recunosc că m-am pierdut puțin prin detalii și dacă nu mă puneai să îți explic ce ai explicat nu știu dacă aș fi înțeles chiar pe loc :) Mi-a plăcut foarte mult că ne-ai explicat fiecare cuvânt necunoscut, să nu rămână doar niște termeni în capul nostru necunoscuți care au doar o denumire interesantă, acum au și sens.' },
    { text: 'Top și mai bună decât prima, care și aia a fost top.' },
    { text: 'Mie mi-a plăcut foarte foarte mult! Deși am făcut o parte din lecție și la meditații, acum simt că am aprofundat mult mai mult din materie și mă bucur foarte tare că am putut să pun orice întrebare am avut și cum mi-ai răspuns! În plus, mi se pare foarte util faptul că pui elevii să explice un proces ca să te asiguri că am înțeles cu toții.' },
    { text: 'A meritat 100%!!!' },
    { text: 'Mi-a plăcut mult, am aflat niște lucruri noi și mai ales am înțeles că ar trebui să încep să gândesc lucrurile mai logic, nu doar să tocesc :)' },
    { text: 'Bună! Voiam să îți zic cât de mult mă bucur că m-am apucat de meditații cu tine!!! Acum îmi ies grilele mult mai bine. Am făcut un test la nervos și am luat 57/60, nu credeam că o să pot vreodată să înțeleg așa bine nervosul.' },
    { text: 'Îmi pare rău că nu m-am apucat de meditații până acum cu tine. Merge totul perfect, nu am înțeles atâtea de când m-am apucat de învățat cât am înțeles în astea două ședințe.' },
    { text: 'Cât despre webinare, a fost la nivel înalt totul. Am înțeles tot cap-coadă și am putut să fiu atent foarte ușor.' },
  ];

  const screenshotsPerSlide = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2;
  const totalScreenshotDots = Math.ceil(screenshotImages.length / screenshotsPerSlide);

  const nextScreenshot = () => {
    setScreenshotIndex((prev) => {
      const next = prev + screenshotsPerSlide;
      return next >= screenshotImages.length ? 0 : next;
    });
  };

  const prevScreenshot = () => {
    setScreenshotIndex((prev) => {
      const next = prev - screenshotsPerSlide;
      return next < 0 ? Math.max(0, screenshotImages.length - screenshotsPerSlide) : next;
    });
  };

  const goToScreenshotDot = (index: number) => {
    setScreenshotIndex(index * screenshotsPerSlide);
  };

  useEffect(() => {
    if (activeLegal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [activeLegal]);

  const legalContent: Record<string, { title: string; content: JSX.Element }> = {
    'politica-confidentialitate': {
      title: 'Politică de Confidențialitate',
      content: (
        <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Cine suntem</h3>
            <p>Medicina Explicată oferă servicii online de pregătire pentru admiterea la medicină.</p>
            <p className="mt-3">Pentru orice solicitare legată de datele personale ne poți contacta la:</p>
            <p className="mt-2">
              Email: <a href="mailto:invatacusucces19@gmail.com" className="text-blue-600 hover:text-blue-700 cursor-pointer">invatacusucces19@gmail.com</a><br />
              Telefon: <a href="tel:+40767869018" className="text-blue-600 hover:text-blue-700 cursor-pointer">0767869018</a>
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Ce date colectăm</h3>
            <p>Prin formularul de contact putem colecta:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Nume</li>
              <li>Număr de telefon</li>
              <li>Adresă de email</li>
              <li>Mesajul transmis</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Scopul colectării datelor</h3>
            <p>Datele sunt utilizate exclusiv pentru:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>A răspunde solicitărilor primite</li>
              <li>A oferi informații despre serviciile de pregătire</li>
            </ul>
            <p className="mt-3">Nu folosim datele în scop de marketing automatizat.</p>
            <p>Nu vindem și nu cedăm datele către terți.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Stocarea datelor</h3>
            <p>Datele sunt păstrate doar atât timp cât este necesar pentru comunicarea cu persoana care a făcut solicitarea.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Drepturile tale</h3>
            <p>Conform GDPR, ai dreptul la:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Acces la date</li>
              <li>Rectificare</li>
              <li>Ștergere</li>
              <li>Restricționare</li>
              <li>Opoziție</li>
            </ul>
            <p className="mt-3">Pentru exercitarea acestor drepturi, ne poți contacta la adresa de email menționată mai sus.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Politica Cookies</h3>
            <p>Acest site utilizează doar cookie-uri strict necesare funcționării corecte a paginii.</p>
            <p className="mt-3">Nu folosim:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Cookie-uri de analiză (analytics)</li>
              <li>Cookie-uri de marketing</li>
              <li>Pixel de urmărire</li>
              <li>Instrumente third-party de tracking</li>
            </ul>
          </div>
        </div>
      )
    },
    'politica-cookies': {
      title: 'Politică Cookies',
      content: (
        <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
          <p>Acest site utilizează doar cookie-uri strict necesare funcționării corecte a paginii.</p>
          <p className="mt-4">Nu folosim:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Cookie-uri de analiză (analytics)</li>
            <li>Cookie-uri de marketing</li>
            <li>Pixel de urmărire</li>
            <li>Instrumente third-party de tracking</li>
          </ul>
        </div>
      )
    },
    'termeni-conditii': {
      title: 'Termeni și Condiții',
      content: (
        <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Natura serviciilor</h3>
            <p>Medicina Explicată oferă servicii educaționale online (ședințe de pregătire, webinarii, simulări).</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Caracter informativ</h3>
            <p>Informațiile prezentate pe site au caracter informativ și nu reprezintă o garanție a admiterii la facultatea de medicină.</p>
            <p className="mt-3">Rezultatele depind de implicarea și efortul fiecărui participant.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Înscriere și participare</h3>
            <p>Înscrierea la servicii se face prin contact direct (telefon, email sau WhatsApp).</p>
            <p className="mt-2">Detaliile legate de program și plată sunt comunicate individual.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Limitarea răspunderii</h3>
            <p>Medicina Explicată nu poate fi responsabilă pentru eventuale decizii luate exclusiv pe baza informațiilor de pe site.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Contact</h3>
            <p>Pentru orice nelămuriri:</p>
            <p className="mt-2">
              Email: <a href="mailto:invatacusucces19@gmail.com" className="text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">invatacusucces19@gmail.com</a><br />
              Telefon: <a href="tel:+40767869018" className="text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap cursor-pointer">0767 869 018</a>
            </p>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button 
              onClick={scrollToTop}
              className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <img 
                src="/images/c895750f1b4c.webp" 
                alt="Medicina Explicata Logo" 
                className="h-12 w-auto"
              />
              <span className="text-xl font-semibold text-gray-900">Medicina Explicata</span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <button onClick={() => scrollToSection('metoda')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">
                Metoda
              </button>
              <button onClick={() => scrollToSection('servicii')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">
                Servicii
              </button>
              <button onClick={() => scrollToSection('credibilitate')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">
                Credibilitate
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">
                FAQ
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">
                Contact
              </button>
              <a href="tel:+40767869018" className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap">
                0767 869 018
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-100">
              <nav className="flex flex-col space-y-3">
                <button onClick={() => scrollToSection('metoda')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors text-left cursor-pointer">
                  Metoda
                </button>
                <button onClick={() => scrollToSection('servicii')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors text-left cursor-pointer">
                  Servicii
                </button>
                <button onClick={() => scrollToSection('credibilitate')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors text-left cursor-pointer">
                  Credibilitate
                </button>
                <button onClick={() => scrollToSection('faq')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors text-left cursor-pointer">
                  FAQ
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors text-left cursor-pointer">
                  Contact
                </button>
                <a href="tel:+40767869018" className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                  0767 869 018
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* WhatsApp Sticky Button */}
      <a
        href="https://wa.me/40767869018"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all duration-300 hover:scale-110 cursor-pointer flex items-center justify-center"
        aria-label="Contact pe WhatsApp"
      >
        <i className="ri-whatsapp-line text-white text-2xl"></i>
      </a>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Admiterea la Medicină devine clară când înțelegi logic, nu când tocești.
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Pregătire online la biologie, explicată de la ZERO, pas cu pas, până când înțelege toată lumea.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-base text-gray-700 leading-relaxed">
                  La Medicina Explicată înveți materia pentru admitere simplu, structurat și logic.<br />
                  Fără grabă. Fără presiune inutilă. Fără toceală.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <i className="ri-check-line text-blue-600 text-xl mt-0.5 flex-shrink-0"></i>
                    <span className="text-gray-700">Explicații clare, pe înțelesul tuturor</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <i className="ri-check-line text-blue-600 text-xl mt-0.5 flex-shrink-0"></i>
                    <span className="text-gray-700">Ședințele nu se termină până nu înțelege fiecare</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <i className="ri-check-line text-blue-600 text-xl mt-0.5 flex-shrink-0"></i>
                    <span className="text-gray-700">100+ elevi pregătiți pentru admitere</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/40767869018"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-whatsapp-line text-xl mr-2"></i>
                  Înscriere rapidă pe WhatsApp
                </a>
                <a
                  href="tel:+40767869018"
                  className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-phone-line text-xl mr-2"></i>
                  Sună acum
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/82317b719ddd.webp"
                  alt="Student pregătindu-se pentru admitere"
                  className="w-full h-auto object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problema Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/images/problema1.webp"
                  alt="Provocările admiterii"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                De ce pare admiterea la medicină atât de dificilă?
              </h2>
              
              <p className="text-base text-gray-700 leading-relaxed">
                Pentru mulți elevi, problema nu este lipsa de inteligență.<br />
                Problema este metoda.
              </p>

              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <i className="ri-close-circle-line text-red-500 text-xl mt-0.5 flex-shrink-0"></i>
                  <span className="text-gray-700">Materie multă, predată haotic</span>
                </li>
                <li className="flex items-start space-x-3">
                  <i className="ri-close-circle-line text-red-500 text-xl mt-0.5 flex-shrink-0"></i>
                  <span className="text-gray-700">Presiune mare și timp limitat</span>
                </li>
                <li className="flex items-start space-x-3">
                  <i className="ri-close-circle-line text-red-500 text-xl mt-0.5 flex-shrink-0"></i>
                  <span className="text-gray-700">Învățare mecanică, fără logică</span>
                </li>
                <li className="flex items-start space-x-3">
                  <i className="ri-close-circle-line text-red-500 text-xl mt-0.5 flex-shrink-0"></i>
                  <span className="text-gray-700">Frica de grile și detalii aparent „imposibile"</span>
                </li>
              </ul>

              <p className="text-base text-gray-700 leading-relaxed">
                Când înveți doar prin toceală, informația nu rămâne.<br />
                Când înțelegi logic, materia începe să aibă sens.
              </p>

              <button
                onClick={() => scrollToSection('metoda')}
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
              >
                Vreau să învăț logic
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Metoda Section */}
      <section id="metoda" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Metoda: claritate, structură și înțelegere completă
              </h2>
              
              <p className="text-base text-gray-700 leading-relaxed">
                Totul pornește de la o bază solidă. Explic biologia de la zero, logic și structurat, exact pe materia pentru admitere.
              </p>

              <p className="text-base text-gray-700 leading-relaxed">
                Fiecare ședință este construită astfel încât:
              </p>

              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <i className="ri-lightbulb-line text-blue-600 text-xl mt-0.5 flex-shrink-0"></i>
                  <span className="text-gray-700">Să înțelegi mecanismele, nu doar definițiile</span>
                </li>
                <li className="flex items-start space-x-3">
                  <i className="ri-links-line text-blue-600 text-xl mt-0.5 flex-shrink-0"></i>
                  <span className="text-gray-700">Să faci legături între concepte</span>
                </li>
                <li className="flex items-start space-x-3">
                  <i className="ri-checkbox-circle-line text-blue-600 text-xl mt-0.5 flex-shrink-0"></i>
                  <span className="text-gray-700">Să rezolvi grile cu logică, nu cu memorare mecanică</span>
                </li>
              </ul>

              <p className="text-base text-gray-700 leading-relaxed">
                Ședințele și webinariile nu se încheie până când toată lumea înțelege.<br />
                Pentru cei înscriși la pregătirea săptămânală, ofer mentorat 24/7 pentru întrebări și clarificări.
              </p>

              <p className="text-base text-gray-700 leading-relaxed font-medium">
                Format 100% online – participi de oriunde.
              </p>

              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
              >
                Rezervă un loc
              </button>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/images/metoda1.webp"
                  alt="Metoda de învățare"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicii Section */}
      <section id="servicii" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Alege varianta potrivită pentru tine
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-500 hover:shadow-xl transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-team-line text-blue-600 text-2xl"></i>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900">
                  Pregătire săptămânală în grup
                </h3>
                
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-gray-900">100 lei</p>
                  <p className="text-sm text-gray-600">/ ședință (1–2 pe săptămână)</p>
                </div>

                <div className="space-y-2 text-sm text-gray-700">
                  <p className="font-medium">Include:</p>
                  <ul className="space-y-1 pl-4">
                    <li>• Explicații complete din materia de admitere</li>
                    <li>• Rezolvare de grile explicate logic</li>
                    <li>• Sesiuni interactive</li>
                    <li>• Mentorat 24/7 pentru cei înscriși</li>
                  </ul>
                </div>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer"
                >
                  Înscrie-te la pregătire
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white border-2 border-blue-500 rounded-2xl p-8 shadow-xl relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white text-xs font-semibold px-4 py-1 rounded-full whitespace-nowrap">
                  Popular
                </span>
              </div>
              
              <div className="space-y-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-presentation-line text-blue-600 text-2xl"></i>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900">
                  Webinar tematic
                </h3>
                
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-gray-900">80 lei</p>
                  <p className="text-sm text-gray-600">/ sesiune</p>
                </div>

                <div className="space-y-2 text-sm text-gray-700">
                  <p className="font-medium">Include:</p>
                  <ul className="space-y-1 pl-4">
                    <li>• Un subiect specific pentru admitere</li>
                    <li>• Explicații clare și structurate</li>
                    <li>• Sesiune de întrebări și răspunsuri</li>
                  </ul>
                </div>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer"
                >
                  Participă la webinar
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-500 hover:shadow-xl transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-file-list-3-line text-blue-600 text-2xl"></i>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900">
                  Simulare admitere + corectare
                </h3>
                
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-gray-900">150 lei</p>
                  <p className="text-sm text-gray-600">&nbsp;</p>
                </div>

                <div className="space-y-2 text-sm text-gray-700">
                  <p className="font-medium">Include:</p>
                  <ul className="space-y-1 pl-4">
                    <li>• 100 de grile tip admitere</li>
                    <li>• Corectare completă în cadrul unui webinar</li>
                    <li>• Explicarea logică a fiecărei grile</li>
                  </ul>
                </div>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer"
                >
                  Rezervă simularea
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credibilitate Section */}
      <section id="credibilitate" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/images/82317b719ddd.webp"
                  alt="Profesor Medicina Explicata"
                  className="w-full h-auto object-cover object-center"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Pregătire construită pe performanță reală
              </h2>
              
              <p className="text-base text-gray-700 leading-relaxed">
                Sunt olimpic național la biologie, iar experiența din competiții m-a învățat un lucru esențial: metoda face diferența.
              </p>

              <p className="text-base text-gray-700 leading-relaxed">
                Până acum, peste 100 de elevi au parcurs programul de pregătire.
              </p>

              <p className="text-base text-gray-700 leading-relaxed">
                Accentul este mereu pe înțelegere, claritate și progres real – nu pe volum inutil de informație.
              </p>

              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
              >
                Vreau să mă pregătesc
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimoniale WhatsApp Section */}
      <section id="testimoniale" className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              „Ce spun elevii după ședințe și webinarii"
            </h2>
            <p className="text-base text-gray-600">
              Mesaje reale primite de la elevi.
            </p>
          </div>

          {/* PART 1 — Screenshot Image Slider */}
          <div className="relative px-8 md:px-14 mb-16">
            {/* Desktop: 2 images */}
            <div className="hidden md:grid md:grid-cols-2 gap-6">
              {screenshotImages.slice(screenshotIndex, screenshotIndex + 2).map((img, index) => (
                <div key={screenshotIndex + index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-3">
                  <div className="w-full h-[480px] rounded-xl overflow-hidden bg-gray-50">
                    <img
                      src={img}
                      alt={`Testimonial WhatsApp ${screenshotIndex + index + 1}`}
                      className="w-full h-full object-cover object-top rounded-xl"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile: 1 image */}
            <div className="md:hidden">
              {screenshotImages.slice(screenshotIndex, screenshotIndex + 1).map((img, index) => (
                <div key={screenshotIndex + index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-3">
                  <div className="w-full h-[500px] rounded-xl overflow-hidden bg-gray-50">
                    <img
                      src={img}
                      alt={`Testimonial WhatsApp ${screenshotIndex + index + 1}`}
                      className="w-full h-full object-cover object-top rounded-xl"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevScreenshot}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer z-10 border border-gray-100"
              aria-label="Imagine anterioară"
            >
              <i className="ri-arrow-left-s-line text-xl text-gray-700"></i>
            </button>
            <button
              onClick={nextScreenshot}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer z-10 border border-gray-100"
              aria-label="Imagine următoare"
            >
              <i className="ri-arrow-right-s-line text-xl text-gray-700"></i>
            </button>

            {/* Dots Navigation */}
            <div className="flex items-center justify-center space-x-2 mt-8">
              {Array.from({ length: totalScreenshotDots }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToScreenshotDot(index)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    Math.floor(screenshotIndex / screenshotsPerSlide) === index ? 'bg-[#075E54] w-7' : 'bg-gray-300 w-2'
                  }`}
                  aria-label={`Pagina ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>

          {/* PART 2 — Text Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-5 mb-14">
            {textTestimonials.map((item, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-100 shadow-sm px-6 py-5">
                <div className="flex items-start space-x-3">
                  <i className="ri-chat-quote-line text-teal-500 text-lg mt-0.5 flex-shrink-0"></i>
                  <div>
                    <p className="text-sm text-gray-700 leading-relaxed italic">„{item.text}"</p>
                    <p className="text-xs text-gray-400 mt-3 font-medium">— Elev</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="https://wa.me/40767869018"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
            >
              <i className="ri-whatsapp-line text-xl mr-2"></i>
              Înscriere rapidă pe WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Cum Funcționează Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Pași simpli către admitere
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Ne contactezi</h3>
              <p className="text-sm text-gray-600">Ne contactezi pe WhatsApp sau telefon.</p>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Stabilim varianta</h3>
              <p className="text-sm text-gray-600">Stabilim varianta potrivită pentru tine.</p>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Participi online</h3>
              <p className="text-sm text-gray-600">Participi online la ședințe sau webinarii.</p>
            </div>

            {/* Step 4 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Progresezi constant</h3>
              <p className="text-sm text-gray-600">Progresezi constant, cu suport și clarificări permanente.</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-base text-gray-700 mb-6">
              Totul este 100% online, simplu și organizat.
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
            >
              Contactează-mă acum
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Întrebări frecvente
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <i className={`${openFaq === index ? 'ri-subtract-line' : 'ri-add-line'} text-blue-600 text-xl flex-shrink-0`}></i>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 text-gray-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://wa.me/40767869018"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
            >
              <i className="ri-whatsapp-line text-xl mr-2"></i>
              Înscriere rapidă pe WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Ești pregătit să începi?
            </h2>
            <p className="text-base text-gray-700">
              Scrie-mi direct pe WhatsApp sau sună-mă pentru detalii rapide despre înscriere.
            </p>
            <p className="text-base text-gray-700 mt-2">
              Răspund personal mesajelor și te ajut să alegi varianta potrivită pentru tine.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-phone-line text-blue-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Telefon</h3>
                    <a href="tel:+40767869018" className="text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">
                      0767 869 018
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-mail-line text-blue-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <a href="mailto:invatacusucces19@gmail.com" className="text-blue-600 hover:text-blue-700 transition-colors break-all cursor-pointer">
                      invatacusucces19@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-whatsapp-line text-green-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">WhatsApp</h3>
                    <a 
                      href="https://wa.me/40767869018" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer mt-2"
                    >
                      Scrie pe WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-5" data-readdy-form id="contact-form">
                <div>
                  <label htmlFor="nume" className="block text-sm font-medium text-gray-700 mb-2">
                    Nume *
                  </label>
                  <input
                    type="text"
                    id="nume"
                    name="nume"
                    required
                    value={formData.nume}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                    placeholder="Numele tău"
                  />
                </div>

                <div>
                  <label htmlFor="telefon" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    id="telefon"
                    name="telefon"
                    required
                    value={formData.telefon}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                    placeholder="07XX XXX XXX"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                    placeholder="email@exemplu.ro"
                  />
                </div>

                <div>
                  <label htmlFor="mesaj" className="block text-sm font-medium text-gray-700 mb-2">
                    Mesaj *
                  </label>
                  <textarea
                    id="mesaj"
                    name="mesaj"
                    required
                    rows={4}
                    maxLength={500}
                    value={formData.mesaj}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm resize-none"
                    placeholder="Spune-ne despre ce ai nevoie..."
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">{formData.mesaj.length}/500 caractere</p>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="acceptTermeni"
                    name="acceptTermeni"
                    required
                    checked={formData.acceptTermeni}
                    onChange={handleFormChange}
                    className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor="acceptTermeni" className="text-xs text-gray-600 cursor-pointer">
                    Sunt de acord ca datele mele să fie utilizate pentru a fi contactat(ă) în legătură cu solicitarea mea, conform{' '}
                    <button
                      type="button"
                      onClick={() => setActiveLegal('politica-confidentialitate')}
                      className="text-blue-600 hover:text-blue-700 underline cursor-pointer"
                    >
                      Politicii de Confidențialitate
                    </button>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full px-8 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
                >
                  {formStatus === 'sending' ? 'Se trimite...' : 'Trimite mesaj'}
                </button>

                {formStatus === 'success' && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800">Mesajul a fost trimis cu succes! Te vom contacta în curând.</p>
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">A apărut o eroare. Te rugăm să încerci din nou.</p>
                  </div>
                )}

                <p className="text-xs text-gray-500 text-center">
                  <i className="ri-lock-line mr-1"></i>
                  Răspund în cel mai scurt timp posibil.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-teal-500 via-teal-600 to-cyan-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <img 
                  src="/images/c895750f1b4c.webp" 
                  alt="Medicina Explicata Logo" 
                  className="h-10 w-auto"
                />
                <h3 className="text-xl font-bold">Medicina Explicata</h3>
              </div>
              <p className="text-teal-50 text-sm">
                Pregătire online pentru admiterea la medicină, cu claritate și structură.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Contact</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-3">
                  <i className="ri-phone-line text-teal-100"></i>
                  <a href="tel:+40767869018" className="text-teal-50 hover:text-white transition-colors cursor-pointer">
                    0767 869 018
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="ri-mail-line text-teal-100"></i>
                  <a href="mailto:invatacusucces19@gmail.com" className="text-teal-50 hover:text-white transition-colors break-all cursor-pointer">
                    invatacusucces19@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Legal Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Informații legale</h4>
              <div className="space-y-2 text-sm">
                <button
                  onClick={() => setActiveLegal('politica-confidentialitate')}
                  className="block text-teal-50 hover:text-white transition-colors text-left cursor-pointer"
                >
                  Politică de Confidențialitate
                </button>
                <button
                  onClick={() => setActiveLegal('politica-cookies')}
                  className="block text-teal-50 hover:text-white transition-colors text-left cursor-pointer"
                >
                  Politică Cookies
                </button>
                <button
                  onClick={() => setActiveLegal('termeni-conditii')}
                  className="block text-teal-50 hover:text-white transition-colors text-left cursor-pointer"
                >
                  Termeni și Condiții
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-teal-400/30">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-teal-50">
              <p>© {new Date().getFullYear()} Medicina Explicata – Toate drepturile rezervate.</p>
              <a 
                href="https://websiteon.ro/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors cursor-pointer"
              >
                Website creat de WebsiteON
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Modal */}
      {activeLegal && legalContent[activeLegal] && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={() => setActiveLegal(null)}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
          <div 
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-8 py-5 border-b border-gray-200 flex-shrink-0">
              <h2 className="text-2xl font-bold text-gray-900">{legalContent[activeLegal].title}</h2>
              <button
                onClick={() => setActiveLegal(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Închide"
              >
                <i className="ri-close-line text-2xl text-gray-500"></i>
              </button>
            </div>
            <div className="px-8 py-6 overflow-y-auto flex-1">
              {legalContent[activeLegal].content}
            </div>
            <div className="px-8 py-4 border-t border-gray-200 flex-shrink-0">
              <button
                onClick={() => setActiveLegal(null)}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer text-sm"
              >
                Închide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
