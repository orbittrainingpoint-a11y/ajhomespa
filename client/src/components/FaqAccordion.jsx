import { useState } from 'react';
import { Icon } from './Icon.jsx';

export function FaqAccordion({ faqs }) {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <div key={faq.id} className={`faq-item hairline rounded-2xl bg-white overflow-hidden ${activeId === faq.id ? 'active' : ''}`}>
          <button
            className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
            onClick={() => setActiveId((id) => (id === faq.id ? null : faq.id))}
          >
            <span className="text-sm font-semibold text-ink">{faq.question}</span>
            <span className="faq-toggle shrink-0 text-stone transition-transform duration-300">
              <Icon name="plus" className="w-4 h-4" />
            </span>
          </button>
          <div className="faq-answer px-5">
            <p className="text-sm text-stone leading-relaxed pb-4">{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
