import type { CSSProperties } from 'react';

/** notes: journal or blog: one featured post beside a tall photo, two shorter posts (demo: "Dear Marigold" care column) (animation: scene:letter) */
export default function Notes() {
  return (
    <section id="notes" data-8b-section="notes" aria-labelledby="notes-title">
      <header className="nt__head">
        <p className="m-text-3">A care column, answered by hand</p>
        <h2 id="notes-title" className="m-text-2" data-8b-motion="lift">Dear Marigold</h2>
      </header>
      <p className="nt__ribbon m-text-5" aria-hidden="true" data-8b-motion="ribbon" style={{ '--len': "13" } as CSSProperties}>dear marigold</p>
      <article className="nt__feature">
        <div className="nt__frame">
          <img src="https://images.unsplash.com/photo-1782038522759-d4e76b087a8f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y3V0dGluZyUyMGZsb3dlciUyMHN0ZW1zfGVufDF8MXx8fDE3OTEzODQ4NjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" width="1067" height="1600" alt="A woman holding up a pale pink bouquet in a garden while trimming its stems with snips" loading="lazy" />
        </div>
        <div className="nt__letter m-surface">
          <p className="m-text-3">The letter of 3 October</p>
          <h3 className="nt__title m-text-2">Re-cut them, darling</h3>
          <p className="nt__q">“My dahlias droop by the third day, whatever I do. Is it me?” Wilting, in Thunderbolt.</p>
          <p className="nt__a m-text">Dear Wilting, it isn't you, it's the cut. A stem starts to seal itself within hours, and a sealed stem drinks nothing, however full the vase. Every morning take a finger's width off each stem, at a slant, with a sharp knife rather than scissors, which crush.</p>
          <p className="nt__a m-text">Then give them a clean vase and cool water, up to a third of the stem, no higher; dahlias rot where leaves sit under water. Keep them out of the sun and away from the fruit bowl, and they'll give you a week. Cut them half open next time, too. They finish opening at home, which is the best part.</p>
          <p className="nt__sign" aria-hidden="true">Marigold</p>
          {" "}
          <a data-8b-placeholder="email" className="m-rowlink" href="mailto:marigold@mothandmarigold.example">
            <span className="m-rowlink__line" aria-hidden="true" />
            <span className="m-rowlink__label">Write to Marigold</span>
            <span className="m-icon" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14">
                <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </a>
        </div>
      </article>
      <ul className="nt__more" data-8b-items=":scope > li">
        <li>
          <p className="m-text-3">19 September</p>
          <h3 className="m-text-4">The fridge is not your friend</h3>
          <p className="m-text">The fruit drawer breathes out a gas that ages a bouquet by days. Keep flowers cool, not cold, and well away from the apples.</p>
        </li>
        <li>
          <p className="m-text-3">5 September</p>
          <h3 className="m-text-4">Wash the vase, don't rinse it</h3>
          <p className="m-text">A film you cannot see feeds the bacteria that block a stem. Hot water, a drop of soap and a bottle brush, every time.</p>
        </li>
      </ul>
    </section>
  );
}
