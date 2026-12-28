import { useState } from 'react';
import { Calendar, Users } from 'lucide-react';
import { CALENDAR_EVENTS, CALENDAR_YEAR, eventDate, monthName, type CalendarEvent } from '../calendar';

const COLORS: Record<CalendarEvent['category'], string> = {
  Training: 'bg-purple-100 text-purple-800 border-purple-200',
  Cultural: 'bg-pink-100 text-pink-800 border-pink-200',
  Religious: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Sports: 'bg-navy-100 text-navy-800 border-navy-200',
  Awards: 'bg-green-100 text-green-800 border-green-200',
};

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

const Events = () => {
  const [view, setView] = useState<'calendar' | 'list'>('calendar');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Events Calendar {CALENDAR_YEAR}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Organized by the Regional Board of Youth Clubs, Sri Jayewardenepura Kotte. Exact dates and places will be
            announced later.
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-8">
          {(['calendar', 'list'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              aria-pressed={view === v}
              className={`px-4 py-2 rounded-lg transition-colors ${
                view === v ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {v === 'calendar' ? 'Calendar View' : 'List View'}
            </button>
          ))}
        </div>

        {view === 'calendar' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MONTHS.map((month) => {
              const events = CALENDAR_EVENTS.filter((e) => e.month === month);
              return (
                <section
                  key={month}
                  className={`bg-white rounded-lg shadow-md overflow-hidden sm:min-h-[11rem] ${events.length ? '' : 'hidden sm:block'}`}
                >
                  <h2 className={`px-4 py-2 font-semibold ${events.length ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {monthName(month)}
                  </h2>
                  {events.map((event) => (
                    <div key={event.title} className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${COLORS[event.category]}`}>
                        {event.category}
                      </span>
                      <h3 className="font-bold text-gray-900 mt-3">{event.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{event.when ?? 'Date to be announced'}</p>
                    </div>
                  ))}
                </section>
              );
            })}
          </div>
        ) : (
          <div className="space-y-6">
            {CALENDAR_EVENTS.map((event) => (
              <article key={event.title} className="bg-white rounded-lg shadow-md p-6">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${COLORS[event.category]}`}>
                  {event.category}
                </span>
                <h2 className="text-2xl font-bold text-gray-900 mt-3 mb-2">{event.title}</h2>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-8 text-gray-700">
                  <span className="flex items-center gap-3">
                    <Calendar size={18} className="text-brand-600 flex-shrink-0" />
                    {eventDate(event)}
                  </span>
                  <span className="flex items-center gap-3">
                    <Users size={18} className="text-brand-600 flex-shrink-0" />
                    Regional Board of Youth Clubs
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
