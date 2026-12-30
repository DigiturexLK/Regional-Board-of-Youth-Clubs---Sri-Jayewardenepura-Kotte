import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Trophy, Medal, Users, Calendar, FileText, Image, PenLine, Award, UserRound } from 'lucide-react';
import { useLanguage } from '../language';

const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: null },
    { path: '/clubs', label: 'Youth Clubs', icon: Users },
    { path: '/board', label: 'Board', icon: UserRound },
    { path: '/leaderboard', label: 'Leaderboard', icon: Medal },
    { path: '/results', label: 'Results', icon: Trophy },
    { path: '/announcements', label: 'Announcements', icon: FileText },
    { path: '/events', label: 'Events', icon: Calendar },
    { path: '/gallery', label: 'Gallery', icon: Image },
    { path: '/blogs', label: 'Blogs', icon: PenLine },
    { path: '/e-badges', label: 'E-Badges', icon: Award },
  ];

  // Sinhala labels are longer, so the full menu needs a wider screen.
  const full = language === 'si'
    ? { menu: 'hidden 2xl:flex', item: 'px-1', button: '2xl:hidden', corner: 'ml-auto 2xl:absolute 2xl:right-4', space: 'hidden 2xl:block w-[4.75rem]' }
    : { menu: 'hidden xl:flex', item: 'px-1.5', button: 'xl:hidden', corner: 'ml-auto xl:absolute xl:right-4', space: 'hidden xl:block w-[4.4rem]' };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-brand-600 to-brand-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 min-[360px]:space-x-3 mr-2">
            <img src="/logos/local-board.png" alt="" width={400} height={400} className="w-10 h-10 min-[360px]:w-12 min-[360px]:h-12 flex-shrink-0 rounded-full" />
            <div className="text-white">
              <h1
                className={`font-bold whitespace-nowrap ${
                  language === 'si' ? 'text-sm min-[420px]:text-lg' : 'leading-tight text-base min-[360px]:text-lg'
                }`}
              >{t('Regional Board')}</h1>
              <p className="leading-tight text-[0.6875rem] min-[360px]:text-xs text-brand-100">{t('Youth Clubs - Sri Jayewardenepura Kotte')}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className={`${full.menu} space-x-0.5 ml-auto`}>
            {navItems.map((item) => {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`${full.item} py-2 rounded-md text-sm whitespace-nowrap font-medium transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-navy-900 text-white'
                      : 'text-white hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </div>

          {/* Next to the full menu, the language button moves to the corner of the page.
              This keeps its old space, so the links stay in place and never run under it. */}
          <div className={`${full.space} flex-shrink-0`} />
          <button
            type="button"
            lang={language === 'si' ? 'en' : 'si'}
            onClick={() => setLanguage(language === 'si' ? 'en' : 'si')}
            className={`${full.corner} flex-shrink-0 border border-white/60 text-white text-sm font-semibold rounded-md px-2 py-1 hover:bg-white/15 transition-colors`}
          >
            {language === 'si' ? 'English' : 'සිංහල'}
          </button>

          {/* Mobile menu button */}
          <div className={`${full.button} ml-1 -mr-2 flex items-center`}>
            <button
              type="button"
              aria-label={t(isOpen ? 'Close menu' : 'Open menu')}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white hover:text-brand-100 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          // The bar stays on screen, so on a phone held sideways the list has to scroll by itself.
          <div className={`${full.button} bg-brand-700 border-t border-brand-600 max-h-[calc(100vh-4rem)] supports-[height:100dvh]:max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain`}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 flex items-center space-x-2 ${
                      isActive(item.path)
                        ? 'bg-navy-900 text-white'
                        : 'text-white hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {Icon && <Icon size={18} />}
                    <span>{t(item.label)}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;