import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const faqData = [
  {
    question: 'What is Lorem Ipsum?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    question: 'How do I book a service?',
    answer: 'You can book a service directly through our website or mobile app.',
  },
];

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4 text-white">
      <h1 className="text-2xl font-bold mb-6">Frequently Asked Questions</h1>

      <div className="space-y-4">
        {faqData.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className="rounded-md bg-[#1f2937] border border-gray-700">
              <button
                onClick={() => toggleAccordion(index)}
                className="flex justify-between items-center w-full p-4 text-lg font-medium text-white"
              >
                {faq.question}
                <ChevronDown
                  className={`ml-2 transform transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  size={20}
                />
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden px-4 pb-4 text-sm text-gray-300 ${
                  isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                }`}
                style={{ transitionProperty: 'max-height, opacity' }}
              >
                <p className="break-words leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQs;
