'use client';

import { useState, type FormEvent } from 'react';

/** The order form: submit checks the fields, shows the thank-you line and clears the form. */
export default function ContactForm() {
  const [done, setDone] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setDone(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct__form" action="#contact" method="post" onSubmit={onSubmit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone or email</span>
        <input className="m-field__input" name="contact" type="text" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">For which evening</span>
        <input className="m-field__input" name="date" type="date" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Budget</span>
        <select className="m-field__input" name="budget">
          <option>Around $60</option>
          <option>Around $90</option>
          <option>Around $150</option>
          <option>More, let's talk</option>
        </select>
      </label>
      {" "}
      <label className="m-field ct__wide">
        <span className="m-field__label">Who they're for, and why</span>
        <textarea className="m-field__input" name="note" rows={3} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send the order</span>
      </button>
      {" "}
      <p className="ct__done m-text" role="status" hidden={!done}>Thank you. We'll call before five to settle the flowers and the address.</p>
    </form>
  );
}
