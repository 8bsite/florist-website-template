/** season: this week's stock: six items with source, distance and price, beside one held photo frame (demo: flower stems) (animation: scene:bench) */
export default function Season() {
  return (
    <section id="season" data-8b-section="season" aria-labelledby="season-title">
      <header className="bench__head">
        <p className="m-text-3">On the bench this week</p>
        <h2 id="season-title" className="m-text-2" data-8b-motion="lift">What the fields sent</h2>
        <p className="bench__intro m-text">Every Tuesday the growers' trucks pull up on Whitaker Street. This is what came in, sold by the stem, by the armful, or folded into tonight's bouquets.</p>
      </header>
      <div className="bench__frame">
        <div className="bench__deck" data-8b-items=":scope > .bench__ph" data-8b-fixed="6">
          <figure className="bench__ph">
            <img src="https://images.unsplash.com/photo-1658508466322-26c003f52e41?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZGFobGlhJTIwZmxvd2VyJTIwcGVhY2h8ZW58MXwxfHx8MTc5MTM4NDgyOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1200" height="1600" alt="A single blush-pink dinner-plate dahlia with its green leaves" loading="lazy" />
          </figure>
          <figure className="bench__ph">
            <img src="https://images.unsplash.com/photo-1726000139334-8490bf247b9d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bWFyaWdvbGQlMjBmbG93ZXJzJTIwb3JhbmdlfGVufDF8MXx8fDE3OTEzODQ4MDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" width="900" height="1600" alt="A cluster of rust and orange French marigolds among feathery leaves" loading="lazy" />
          </figure>
          <figure className="bench__ph">
            <img src="https://images.unsplash.com/photo-1786124361484-ab03576a1bde?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2Vsb3NpYSUyMGZsb3dlcnxlbnwxfDF8fHwxNzkxMzg0ODA1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" width="1067" height="1600" alt="Magenta celosia plumes against soft green" loading="lazy" />
          </figure>
          <figure className="bench__ph">
            <img src="https://images.unsplash.com/photo-1700488564938-485f47baddf3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmVhdXR5YmVycnklMjBwdXJwbGUlMjBiZXJyaWVzfGVufDF8MXx8fDE3OTEzODQ4MDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" width="900" height="1600" alt="Violet beautyberry clusters along bare twigs" loading="lazy" />
          </figure>
          <figure className="bench__ph">
            <img src="https://images.unsplash.com/photo-1654114195915-dcb8732f51af?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjV8fGdhcmRlbiUyMHJvc2VzJTIwYm91cXVldHxlbnwxfDF8fHwxNzkxMzg0ODI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" width="1067" height="1600" alt="An old pink garden rose and its buds on a dark ground" loading="lazy" />
          </figure>
          <figure className="bench__ph">
            <img src="https://images.unsplash.com/photo-1602664986060-f673c37b66b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JhcGUlMjB2aW5lJTIwbGVhdmVzJTIwYXV0dW1ufGVufDF8MXx8fDE3OTEzODQ4MzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" width="1064" height="1600" alt="Vine leaves turning from green to crimson and pink" loading="lazy" />
          </figure>
        </div>
      </div>
      <ol className="bench__rows" data-8b-items=":scope > .bench__row">
        <li className="bench__row">
          <h3 className="bench__name m-text-4">Café au Lait dahlias</h3>
          <p className="m-text-8">Ogeechee Flower Co., Richmond Hill · <data value="22">22 miles</data> · $6 a stem</p>
          <p className="bench__note m-text">Dinner-plate heads the colour of milky coffee. They open fully overnight, so we cut them half shut.</p>
        </li>
        <li className="bench__row">
          <h3 className="bench__name m-text-4">French marigolds</h3>
          <p className="m-text-8">Our own beds, behind the shop · <data value="0">0 miles</data> · $3 a stem</p>
          <p className="bench__note m-text">The namesake. Rust and saffron, a smell like tomato leaves, and two weeks in a jar without complaint.</p>
        </li>
        <li className="bench__row">
          <h3 className="bench__name m-text-4">Bombay celosia</h3>
          <p className="m-text-8">Three Pines Growers, Statesboro · <data value="64">64 miles</data> · $5 a stem</p>
          <p className="bench__note m-text">Velvet plumes in magenta. They dry where they stand and stay bright until spring.</p>
        </li>
        <li className="bench__row">
          <h3 className="bench__name m-text-4">American beautyberry</h3>
          <p className="m-text-8">Foraged on the Isle of Hope · <data value="9">9 miles</data> · $8 a branch</p>
          <p className="bench__note m-text">Violet berries in tight clusters along the stem. Strip the leaves and they read like strung beads.</p>
        </li>
        <li className="bench__row">
          <h3 className="bench__name m-text-4">Old pink garden roses</h3>
          <p className="m-text-8">Bluff Road Farm, Ridgeland · <data value="38">38 miles</data> · $7 a stem</p>
          <p className="bench__note m-text">Cupped, many-petalled and heavy-headed, with a scent that reaches the end of a hallway.</p>
        </li>
        <li className="bench__row">
          <h3 className="bench__name m-text-4">Muscadine vine, turning</h3>
          <p className="m-text-8">Foraged on the Isle of Hope · <data value="9">9 miles</data> · $6 a length</p>
          <p className="bench__note m-text">The last of the wild grape, leaves going from green to crimson. For a mantel or the length of a table.</p>
        </li>
      </ol>
      {" "}
      <a className="bench__more m-rowlink" href="#contact">
        <span className="m-rowlink__line" aria-hidden="true" />
        <span className="m-rowlink__label">Build a bouquet from the bench</span>
        <span className="m-icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14">
            <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
      </a>
    </section>
  );
}
