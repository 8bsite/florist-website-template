/** standing: price list of three weekly subscriptions as table rows (demo: The Jar, The Mantel, The Lobby) */
export default function Standing() {
  return (
    <section id="standing" data-8b-section="standing" aria-labelledby="standing-title">
      <div className="so__head">
        <p className="m-text-3">Standing orders</p>
        <h2 id="standing-title" className="m-text-2" data-8b-motion="lift">The same evening, every week</h2>
        <p className="so__intro m-text">Pick a day, Tuesday or Friday, and a size. We choose from what came in that morning, so no two weeks look alike. Skip or pause any week with a text.</p>
      </div>
      <div className="so__cols m-text-3" aria-hidden="true">
        <span>Order</span>
        <span>What comes</span>
        <span>How often</span>
        <span>Price</span>
        <span />
      </div>
      <ul className="so__rows" data-8b-items=":scope > .so__row">
        <li className="so__row">
          <span className="so__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
          {" "}
          <h3 className="so__name m-text-4">The Jar</h3>
          <p className="so__what m-text">Twelve to fifteen stems of the week in one of our jars. Hand the jar back and we refill it.</p>
          <p className="m-text-8">Weekly or every other week</p>
          <p className="so__price">$45 a week</p>
          {" "}
          <a className="m-link" href="#contact">Start the Jar</a>
        </li>
        <li className="so__row">
          <span className="so__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
          {" "}
          <h3 className="so__name m-text-4">The Mantel</h3>
          <p className="so__what m-text">A full arrangement in a ceramic vessel, swapped for a new one on every visit. For a hall table, a mantel, a reception desk.</p>
          <p className="m-text-8">Weekly</p>
          <p className="so__price">$85 a week</p>
          {" "}
          <a className="m-link" href="#contact">Start the Mantel</a>
        </li>
        <li className="so__row">
          <span className="so__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
          {" "}
          <h3 className="so__name m-text-4">The Lobby</h3>
          <p className="so__what m-text">Large pieces for restaurants, offices and hotels, refreshed twice a week, vessels on loan and water topped up between visits.</p>
          <p className="m-text-8">Twice a week</p>
          <p className="so__price">From $240 a week</p>
          {" "}
          <a className="m-link" href="#contact">Ask about the Lobby</a>
        </li>
      </ul>
      <p className="so__foot m-text-8"><span className="so__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />Delivered between five and nine, like everything else, across eleven Savannah neighbourhoods; the islands on Fridays.</p>
    </section>
  );
}
