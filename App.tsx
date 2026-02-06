
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Logo, { LogoWithFullText, LogoIcon } from './components/Logo';
import LanguageSwitcher from './components/LanguageSwitcher';
import DarkModeToggle from './components/DarkModeToggle';
import CourseCard from './components/CourseCard';
import { TRANSLATIONS } from './constants';
import { Language } from './types';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Navbar = ({ lang, t, darkMode, setDarkMode, setLang, isScrolled }: any) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5 md:py-8'}`}>
      <div className="container mx-auto px-4 lg:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center group transition-transform active:scale-95">
          <Logo className="h-10 md:h-12" />
        </Link>
        
        <div className="hidden xl:flex items-center space-x-10">
          <Link to="/" className={`text-sm font-bold transition-all ${isActive('/') ? 'text-isi-orange underline underline-offset-8' : 'hover:text-isi-orange dark:text-slate-200 dark:hover:text-isi-orange'}`}>{t.nav_home}</Link>
          <Link to="/courses" className={`text-sm font-bold transition-all ${isActive('/courses') ? 'text-isi-orange underline underline-offset-8' : 'hover:text-isi-orange dark:text-slate-200 dark:hover:text-isi-orange'}`}>{t.nav_courses}</Link>
          <Link to="/exams" className={`text-sm font-bold transition-all ${isActive('/exams') ? 'text-isi-orange underline underline-offset-8' : 'hover:text-isi-orange dark:text-slate-200 dark:hover:text-isi-orange'}`}>{t.nav_exams}</Link>
          <Link to="/about" className={`text-sm font-bold transition-all ${isActive('/about') ? 'text-isi-orange underline underline-offset-8' : 'hover:text-isi-orange dark:text-slate-200 dark:hover:text-isi-orange'}`}>{t.nav_about}</Link>
          <Link to="/contact" className={`text-sm font-bold transition-all ${isActive('/contact') ? 'text-isi-orange underline underline-offset-8' : 'hover:text-isi-orange dark:text-slate-200 dark:hover:text-isi-orange'}`}>{t.nav_contact}</Link>
        </div>

        <div className="flex items-center space-x-3 md:space-x-5">
          <DarkModeToggle darkMode={darkMode} toggle={() => setDarkMode(!darkMode)} />
          <LanguageSwitcher currentLang={lang} onSwitch={setLang} />
          <button className="hidden lg:block bg-isi-purple text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-md hover:bg-isi-orange transition-all transform hover:scale-105 active:scale-95">
            {t.nav_portal}
          </button>
          
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="xl:hidden text-2xl dark:text-white transition-colors hover:text-isi-orange">
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="xl:hidden bg-white dark:bg-slate-900 border-t dark:border-slate-800 p-6 shadow-xl flex flex-col space-y-4 animate-fade-in-down">
          <Link onClick={() => setIsMenuOpen(false)} to="/" className={`font-bold p-2 ${isActive('/') ? 'text-isi-orange' : ''}`}>{t.nav_home}</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/courses" className={`font-bold p-2 ${isActive('/courses') ? 'text-isi-orange' : ''}`}>{t.nav_courses}</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/exams" className={`font-bold p-2 ${isActive('/exams') ? 'text-isi-orange' : ''}`}>{t.nav_exams}</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/about" className={`font-bold p-2 ${isActive('/about') ? 'text-isi-orange' : ''}`}>{t.nav_about}</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/contact" className={`font-bold p-2 ${isActive('/contact') ? 'text-isi-orange' : ''}`}>{t.nav_contact}</Link>
          <button className="bg-isi-orange text-white py-4 rounded-xl font-black uppercase text-sm tracking-widest">{t.nav_portal}</button>
        </div>
      )}
    </nav>
  );
};

const HomePage = ({ t }: { t: any }) => (
  <div className="animate-fade-in">
    {/* Hero Section */}
    <section className="relative pt-32 pb-20 md:pt-60 md:pb-40 overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-full lg:w-1/2 h-full bg-slate-100 dark:bg-slate-900 rounded-bl-none lg:rounded-bl-[120px] opacity-30 lg:opacity-50 transition-colors"></div>
      <div className="container mx-auto px-4 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-3/5 text-center lg:text-left">
            <div className="inline-flex items-center bg-isi-orange/10 dark:bg-isi-orange/20 text-isi-orange px-5 py-2 rounded-full text-xs md:text-sm font-black mb-10 uppercase tracking-widest border border-isi-orange/20">
               <i className="fas fa-check-circle mr-2"></i> Zertifizierte Qualität in Erlangen
            </div>
            <h1 className="text-4xl md:text-6xl xl:text-7xl font-black mb-8 leading-[1.05] tracking-tight dark:text-white">
              {t.hero_title}
            </h1>
            <p className="text-lg md:text-2xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero_subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <Link to="/courses" className="bg-isi-orange text-white px-10 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-isi-orange/30 hover:bg-isi-purple hover:scale-105 transition-all transform active:scale-95 text-center">
                {t.hero_cta}
              </Link>
              <Link to="/contact" className="bg-white dark:bg-slate-800 dark:text-white text-slate-900 border border-slate-200 dark:border-slate-700 px-10 py-5 rounded-2xl font-black text-lg shadow-sm hover:border-isi-orange dark:hover:border-isi-orange transition-all text-center">
                {t.nav_contact}
              </Link>
            </div>
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
                <div className="flex items-center gap-2"><i className="fas fa-certificate text-isi-purple"></i> <span className="text-xs font-bold uppercase tracking-wider">telc Partner</span></div>
                <div className="flex items-center gap-2"><i className="fas fa-university text-isi-orange"></i> <span className="text-xs font-bold uppercase tracking-wider">Uni Erlangen Prep</span></div>
            </div>
          </div>
          <div className="lg:w-2/5 relative">
            <div className="relative z-10 w-full aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800 group transition-colors">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop" alt="ISI Erlangen Learning" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-isi-purple/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Section: Why ISI? */}
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <LogoWithFullText />
            <div className="mt-12 space-y-6">
               <div className="flex gap-4 items-start">
                   <div className="w-10 h-10 rounded-full bg-isi-orange/10 flex items-center justify-center flex-shrink-0 text-isi-orange"><i className="fas fa-users"></i></div>
                   <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">{t.about_summary_text}</p>
               </div>
               <div className="flex gap-4 items-start">
                   <div className="w-10 h-10 rounded-full bg-isi-purple/10 flex items-center justify-center flex-shrink-0 text-isi-purple"><i className="fas fa-globe"></i></div>
                   <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">Interkulturelle Sprach- und Kommunikationskurse für eine erfolgreiche Integration.</p>
               </div>
            </div>
            <div className="mt-12">
               <Link to="/about" className="inline-flex items-center gap-3 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-isi-orange dark:hover:bg-isi-orange dark:hover:text-white transition-all group shadow-lg">
                 {t.nav_about} <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
               </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1524178232363-1fb28f74b581?q=80&w=1470&auto=format&fit=crop" className="rounded-3xl shadow-lg mt-12 hover:scale-105 transition-transform duration-500" alt="Learning" />
              <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1470&auto=format&fit=crop" className="rounded-3xl shadow-lg hover:scale-105 transition-transform duration-500" alt="Team" />
          </div>
        </div>
      </div>
    </section>

    {/* Section: Specific Intercultural Content from User */}
    <section className="py-24 bg-isi-purple text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 rotate-12 transform scale-150"><LogoIcon size="h-96" /></div>
        <div className="container mx-auto px-4 lg:px-12 max-w-7xl relative z-10">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
                <div className="lg:w-1/2">
                    <h2 className="text-4xl font-black mb-8 leading-tight">{t.intercultural_title}</h2>
                    <p className="text-xl opacity-95 leading-relaxed mb-10">
                       {t.intercultural_text}
                    </p>
                    <Link to="/contact" className="bg-white text-isi-purple px-10 py-5 rounded-2xl font-black text-lg shadow-xl hover:bg-isi-orange hover:text-white transition-all transform hover:-translate-y-1 inline-block">
                        Beratungstermin vereinbaren
                    </Link>
                </div>
                <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white/10 p-10 rounded-[40px] border border-white/20 backdrop-blur-md hover:bg-white/20 transition-all cursor-default">
                        <i className="fas fa-landmark text-3xl mb-6"></i>
                        <h4 className="text-2xl font-bold mb-4">{t.intercultural_political}</h4>
                        <p className="opacity-80">{t.intercultural_political_desc}</p>
                    </div>
                    <div className="bg-white/10 p-10 rounded-[40px] border border-white/20 backdrop-blur-md hover:bg-white/20 transition-all cursor-default">
                        <i className="fas fa-users-viewfinder text-3xl mb-6"></i>
                        <h4 className="text-2xl font-bold mb-4">{t.intercultural_culture}</h4>
                        <p className="opacity-80">{t.intercultural_culture_desc}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Section: Courses Spotlight */}
    <section className="py-32 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-6 dark:text-white tracking-tight">{t.courses_spotlight_title}</h2>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto">{t.courses_spotlight_subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700">
                <div className="text-isi-orange text-3xl mb-4"><i className="fas fa-graduation-cap"></i></div>
                <h4 className="font-bold text-xl mb-3 dark:text-white">Studienkolleg</h4>
                <p className="text-sm text-slate-500">Vorbereitung auf die Feststellungsprüfung und das Studium in Deutschland.</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700">
                <div className="text-isi-purple text-3xl mb-4"><i className="fas fa-stethoscope"></i></div>
                <h4 className="font-bold text-xl mb-3 dark:text-white">Fachsprache Medizin</h4>
                <p className="text-sm text-slate-500">Spezielle Vorbereitung für ausländische Ärztinnen und Ärzte.</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700">
                <div className="text-isi-orange text-3xl mb-4"><i className="fas fa-briefcase"></i></div>
                <h4 className="font-bold text-xl mb-3 dark:text-white">Business Deutsch</h4>
                <p className="text-sm text-slate-500">Professionalisieren Sie Ihre Kommunikation im beruflichen Umfeld.</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700">
                <div className="text-isi-purple text-3xl mb-4"><i className="fas fa-handshake"></i></div>
                <h4 className="font-bold text-xl mb-3 dark:text-white">Interkulturell</h4>
                <p className="text-sm text-slate-500">Verstehen Sie Landeskunde, Kultur und Gesellschaft in der BRD.</p>
            </div>
        </div>
        <div className="mt-16 text-center">
            <Link to="/courses" className="text-isi-orange font-black inline-flex items-center justify-center gap-3 hover:gap-5 transition-all text-xl">
               {t.courses_spotlight_cta} <i className="fas fa-arrow-right"></i>
            </Link>
        </div>
      </div>
    </section>

    {/* Section: telc Spotlight */}
    <section className="py-32 bg-white dark:bg-slate-900 transition-colors">
        <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
            <div className="bg-slate-50 dark:bg-slate-800 p-12 md:p-20 rounded-[80px] flex flex-col lg:flex-row gap-16 items-center shadow-xl border border-slate-100 dark:border-slate-700">
                <div className="lg:w-1/3">
                    <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1374&auto=format&fit=crop" className="rounded-[40px] shadow-lg w-full transition-transform hover:scale-105" alt="Exam Center" />
                </div>
                <div className="lg:w-2/3">
                    <div className="text-isi-orange font-black mb-4 uppercase tracking-[0.2em]">{t.telc_spotlight_badge}</div>
                    <h2 className="text-4xl md:text-5xl font-black mb-8 dark:text-white leading-tight">{t.telc_spotlight_title}</h2>
                    <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                        {t.telc_spotlight_text}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/exams" className="bg-isi-purple text-white px-8 py-4 rounded-xl font-bold hover:bg-isi-orange transition-all shadow-md">{t.nav_exams}</Link>
                        <Link to="/contact" className="border-2 border-isi-purple text-isi-purple dark:text-isi-purple/90 px-8 py-4 rounded-xl font-bold hover:bg-isi-purple hover:text-white transition-all">{t.telc_spotlight_cta_dates}</Link>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* CTA Banner */}
    <section className="py-24">
        <div className="container mx-auto px-4 lg:px-12 max-w-5xl">
            <div className="bg-gradient-to-br from-isi-orange to-isi-purple rounded-[40px] p-12 md:p-20 text-center text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-black/10 transition-opacity opacity-0 group-hover:opacity-100"></div>
                <h2 className="text-4xl font-black mb-8 relative z-10">{t.cta_banner_title}</h2>
                <p className="text-xl mb-12 opacity-95 max-w-2xl mx-auto relative z-10">{t.cta_banner_subtitle}</p>
                <Link to="/contact" className="bg-white text-isi-purple px-12 py-6 rounded-2xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-xl relative z-10 inline-block">
                   {t.nav_contact} <i className="fas fa-paper-plane ml-2"></i>
                </Link>
            </div>
        </div>
    </section>
  </div>
);

const CoursesPage = ({ t }: { t: any }) => (
  <section className="pt-40 pb-24 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
    <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
      <div className="text-center mb-20 animate-fade-in-down">
        <h1 className="text-5xl font-black mb-6 dark:text-white">{t.courses_page_title}</h1>
        <p className="text-xl text-slate-500 max-w-3xl mx-auto">{t.courses_page_intro}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        <CourseCard title={t.intensive_title} description={t.intensive_desc} icon="fa-bolt" color="orange" />
        <CourseCard title={t.evening_title} description={t.evening_desc} icon="fa-moon" color="purple" />
        <CourseCard title={t.online_title} description={t.online_desc} icon="fa-laptop" color="orange" />
        <CourseCard title={t.corporate_title} description={t.corporate_desc} icon="fa-briefcase" color="purple" />
        <div className="bg-isi-orange p-10 rounded-3xl text-white shadow-xl flex flex-col justify-center transform hover:scale-[1.02] transition-transform">
          <h3 className="text-3xl font-bold mb-4">{t.course_levels_title}</h3>
          <p className="opacity-95 leading-relaxed mb-6">{t.course_levels_desc}</p>
          <Link to="/contact" className="bg-white text-isi-orange px-6 py-3 rounded-xl font-bold text-center inline-block hover:bg-isi-purple hover:text-white transition-all shadow-md">Jetzt Anfragen</Link>
        </div>
        <div className="bg-isi-purple p-10 rounded-3xl text-white shadow-xl flex flex-col justify-center transform hover:scale-[1.02] transition-transform">
          <h3 className="text-3xl font-bold mb-4">Wochenendkurse</h3>
          <p className="opacity-95 leading-relaxed mb-6">Für alle, die unter der Woche keine Zeit haben. Kompakt und effektiv an Samstagen.</p>
          <Link to="/contact" className="bg-white text-isi-purple px-6 py-3 rounded-xl font-bold text-center inline-block hover:bg-isi-orange hover:text-white transition-all shadow-md">Details anfordern</Link>
        </div>
      </div>
    </div>
  </section>
);

const ExamsPage = ({ t }: { t: any }) => (
  <section className="pt-40 pb-24 bg-white dark:bg-slate-900 min-h-screen transition-colors">
    <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
      <div className="flex flex-col lg:flex-row gap-20 items-center">
        <div className="lg:w-1/2 animate-fade-in-left">
          <div className="bg-isi-purple/10 dark:bg-isi-purple/20 p-5 rounded-[40px] mb-8 inline-block shadow-inner">
            <i className="fas fa-certificate text-7xl text-isi-purple"></i>
          </div>
          <h1 className="text-5xl font-black mb-6 dark:text-white">{t.exams_page_title}</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
            {t.exams_page_intro}
          </p>
          <div className="space-y-6">
            <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-isi-purple transition-all shadow-sm">
              <h3 className="text-2xl font-bold mb-2 dark:text-white">{t.telc_c1_title}</h3>
              <p className="text-slate-500">{t.telc_c1_desc}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-isi-orange transition-all shadow-sm">
              <h3 className="text-2xl font-bold mb-2 dark:text-white">{t.telc_b2_title}</h3>
              <p className="text-slate-500">{t.telc_b2_desc}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-isi-purple transition-all shadow-sm">
              <h3 className="text-2xl font-bold mb-2 dark:text-white">{t.exam_prep_title}</h3>
              <p className="text-slate-500">{t.exam_prep_desc}</p>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2">
          <div className="relative group overflow-hidden rounded-[60px]">
            <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1470&auto=format&fit=crop" className="rounded-[60px] shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105" alt="Exam Room" />
            <div className="absolute -bottom-10 -left-10 bg-isi-orange text-white p-10 rounded-[40px] shadow-2xl transform rotate-2">
                <p className="text-sm font-bold uppercase tracking-widest mb-2">telc Termine</p>
                <p className="text-2xl font-black">Monatlich in Erlangen</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AboutPage = ({ t }: { t: any }) => (
  <section className="pt-40 pb-24 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
    <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-black mb-16 dark:text-white text-center tracking-tight animate-fade-in-down">{t.about_page_title}</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-center">
          <div className="space-y-8 text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            <p className="border-l-4 border-isi-orange pl-8 font-bold text-slate-900 dark:text-white">{t.about_page_text_1}</p>
            <p className="pl-8">{t.about_page_text_2}</p>
            <p className="pl-8">{t.about_page_text_3}</p>
          </div>
          <div className="bg-gradient-to-br from-isi-orange to-isi-orange/80 text-white p-16 rounded-[60px] shadow-2xl flex flex-col justify-center transform rotate-1 hover:rotate-0 transition-transform">
            <i className="fas fa-rocket text-5xl mb-8"></i>
            <h3 className="text-4xl font-black mb-6 tracking-tight">{t.mission_title}</h3>
            <p className="text-xl leading-relaxed opacity-95">{t.mission_text}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
            {[1,2,3,4].map(n => (
                <div key={n} className="aspect-square bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-md">
                    <img src={`https://picsum.photos/seed/isi-team-${n}/400/400`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Team" />
                </div>
            ))}
        </div>
      </div>
    </div>
  </section>
);

const ContactPage = ({ t }: { t: any }) => (
  <section className="pt-40 pb-24 bg-white dark:bg-slate-900 min-h-screen transition-colors">
    <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h1 className="text-5xl font-black mb-8 dark:text-white tracking-tight">{t.contact_page_title}</h1>
          <p className="text-2xl text-slate-600 dark:text-slate-400 mb-16 leading-relaxed">{t.contact_page_intro}</p>
          
          <div className="space-y-12">
            <div className="flex gap-8 group cursor-default">
              <div className="w-20 h-20 bg-isi-orange/10 rounded-3xl flex items-center justify-center text-isi-orange text-3xl group-hover:scale-110 transition-transform shadow-sm">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <h4 className="font-black text-2xl dark:text-white mb-2">ISI Erlangen</h4>
                <p className="text-xl text-slate-500">{t.footer_address}</p>
              </div>
            </div>
            <div className="flex gap-8 group cursor-default">
              <div className="w-20 h-20 bg-isi-purple/10 rounded-3xl flex items-center justify-center text-isi-purple text-3xl group-hover:scale-110 transition-transform shadow-sm">
                <i className="fas fa-phone-volume"></i>
              </div>
              <div>
                <h4 className="font-black text-2xl dark:text-white mb-2">Telefon</h4>
                <p className="text-xl text-slate-500">+49 9131 99 88 77</p>
              </div>
            </div>
            <div className="flex gap-8 group cursor-default">
              <div className="w-20 h-20 bg-isi-orange/10 rounded-3xl flex items-center justify-center text-isi-orange text-3xl group-hover:scale-110 transition-transform shadow-sm">
                <i className="fas fa-clock"></i>
              </div>
              <div>
                <h4 className="font-black text-2xl dark:text-white mb-2">{t.opening_hours_title}</h4>
                <p className="text-xl text-slate-500">{t.opening_hours_text}</p>
              </div>
            </div>
          </div>
        </div>
        
        <form className="bg-slate-50 dark:bg-slate-800 p-12 md:p-16 rounded-[60px] shadow-2xl space-y-8 border border-slate-100 dark:border-slate-700">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 pl-4">{t.contact_name}</label>
            <input type="text" placeholder="Vorname Nachname" className="w-full px-8 py-5 rounded-3xl bg-white dark:bg-slate-700 outline-none border-2 border-transparent focus:border-isi-orange transition-all dark:text-white shadow-sm" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 pl-4">{t.contact_email}</label>
            <input type="email" placeholder="beispiel@erlangen.de" className="w-full px-8 py-5 rounded-3xl bg-white dark:bg-slate-700 outline-none border-2 border-transparent focus:border-isi-purple transition-all dark:text-white shadow-sm" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 pl-4">{t.contact_subject}</label>
            <input type="text" placeholder={t.contact_subject} className="w-full px-8 py-5 rounded-3xl bg-white dark:bg-slate-700 outline-none border-2 border-transparent focus:border-isi-orange transition-all dark:text-white shadow-sm" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 pl-4">{t.contact_message}</label>
            <textarea rows={5} placeholder={t.contact_message} className="w-full px-8 py-5 rounded-3xl bg-white dark:bg-slate-700 outline-none border-2 border-transparent focus:border-isi-purple transition-all dark:text-white shadow-sm resize-none"></textarea>
          </div>
          <button type="button" className="w-full bg-isi-orange text-white py-6 rounded-3xl font-black text-xl shadow-2xl shadow-isi-orange/30 hover:bg-isi-purple transition-all transform hover:-translate-y-1 active:scale-95">
            {t.contact_send} <i className="fas fa-paper-plane ml-3"></i>
          </button>
        </form>
      </div>
    </div>
  </section>
);

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('de');
  const [darkMode, setDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <Navbar lang={lang} t={t} darkMode={darkMode} setDarkMode={setDarkMode} setLang={setLang} isScrolled={isScrolled} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage t={t} />} />
            <Route path="/courses" element={<CoursesPage t={t} />} />
            <Route path="/exams" element={<ExamsPage t={t} />} />
            <Route path="/about" element={<AboutPage t={t} />} />
            <Route path="/contact" element={<ContactPage t={t} />} />
          </Routes>
        </main>

        <footer className="bg-slate-950 text-slate-400 py-24 border-t border-slate-900 transition-colors">
          <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
              <div className="col-span-1 lg:col-span-1">
                <div className="flex items-center gap-3 mb-10 group">
                  <span className="text-4xl font-black text-isi-orange transition-transform group-hover:scale-105">ISI</span>
                  <LogoIcon size="h-12" />
                </div>
                <p className="text-base leading-relaxed mb-10 font-medium opacity-80 italic">
                  {t.footer_tagline}
                </p>
                <div className="flex space-x-5">
                  <a href="#" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-xl hover:bg-isi-orange hover:text-white transition-all shadow-lg"><i className="fab fa-facebook-f"></i></a>
                  <a href="#" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-xl hover:bg-isi-orange hover:text-white transition-all shadow-lg"><i className="fab fa-instagram"></i></a>
                  <a href="#" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-xl hover:bg-isi-orange hover:text-white transition-all shadow-lg"><i className="fab fa-linkedin-in"></i></a>
                </div>
              </div>
              <div>
                <h4 className="text-white font-black text-xl mb-10 uppercase tracking-widest">{t.footer_address}</h4>
                <ul className="space-y-6 text-base">
                  <li className="flex items-start gap-4"><i className="fas fa-map-marker-alt text-isi-orange mt-1"></i> Hauptstraße 1, 91054 Erlangen</li>
                  <li className="flex items-start gap-4"><i className="fas fa-phone text-isi-orange mt-1"></i> +49 9131 99 88 77</li>
                  <li className="flex items-start gap-4"><i className="fas fa-envelope text-isi-orange mt-1"></i> info@isi-erlangen.de</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-black text-xl mb-10 uppercase tracking-widest">{t.footer_links}</h4>
                <ul className="space-y-6 text-base">
                  <li><Link to="/courses" className="hover:text-isi-orange transition-all hover:pl-2">{t.nav_courses}</Link></li>
                  <li><Link to="/exams" className="hover:text-isi-orange transition-all hover:pl-2">{t.nav_exams}</Link></li>
                  <li><Link to="/about" className="hover:text-isi-orange transition-all hover:pl-2">{t.nav_about}</Link></li>
                  <li><Link to="/contact" className="hover:text-isi-orange transition-all hover:pl-2">{t.nav_contact}</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-black text-xl mb-10 uppercase tracking-widest">Rechtliches</h4>
                <ul className="space-y-6 text-base">
                  <li><a href="#" className="hover:text-white transition-all hover:pl-2">Impressum</a></li>
                  <li><a href="#" className="hover:text-white transition-all hover:pl-2">Datenschutz</a></li>
                  <li><a href="#" className="hover:text-white transition-all hover:pl-2">AGB</a></li>
                  <li><a href="#" className="hover:text-white transition-all hover:pl-2">Widerrufsbelehrung</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-12 border-t border-slate-900 text-center text-sm font-bold opacity-50">
              <p>&copy; {new Date().getFullYear()} ISI: Institut für Sprache und Integration GmbH. All rights reserved.</p>
            </div>
          </div>
        </footer>
        
        {/* Floating Mobile Contact */}
        <div className="fixed bottom-6 right-6 lg:hidden z-40">
            <Link to="/contact" className="w-16 h-16 bg-isi-orange text-white rounded-full flex items-center justify-center text-2xl shadow-2xl animate-pulse">
                <i className="fas fa-comment-dots"></i>
            </Link>
        </div>
      </div>
    </Router>
  );
};

export default App;
