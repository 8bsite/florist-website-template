import ContactForm from '@/components/ui/ContactForm';

/** contact: order form on a card over a shop photo, with address, hours, phone and email (animation: scene:card) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <figure className="ct__room">
        <img src="https://images.unsplash.com/photo-1782758205703-4dc92987e3c1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Zmxvd2VyJTIwc2hvcCUyMGludGVyaW9yJTIwYm91cXVldHN8ZW58MXwwfHx8MTc5MTM4NDgwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1460&amp;q=60" width="1600" height="1067" alt="Inside the flower shop: a glass vase of white narcissi on the counter, buckets and shelves behind" loading="lazy" />
      </figure>
      <div className="ct__card m-surface">
        <div className="ct__top">
          <p className="m-text-3">Order or ask</p>
          <h2 id="contact-title" className="m-text-2">Tell us who they're for</h2>
        </div>
        <ContactForm />
        <dl className="ct__info">
          <div>
            <dt className="m-text-3">The shop</dt>
            <dd className="m-text">418 Whitaker Street<br />Savannah, GA 31401</dd>
          </div>
          <div>
            <dt className="m-text-3">Open</dt>
            <dd className="m-text">Tuesday to Saturday<br />11 am to 9 pm</dd>
          </div>
          <div>
            <dt className="m-text-3">Call</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+19120000000">(912) 000-0000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-3">Write</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:orders@mothandmarigold.example">orders@mothandmarigold.example</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
