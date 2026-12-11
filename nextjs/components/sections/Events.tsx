import type { CSSProperties } from 'react';

/** events: event services with prices and lead times, a button, and a board of six event photos (animation: scene:gather) */
export default function Events() {
  return (
    <section id="events" data-8b-section="events" aria-labelledby="events-title">
      <div className="ev__head">
        <div className="ev__title">
          <p className="m-text-3">Events</p>
          <h2 id="events-title" className="m-text-2" data-8b-motion="lift">Big flowers for long tables</h2>
        </div>
        <div className="ev__side">
          <p className="m-text">Weddings, dinners, openings and the occasional farewell done properly. We build on site in the afternoon, strike after the last guest, and compost what we carry away.</p>
          <ul className="ev__kinds" data-8b-items=":scope > li">
            <li>
              <span className="m-text-4">Weddings</span>
              <span className="m-text-8">from $4,500 · six months ahead</span>
            </li>
            <li>
              <span className="m-text-4">Dinners &amp; openings</span>
              <span className="m-text-8">from $1,200 · three weeks ahead</span>
            </li>
            <li>
              <span className="m-text-4">Arches &amp; installations</span>
              <span className="m-text-8">quoted after a site visit</span>
            </li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn__label">Plan an event</span>
          </a>
        </div>
      </div>
      <ul className="ev__board" data-8b-items=":scope > .ev__ph" data-8b-fixed="6">
        <li className="ev__ph" style={{ '--events-li-ev-ph-translate-5-from': "132.426%", '--events-li-ev-ph-translate-5-from-2': "-25.8%", '--events-li-ev-ph-rotate-5-from': "-11deg", '--events-li-ev-ph-translate-5-from-m': "45.054%", '--events-li-ev-ph-translate-5-from-2-m': "-8.199%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1631377058001-185f5f811bf2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Zmxvd2VyJTIwYXJjaCUyMGluc3RhbGxhdGlvbnxlbnwxfDF8fHwxNzkxMzg0ODQ4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" width="1067" height="1600" alt="A wooden arch covered in peach roses, white blooms and greenery in a garden" loading="lazy" />
        </li>
        <li className="ev__ph" style={{ '--events-li-ev-ph-translate-5-from': "44.142%", '--events-li-ev-ph-translate-5-from-2': "-8.143%", '--events-li-ev-ph-rotate-5-from': "7deg", '--events-li-ev-ph-translate-5-from-m': "-45.054%", '--events-li-ev-ph-translate-5-from-2-m': "28.265%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1761092315416-ed229b18e3d6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bG9uZyUyMGRpbm5lciUyMHRhYmxlJTIwZmxvd2Vyc3xlbnwxfDF8fHwxNzkxMzg0ODMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="1067" height="1600" alt="Guests along a long wooden table set with flowers and dishes in a timber hall" loading="lazy" />
        </li>
        <li className="ev__ph" style={{ '--events-li-ev-ph-translate-5-from': "-44.142%", '--events-li-ev-ph-translate-5-from-2': "-8.143%", '--events-li-ev-ph-rotate-5-from': "-5deg", '--events-li-ev-ph-translate-5-from-m': "-45.054%", '--events-li-ev-ph-translate-5-from-2-m': "-61.843%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1707432052387-b3d6f561429f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGFuZ2luZyUyMGZsb3dlciUyMGluc3RhbGxhdGlvbnxlbnwxfDF8fHwxNzkxMzg0ODU5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" width="1200" height="1600" alt="A ceiling hung with hundreds of pink, red and white flowers" loading="lazy" />
        </li>
        <li className="ev__ph" style={{ '--events-li-ev-ph-translate-5-from': "-132.426%", '--events-li-ev-ph-translate-5-from-2': "-25.8%", '--events-li-ev-ph-rotate-5-from': "9deg", '--events-li-ev-ph-translate-5-from-m': "-45.054%", '--events-li-ev-ph-translate-5-from-2-m': "-96.205%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1789057501246-48c11eb0b3f7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZsb3JhbCUyMGNlbnRlcnBpZWNlJTIwY2FuZGxlc3xlbnwxfDF8fHwxNzkxMzg0ODU4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" width="1067" height="1600" alt="An autumn table of dahlias, pumpkins, grapes and candles on dark linen" loading="lazy" />
        </li>
        <li className="ev__ph" style={{ '--events-li-ev-ph-translate-5-from': "44.142%", '--events-li-ev-ph-translate-5-from-2': "-96.427%", '--events-li-ev-ph-rotate-5-from': "-8deg", '--events-li-ev-ph-translate-5-from-m': "45.054%", '--events-li-ev-ph-translate-5-from-2-m': "-151.95%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1710587384835-0f3de33d8042?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d2VkZGluZyUyMGZsb3dlcnMlMjBhcnJhbmdlbWVudHxlbnwxfDF8fHwxNzkxMzg0ODMzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="1067" height="1600" alt="A tall run of anthuriums, poppies and roses along a table with a yellow cloth" loading="lazy" />
        </li>
        <li className="ev__ph" style={{ '--events-li-ev-ph-translate-5-from': "-44.142%", '--events-li-ev-ph-translate-5-from-2': "-96.427%", '--events-li-ev-ph-rotate-5-from': "4deg", '--events-li-ev-ph-translate-5-from-m': "45.054%", '--events-li-ev-ph-translate-5-from-2-m': "-242.058%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1774660811278-3a9710b375cd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bG9uZyUyMGRpbm5lciUyMHRhYmxlJTIwZmxvd2Vyc3xlbnwxfDF8fHwxNzkxMzg0ODMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" width="1067" height="1600" alt="Wedding guests raising their glasses along a long table on a stone terrace" loading="lazy" />
        </li>
      </ul>
    </section>
  );
}
