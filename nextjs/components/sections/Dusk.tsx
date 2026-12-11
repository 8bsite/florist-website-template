import type { CSSProperties } from 'react';

/** dusk: how delivery works: five hour panels (5 pm to 9 pm) on a horizontal track, each a shade darker (animation: scene:hours) */
export default function Dusk() {
  return (
    <section id="dusk" data-8b-section="dusk" aria-labelledby="dusk-title">
      <header className="dusk__head">
        <p className="m-text-3">Dusk delivery</p>
        <h2 id="dusk-title" className="m-text-2" data-8b-motion="lift">Cut at five, at your door by nine</h2>
        <p className="dusk__intro m-text">Order by three and tonight's flowers leave with the evening. They travel best after the heat of the day, and rest best overnight in a cool house.</p>
      </header>
      <div className="dusk__run">
        <div className="dusk__stage">
          <ol className="dusk__track" data-8b-items=":scope > .dusk__panel" data-8b-fixed="5">
            <li className="dusk__panel">
              <p className="dusk__hour m-text-7">5 pm</p>
              <div className="dusk__copy">
                <h3 className="m-text-4">The last cut</h3>
                <p className="m-text">Our growers cut in the cool of the evening, when stems hold the most water. By half past five the buckets are on Whitaker Street.</p>
              </div>
              <figure className="dusk__ph">
                <img src="https://images.unsplash.com/photo-1562915286-a0af273fb4ef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Zmxvd2VyJTIwZmFybSUyMGN1dHRpbmclMjBmbG93ZXJzJTIwZXZlbmluZ3xlbnwxfDB8fHwxNzkxMzg0ODQ0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=870&amp;q=60" width="1600" height="1067" alt="A field of purple flowers under a pink dusk sky, a line of trees on the horizon" loading="lazy" />
              </figure>
            </li>
            <li className="dusk__panel">
              <p className="dusk__hour m-text-7">6 pm</p>
              <div className="dusk__copy">
                <h3 className="m-text-4">On the bench</h3>
                <p className="m-text">One pair of hands makes each order, start to finish, wraps it in paper and writes the card in ink. Never cellophane, never foam.</p>
              </div>
              <figure className="dusk__ph">
                <img src="https://images.unsplash.com/photo-1554196259-e3c00b41a421?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZmxvcmlzdCUyMGFycmFuZ2luZyUyMGJvdXF1ZXQlMjBoYW5kc3xlbnwxfDB8fHwxNzkxMzg0ODQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1130&amp;q=60" width="1600" height="1068" alt="A florist's hands working a white rose into a mixed bouquet" loading="lazy" />
              </figure>
            </li>
            <li className="dusk__panel">
              <p className="dusk__hour m-text-7">7 pm</p>
              <div className="dusk__copy">
                <h3 className="m-text-4">The vans leave</h3>
                <p className="m-text">Two vans, eleven neighbourhoods, routes drawn that afternoon from the orders in hand. Midtown first, the islands last.</p>
              </div>
              <figure className="dusk__ph">
                <img src="https://images.unsplash.com/photo-1718568698631-c8e53cc1b18b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Zmxvd2VyJTIwc2hvcCUyMHdpbmRvd3xlbnwxfDB8fHwxNzkxMzg0ODYzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1120&amp;q=60" width="1600" height="1070" alt="A bouquet wrapped in brown paper beside a spool of twine" loading="lazy" />
              </figure>
            </li>
            <li className="dusk__panel">
              <p className="dusk__hour m-text-7">8 pm</p>
              <div className="dusk__copy">
                <h3 className="m-text-4">At your door</h3>
                <p className="m-text">We text ten minutes ahead. If nobody's home, the flowers wait in the shade with a jar of water, never on a hot step.</p>
              </div>
              <figure className="dusk__ph">
                <img src="https://images.unsplash.com/photo-1718568698244-259e96e1ec10?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Zmxvd2VyJTIwc2hvcCUyMHdpbmRvd3xlbnwxfDB8fHwxNzkxMzg0ODYzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1120&amp;q=60" width="1600" height="1070" alt="A woman holding a bouquet of pink anthuriums and white roses" loading="lazy" />
              </figure>
            </li>
            <li className="dusk__panel">
              <p className="dusk__hour m-text-7">9 pm</p>
              <div className="dusk__copy">
                <h3 className="m-text-4">Open by morning</h3>
                <p className="m-text">Overnight in a cool house the flowers drink, settle and open. That is the whole idea: they look their best at breakfast.</p>
                <p className="dusk__night m-text-5" aria-hidden="true" style={{ '--len': "9" } as CSSProperties}>goodnight</p>
              </div>
              <figure className="dusk__ph">
                <img src="https://images.unsplash.com/photo-1774494292742-f0c75b40d5aa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Zmxvd2VycyUyMHZhc2UlMjBuaWdodCUyMGxhbXB8ZW58MXwwfHx8MTc5MTM4NDg0N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1130&amp;q=60" width="1600" height="1067" alt="Pink orchids in a vase beside a lit table lamp in a dark room" loading="lazy" />
              </figure>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
