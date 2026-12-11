/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq__head">
        <p className="m-text-3">Questions</p>
        <h2 id="faq-title" className="m-text-2" data-8b-motion="lift">Before you order</h2>
        <p className="m-text">Anything else, call the shop. A person answers, usually the one holding the snips.</p>
      </div>
      <div className="fq__list" data-8b-items=":scope > .fq__item">
        <details className="fq__item">
          <summary>
            <span className="fq__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <span className="m-text-4">How late can I order for tonight?</span>
            <span className="fq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Until three in the afternoon, Tuesday to Saturday. After that, call the shop: if a van has room, we'll say so.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="fq__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <span className="m-text-4">Where do you deliver?</span>
            <span className="fq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Eleven neighbourhoods, from the Historic District to Ardsley Park, Thunderbolt and the Southside, and Tybee and the islands on Fridays. Delivery is $12, free on standing orders.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="fq__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <span className="m-text-4">Can I choose the flowers?</span>
            <span className="fq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Give us a colour, a mood and a size and we'll choose from the bench. If you want something particular, ask, and we'll tell you honestly whether the fields have it this week.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="fq__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <span className="m-text-4">How long will they last?</span>
            <span className="fq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Five to ten days, depending on the stems. Every order comes with a care card: re-cut and change the water every second day.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="fq__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <span className="m-text-4">How far ahead should we book a wedding?</span>
            <span className="fq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Six months for April to June and October, three months otherwise. We take two weddings a weekend at most, so each gets the whole team.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="fq__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <span className="m-text-4">Can I collect from the shop instead?</span>
            <span className="fq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes, any time from eleven to nine. Collection orders are ready an hour after you place them.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="fq__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <span className="m-text-4">Do you use floral foam?</span>
            <span className="fq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Never. We build on chicken wire, pin frogs and moss, and reuse or compost all of it.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="fq__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
            <span className="m-text-4">Do you send sympathy flowers?</span>
            <span className="fq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes, quietly and the same day. Call the shop and we'll deliver to a home, a chapel or a funeral home before the evening.</p>
        </details>
      </div>
    </section>
  );
}
