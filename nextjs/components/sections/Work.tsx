import type { CSSProperties } from 'react';

/** work: portfolio grid of six arrangements, each with a title and a place/month caption (animation: scene:drift) */
export default function Work() {
  return (
    <section id="work" data-8b-section="work" aria-labelledby="work-title">
      <header className="work__head">
        <p className="m-text-3">Arrangements</p>
        <h2 id="work-title" className="m-text-2" data-8b-motion="lift">Flowers that moved in</h2>
      </header>
      <p className="work__ribbon m-text-5" aria-hidden="true" data-8b-motion="ribbon" style={{ '--len': "14" } as CSSProperties}>rooms in bloom</p>
      <ul className="work__grid" data-8b-items=":scope > .work__item">
        <li className="work__item">
          <figure>
            <div className="work__ph">
              <img src="https://images.unsplash.com/photo-1648297346835-8a7f7dd44528?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bG9uZyUyMGRpbm5lciUyMHRhYmxlJTIwZmxvd2Vyc3xlbnwxfDF8fHwxNzkxMzg0ODMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1067" height="1600" alt="A long dark dinner table under hanging greenery, set with dahlias and purple cloth" loading="lazy" />
            </div>
            <figcaption>
              <span className="m-text-3">The Mercer dinner</span>
              <span className="m-text-8">Forty feet of table · Jones Street, September</span>
            </figcaption>
          </figure>
        </li>
        <li className="work__item">
          <figure>
            <div className="work__ph">
              <img src="https://images.unsplash.com/photo-1695659650981-a0afd184d6ad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZsb3dlcnMlMjB2YXNlJTIwa2l0Y2hlbnxlbnwxfDF8fHwxNzkxMzg0ODMyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1043" height="1600" alt="Jars of sunflowers and roses on a kitchen counter by a sunny window" loading="lazy" />
            </div>
            <figcaption>
              <span className="m-text-3">A kitchen in Ardsley Park</span>
              <span className="m-text-8">A standing order, every Friday since 2023</span>
            </figcaption>
          </figure>
        </li>
        <li className="work__item">
          <figure>
            <div className="work__ph">
              <img src="https://images.unsplash.com/photo-1708077809012-4740dd43bd53?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fHdlZGRpbmclMjBmbG93ZXJzJTIwYXJyYW5nZW1lbnR8ZW58MXwxfHx8MTc5MTM4NDgzM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1067" height="1600" alt="Bridal bouquets of pink roses and baby's breath laid along a wooden table" loading="lazy" />
            </div>
            <figcaption>
              <span className="m-text-3">The Collins wedding</span>
              <span className="m-text-8">Twelve bouquets tied with twine · Tybee Island, May</span>
            </figcaption>
          </figure>
        </li>
        <li className="work__item">
          <figure>
            <div className="work__ph">
              <img src="https://images.unsplash.com/photo-1765305596432-5fdc41b64d8e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aG90ZWwlMjBsb2JieSUyMGZsb3dlciUyMGFycmFuZ2VtZW50fGVufDF8MXx8fDE3OTEzODQ4MzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1200" height="1600" alt="A tall arrangement of orange orchids and lilies in white vases in a marble hotel lobby" loading="lazy" />
            </div>
            <figcaption>
              <span className="m-text-3">The Drayton lobby</span>
              <span className="m-text-8">Refreshed twice a week · Drayton Street, all year</span>
            </figcaption>
          </figure>
        </li>
        <li className="work__item">
          <figure>
            <div className="work__ph">
              <img src="https://images.unsplash.com/photo-1773005695205-6a5661e6b292?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZmxvcmFsJTIwY2VudGVycGllY2UlMjBjYW5kbGVzfGVufDF8MXx8fDE3OTEzODQ4NTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1067" height="1600" alt="Roses, eucalyptus and orange blooms around brass candlesticks on a white mantel" loading="lazy" />
            </div>
            <figcaption>
              <span className="m-text-3">A mantel for the holidays</span>
              <span className="m-text-8">Candles, roses and eucalyptus · Gordonston, December</span>
            </figcaption>
          </figure>
        </li>
        <li className="work__item">
          <figure>
            <div className="work__ph">
              <img src="https://images.unsplash.com/photo-1777711278114-9d1025f2ef24?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHdoaXRlJTIwZmxvd2VycyUyMGFycmFuZ2VtZW50fGVufDF8MXx8fDE3OTEzODQ4NjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1200" height="1600" alt="White lisianthus with a few pink tulips, close up" loading="lazy" />
            </div>
            <figcaption>
              <span className="m-text-3">In memory, white and green</span>
              <span className="m-text-8">Lisianthus and tulips · Isle of Hope, March</span>
            </figcaption>
          </figure>
        </li>
      </ul>
      {" "}
      <a data-8b-placeholder="social" className="m-rowlink" href="https://www.instagram.com/">
        <span className="m-rowlink__line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" />
        <span className="m-rowlink__label">See every arrangement</span>
        <span className="m-icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14">
            <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
      </a>
    </section>
  );
}
