import type { CSSProperties } from 'react';
import OpeningSection from '@/components/ui/OpeningSection';

/** opening: first screen: width-filling brand wordmark, two taglines, two actions and a shop photo; then a dark statement screen (demo: "after five") (animation: scene:dusk) */
export default function Opening() {
  return (
    <OpeningSection id="opening" data-8b-section="opening" aria-label="Moth and Marigold">
      <div className="op__hold">
        <div className="op__top">
          <h1 className="op__mark m-text-7" style={{ '--len': "17" } as CSSProperties}>
            <span className="op__w op__w--1">
              <span className="op__word">Moth</span>
            </span>
            {" "}
            <span className="op__and">
              <span className="op__and-in m-text-6">and</span>
            </span>
            {" "}
            <span className="op__w op__w--2">
              <span className="op__word">Marigold</span>
            </span>
          </h1>
          <p className="op__tag op__tag--l m-text-4">Flowers, branches<br />&amp; late hours</p>
          <div className="op__right">
            <p className="op__tag op__tag--r m-text-4">Delivered at dusk,<br />five to nine</p>
            <div className="op__actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Order for tonight</span>
              </a>
              {" "}
              <a className="m-link" href="#events">Plan an event</a>
            </div>
          </div>
        </div>
        <figure className="op__photo">
          <div className="op__drift">
            <img srcSet="https://images.unsplash.com/photo-1696312870162-42250d337d2c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZsb3Jpc3QlMjBzdHVkaW8lMjBmbG93ZXJzJTIwdGFibGV8ZW58MXwwfHx8MTc5MTM4NDgwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1070&amp;q=60 1070w, https://images.unsplash.com/photo-1696312870162-42250d337d2c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZsb3Jpc3QlMjBzdHVkaW8lMjBmbG93ZXJzJTIwdGFibGV8ZW58MXwwfHx8MTc5MTM4NDgwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1380&amp;q=60 1380w" sizes="(max-width: 767px) 356px, 108vw" src="https://images.unsplash.com/photo-1696312870162-42250d337d2c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZsb3Jpc3QlMjBzdHVkaW8lMjBmbG93ZXJzJTIwdGFibGV8ZW58MXwwfHx8MTc5MTM4NDgwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1380&amp;q=60" width="1600" height="1067" alt="A tall arrangement of peach and blush dahlias in a white vase on a pink table, candles burning behind it" fetchPriority="high" />
          </div>
        </figure>
      </div>
      <div className="op__night">
        <p className="op__label m-text-3">The shop</p>
        <p className="op__statement m-text-4">Moth &amp; Marigold is a flower shop that keeps late hours. We cut, arrange and deliver after five, so the flowers reach your door when you do.</p>
        <p className="op__ribbon m-text-5" aria-hidden="true" style={{ '--len': "10" } as CSSProperties}>after five</p>
        <p className="op__close m-text-3">Grown within two hundred miles of Whitaker Street</p>
      </div>
    </OpeningSection>
  );
}
