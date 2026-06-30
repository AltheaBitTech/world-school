import { useState } from 'react';
import { Calendar, Bell, Info } from 'lucide-react';

const Events = () => {
  const [filter, setFilter] = useState('All');

  const events = [
    { id: 1, title: "Parent-Teacher Consultation Meet", category: "Meeting", date: "July 04, 2026", time: "08:30 AM - 01:30 PM", desc: "Detailed discussion regarding student academic progress, unit test sheets feedback, and behavior logs. Individual schedules provided in school diary." },
    { id: 2, title: "STEM Robotics & Coding Exhibition", category: "Competition", date: "July 15, 2026", time: "09:00 AM - 02:00 PM", desc: "Inter-school robotics presentation. Senior grades display line followers and Arduino sensors models. Parents cordially invited to visit panels." },
    { id: 3, title: "Independence Day Festivities", category: "Celebration", date: "Aug 15, 2026", time: "07:30 AM - 10:30 AM", desc: "Flag hoisting ceremony, patriotic march-past, and inter-house patriotic choral singing performance. Attendance is mandatory." },
    { id: 4, title: "Periodic Assessment-I Examination", category: "Exams", date: "Aug 22, 2026", time: "School Hours", desc: "Periodic assessment examinations start for Grade I to X. Review syllabus leaflets shared in student portals. Grade cards released by mid-September." },
    { id: 5, title: "Art & Calligraphy Innovation Workshop", category: "Workshop", date: "Sep 05, 2026", time: "10:30 AM - 01:00 PM", desc: "Teachers day special creative workshop focusing on handwriting aesthetics, acrylic blends, and greeting layout styling." },
    { id: 6, title: "Mid-Term Autumn Holiday Notice", category: "Holiday", date: "Oct 12, 2026", time: "All Day", desc: "School closes for autumn vacation from Oct 12 to Oct 22. Core homework worksheets sent to parent emails. Classes resume on Oct 23." }
  ];

  const categories = ['All', 'Meeting', 'Competition', 'Celebration', 'Exams', 'Workshop', 'Holiday'];

  const filteredEvents = filter === 'All'
    ? events
    : events.filter(e => e.category === filter);

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4 mt-4">News & School Events</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Keep track of term dates, examination timelines, workshops, and school notices.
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
                      {ev.date} • {ev.time}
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
                <h4 className="font-display font-bold text-base text-slate-900">Urgent Notice Board</h4>
              </div>
              <div className="space-y-4">
                <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl text-xs text-slate-700">
                  <span className="font-bold text-brand-red block mb-1">Admissions Closing Soon</span>
                  Only limited classroom vacancies remain for Pre-primary, Grade IV, and Grade VII. Apply today to secure a seat.
                </div>
                <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-xs text-slate-700">
                  <span className="font-bold text-brand-blue block mb-1">School Uniform Compliance</span>
                  Parents are requested to ensure students wear uniform patterns as detailed in the diary log starting July 1st.
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Events;
