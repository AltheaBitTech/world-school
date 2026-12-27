import { useState } from 'react';
import { Calendar, Bell, Info, MapPin } from 'lucide-react';
import { awards, school } from '../data/school';

const Events = () => {
  const [filter, setFilter] = useState('All');

  const events = [
    ...awards.map((a, i) => ({ id: i + 1, title: a.title, category: a.category as string, date: a.date, place: a.place, desc: a.desc })),
    { id: awards.length + 1, title: "The World School Is Founded", category: "Milestone", date: String(school.founded), place: "Washim", desc: "The World School opens in Washim with pre-primary classes. It is the first of its kind school in Washim." }
  ];

  const categories = ['All', ...Array.from(new Set(events.map(e => e.category)))];

  const filteredEvents = filter === 'All'
    ? events
    : events.filter(e => e.category === filter);

  return (
    <div className="pt-32 md:pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4 mt-4">News & Milestones</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Awards, milestones and news from The World School, Washim.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Events Filter & List */}
          <div className="lg:col-span-8 space-y-8">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-200">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                    filter === cat
                      ? 'bg-brand-blue text-white border-brand-blue shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* List */}
            <div className="space-y-6">
              {filteredEvents.map(ev => (
                <div key={ev.id} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase bg-brand-red/10 text-brand-red px-3 py-1 rounded-full">
                      {ev.category}
                    </span>
                    <span className="text-xs text-slate-400 font-bold flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                      {ev.date}
                      <MapPin className="w-3.5 h-3.5 ml-3 mr-1 text-slate-400" />
                      {ev.place}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-slate-900 mb-2">{ev.title}</h3>
                  <p className="text-slate-605 text-xs sm:text-sm leading-relaxed">{ev.desc}</p>
                </div>
              ))}

              {filteredEvents.length === 0 && (
                <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                  <Info className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h4 className="font-bold text-slate-950">No events found</h4>
                  <p className="text-slate-400 text-xs mt-1">There are no updates listed under this category currently.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Notice Board Card */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
              <div className="flex items-center space-x-2 text-brand-blue mb-4">
                <Bell className="w-5 h-5 text-brand-red animate-swing" />
                <h4 className="font-display font-bold text-base text-slate-900">Stay Updated</h4>
              </div>
              <div className="space-y-4">
                <a href={school.socials.facebook} target="_blank" rel="noopener noreferrer" className="block bg-blue-50 border border-blue-100 p-4 rounded-xl text-xs text-slate-700 hover:bg-blue-100 transition-colors">
                  <span className="font-bold text-brand-blue block mb-1">Facebook</span>
                  School notices, event photos and announcements.
                </a>
                <a href={school.socials.instagram} target="_blank" rel="noopener noreferrer" className="block bg-amber-50 border border-amber-100 p-4 rounded-xl text-xs text-slate-700 hover:bg-amber-100 transition-colors">
                  <span className="font-bold text-amber-700 block mb-1">Instagram</span>
                  Photos and reels from everyday school life.
                </a>
                <a href={school.socials.youtube} target="_blank" rel="noopener noreferrer" className="block bg-rose-50 border border-rose-100 p-4 rounded-xl text-xs text-slate-700 hover:bg-rose-100 transition-colors">
                  <span className="font-bold text-brand-red block mb-1">YouTube</span>
                  Videos of our campus, celebrations and annual events.
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Events;
