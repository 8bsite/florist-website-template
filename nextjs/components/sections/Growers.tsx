import type { CSSProperties } from 'react';

/** growers: suppliers placed on a 0 to 200 mile scale by distance (demo: seven flower growers) (animation: scene:miles) */
export default function Growers() {
  return (
    <section id="growers" data-8b-section="growers" aria-labelledby="growers-title">
      <div className="gr__head">
        <p className="m-text-3">Growers</p>
        <h2 id="growers-title" className="m-text-2" data-8b-motion="lift">Grown within two hundred miles</h2>
        <p className="gr__intro m-text">Every bucket in the shop carries a grower's name and a distance. Nothing flies in; when a season ends in the fields, it ends on the bench too.</p>
      </div>
      <div className="gr__scale m-text-3" aria-hidden="true">
        <span>From Whitaker Street</span>
        <span className="gr__marks">
          <span>0</span>
          <span>50</span>
          <span>100</span>
          <span>150</span>
          <span>200 mi</span>
        </span>
      </div>
      <ol className="gr__rows" data-8b-items=":scope > .gr__row" data-8b-fixed="7">
        <li className="gr__row" style={{ '--mi': "0" } as CSSProperties}>
          <div className="gr__who">
            <h3 className="m-text-4">Our own beds</h3>
            <p className="m-text-8">Behind the shop · marigolds, zinnias, basil</p>
          </div>
          <div className="gr__track">
            <span className="gr__line" aria-hidden="true" />
            <span className="gr__pin m-text-3">
              <data value="0">0 mi</data>
            </span>
          </div>
        </li>
        <li className="gr__row" style={{ '--mi': "9" } as CSSProperties}>
          <div className="gr__who">
            <h3 className="m-text-4">Isle of Hope</h3>
            <p className="m-text-8">Foraged with permission · beautyberry, muscadine</p>
          </div>
          <div className="gr__track">
            <span className="gr__line" aria-hidden="true" />
            <span className="gr__pin m-text-3">
              <data value="9">9 mi</data>
            </span>
          </div>
        </li>
        <li className="gr__row" style={{ '--mi': "22" } as CSSProperties}>
          <div className="gr__who">
            <h3 className="m-text-4">Ogeechee Flower Co.</h3>
            <p className="m-text-8">Richmond Hill, Georgia · dahlias, cosmos</p>
          </div>
          <div className="gr__track">
            <span className="gr__line" aria-hidden="true" />
            <span className="gr__pin m-text-3">
              <data value="22">22 mi</data>
            </span>
          </div>
        </li>
        <li className="gr__row" style={{ '--mi': "38" } as CSSProperties}>
          <div className="gr__who">
            <h3 className="m-text-4">Bluff Road Farm</h3>
            <p className="m-text-8">Ridgeland, South Carolina · garden roses</p>
          </div>
          <div className="gr__track">
            <span className="gr__line" aria-hidden="true" />
            <span className="gr__pin m-text-3">
              <data value="38">38 mi</data>
            </span>
          </div>
        </li>
        <li className="gr__row" style={{ '--mi': "64" } as CSSProperties}>
          <div className="gr__who">
            <h3 className="m-text-4">Three Pines Growers</h3>
            <p className="m-text-8">Statesboro, Georgia · celosia, lisianthus</p>
          </div>
          <div className="gr__track">
            <span className="gr__line" aria-hidden="true" />
            <span className="gr__pin m-text-3">
              <data value="64">64 mi</data>
            </span>
          </div>
        </li>
        <li className="gr__row" style={{ '--mi': "128" } as CSSProperties}>
          <div className="gr__who">
            <h3 className="m-text-4">Sand Hill Nursery</h3>
            <p className="m-text-8">Aiken, South Carolina · eucalyptus, olive</p>
          </div>
          <div className="gr__track">
            <span className="gr__line" aria-hidden="true" />
            <span className="gr__pin m-text-3">
              <data value="128">128 mi</data>
            </span>
          </div>
        </li>
        <li className="gr__row" style={{ '--mi': "168" } as CSSProperties}>
          <div className="gr__who">
            <h3 className="m-text-4">Ocmulgee River Farm</h3>
            <p className="m-text-8">Macon, Georgia · sunflowers, May peonies</p>
          </div>
          <div className="gr__track">
            <span className="gr__line" aria-hidden="true" />
            <span className="gr__pin m-text-3">
              <data value="168">168 mi</data>
            </span>
          </div>
        </li>
      </ol>
    </section>
  );
}
