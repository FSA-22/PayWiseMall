import { faqs } from '@/constants';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import { Minus, Plus } from 'lucide-react';

const Faq = () => {
  return (
    <section className="bg-primary-5 px-4 py-16" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-7xl space-y-4 lg:space-y-6">
        <header className="text-center">
          <h2 id="faq-heading" className="text-2xl font-bold text-white sm:text-display-sm">
            Frequently Asked Questions
          </h2>
        </header>

        <div className="mx-auto max-w-3xl">
          <Accordion
            type="single"
            collapsible
            className="space-y-4"
            role="region"
            aria-label="Frequently asked questions"
          >
            {faqs.map((faq, index) => {
              return (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="border-none rounded-none"
                >
                  <AccordionTrigger
                    className="w-full items-stretch gap-0 rounded-none p-0 hover:no-underline [&_[data-slot=accordion-trigger-icon]]:hidden"
                  >
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center bg-secondary-1 text-gray-900"
                      aria-hidden="true"
                    >
                      <Plus
                        className="h-5 w-5 text-gray-900 group-aria-expanded/accordion-trigger:hidden"
                      />
                      <Minus className="hidden h-5 w-5 text-gray-900 group-aria-expanded/accordion-trigger:block" />
                    </span>
                    <span className="flex min-h-12 flex-1 items-center bg-primary-2 px-5 py-3 text-left font-medium text-gray-900">
                      {faq.question}
                    </span>
                  </AccordionTrigger>

                  <AccordionContent className="ml-12 bg-primary-2 px-5 text-gray-900/80">
                    <p>{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Faq;
