import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { useLanguage } from '../language';
import { ADDRESS, FACEBOOK_URL, WHATSAPP_URL } from '../contactDetails';

const Footer = () => {
  const { language, t } = useLanguage();
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="/logos/local-board.png" alt="" width={400} height={400} className="w-14 h-14 flex-shrink-0 rounded-full" />
              <div>
                <h3 className="font-bold text-lg">{t('Regional Board of Youth Clubs')}</h3>
                <p className="text-navy-200">{t('Sri Jayewardenepura Kotte')}</p>
              </div>
            </div>
            <p className="text-navy-100 mb-4 max-w-md">
              {t('Empowering youth through sports, education, and community development. Building stronger communities through youth engagement and leadership.')}
            </p>
            <div className="flex space-x-4">
              <a href={FACEBOOK_URL} target="_blank" rel="noopener" aria-label="Facebook" className="text-navy-200 hover:text-brand-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label="WhatsApp" className="text-navy-200 hover:text-brand-400 transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="text-navy-200 hover:text-brand-400 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t('Quick Links')}</h4>
            <ul className="space-y-2">
              <li><a href="/clubs" className="text-navy-100 hover:text-white transition-colors">{t('Youth Clubs')}</a></li>
              <li><a href="/board" className="text-navy-100 hover:text-white transition-colors">{t('Our Regional Board')}</a></li>
              <li><a href="/leaderboard" className="text-navy-100 hover:text-white transition-colors">{t('Leaderboard')}</a></li>
              <li><a href="/results" className="text-navy-100 hover:text-white transition-colors">{t('Results')}</a></li>
              <li><a href="/events" className="text-navy-100 hover:text-white transition-colors">{t('Upcoming Events')}</a></li>
              <li><a href="/announcements" className="text-navy-100 hover:text-white transition-colors">{t('Announcements')}</a></li>
              <li><a href="/contact" className="text-navy-100 hover:text-white transition-colors">{t('Contact')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t('Contact Info')}</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand-400 mt-1 flex-shrink-0" />
                <p className="text-navy-100 text-sm">
                  {ADDRESS.map((line) => (
                    <span key={line} className="block">{t(line)}</span>
                  ))}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-400 flex-shrink-0" />
                <a href="tel:+94764718018" className="text-navy-100 hover:text-white transition-colors">+94 76 471 8018</a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-400 flex-shrink-0" />
                <p className="text-navy-100">info@rbyouthclubs.lk</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-700 mt-8 pt-8 text-center">
          <p className="text-navy-200">
            © {new Date().getFullYear()} {t('Regional Board of Youth Clubs')} - {t('Sri Jayewardenepura Kotte')}.{' '}
            {t('All rights reserved.')} {t('Developed by')}{language === 'si' && ':'} Kalana Anupama,{' '}
            <a
              href="https://www.codemuselk.live/"
              target="_blank"
              rel="noopener"
              className="underline hover:text-white transition-colors"
            >
              CODEMUSELK
            </a>
            .
          </p>
          <a href="/dashboard" className="inline-block mt-3 text-sm text-navy-200 underline hover:text-white transition-colors">
            {t('Admin login')}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;