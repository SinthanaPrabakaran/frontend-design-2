const LOCATIONS = [
  { coord: "51.5074° N", city: "London, UK", venue: "St. Jude's Cathedral Hall" },
  { coord: "34.0522° N", city: "Los Angeles, USA", venue: "The Word Collective Space" },
  { coord: "-1.2921° S", city: "Nairobi, Kenya", venue: "Zion Training Complex" },
  { coord: "1.3521° N", city: "Singapore", venue: "Heritage Bible Institute" },
  { coord: "6.5244° N", city: "Lagos, Nigeria", venue: "Word-Life Africa Hub" },
  { coord: "28.6139° N", city: "New Delhi, India", venue: "Timothy House" },
  { coord: "-33.8688° S", city: "Sydney, Australia", venue: "Pacific Discipleship Centre" },
  { coord: "40.7128° N", city: "New York, USA", venue: "The Upper Room" },
];

export function LocationsAtlas() {
  return (
    <section id="locations" className="bg-ink text-parchment py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
            Training <br />
            <span className="italic text-gold">Grounds</span>
          </h2>
          <p className="font-mono text-[10px] uppercase opacity-60 tracking-[0.2em] md:max-w-xs md:text-right">
            Global P&amp;T Network — Eight centers across four continents,
            united by one Word.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-parchment/20 border border-parchment/20">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.city}
              className="bg-ink p-8 hover:bg-burgundy/30 transition-colors duration-500 group min-h-[180px]"
            >
              <span className="font-mono text-[10px] text-gold mb-3 block">
                {loc.coord}
              </span>
              <h4 className="text-xl mb-4 group-hover:italic font-display">
                {loc.city}
              </h4>
              <p className="text-sm opacity-60 font-sans">{loc.venue}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
