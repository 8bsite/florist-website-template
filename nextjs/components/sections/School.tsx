/** school: workshops: four dated classes with price and seats left, a booking button and one photo (demo: Thursday night school) */
export default function School() {
  return (
    <section id="school" data-8b-section="school" aria-labelledby="school-title">
      <div className="sc__body">
        <p className="m-text-3">Thursday night school</p>
        <h2 id="school-title" className="m-text-2" data-8b-motion="lift">Two hours at the bench after closing</h2>
        <p className="sc__lead m-text">Eight seats, our stems and snips, and a glass of something cold. You leave with what you made and the habit of re-cutting every stem.</p>
        <ul className="sc__classes" data-8b-items=":scope > .sc__class">
          <li className="sc__class">
            <span className="sc__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <time className="m-text-3" dateTime="2026-10-15">Thu 15 Oct</time>
            <span className="m-text-4">The hand-tied bouquet</span>
            <span className="m-text">$85 · 3 seats left</span>
          </li>
          <li className="sc__class">
            <span className="sc__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <time className="m-text-3" dateTime="2026-10-22">Thu 22 Oct</time>
            <span className="m-text-4">Branches and vines for autumn</span>
            <span className="m-text">$95 · 5 seats left</span>
          </li>
          <li className="sc__class">
            <span className="sc__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <time className="m-text-3" dateTime="2026-11-05">Thu 5 Nov</time>
            <span className="m-text-4">A table for eight</span>
            <span className="m-text">$110 · 8 seats left</span>
          </li>
          <li className="sc__class">
            <span className="sc__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <time className="m-text-3" dateTime="2026-11-19">Thu 19 Nov</time>
            <span className="m-text-4">A dried wreath for the door</span>
            <span className="m-text">$90 · 6 seats left</span>
          </li>
        </ul>
        {" "}
        <a className="m-btn-2" href="#contact">
          <span className="m-btn__label">Save a seat</span>
        </a>
      </div>
      <figure className="sc__ph" data-8b-motion="window" data-8b-enter="85%">
        <img src="https://images.unsplash.com/photo-1685990063912-7f7bb46d39bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZsb3dlciUyMGFycmFuZ2luZyUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTEzODQ4NjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1090&amp;q=60" width="1600" height="1067" alt="A group of people arranging flowers around a long table in a bright room" loading="lazy" />
      </figure>
    </section>
  );
}
