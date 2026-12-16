import Image from 'next/image';
import { type RegionCode } from '@/data/regions';
import { AU_HOME_COPY } from '@/data/copy/au-home';
import { CA_HOME_COPY } from '@/data/copy/ca-home';
import { NZ_HOME_COPY } from '@/data/copy/nz-home';
import { US_HOME_COPY } from '@/data/copy/us-home';
import { IN_HOME_COPY } from '@/data/copy/in-home';
import { createFaqSchema } from '@/utils/schema';
import FaqList from './FaqList';
import './FAQ.css';

interface FAQProps {
  region?: RegionCode;
}

const defaultFaqData = [
  {
    question: 'How do online classes work?',
    answer:
      'Classes are conducted live via Zoom. Each session is interactive: your child will see the teacher and other students, ask questions in real time, and participate in interactive activities. All you need is a laptop and stable internet connection.',
  },
  {
    question: 'What if my child misses a class?',
    answer:
      'We offer make-up sessions for missed classes. Simply inform us in advance and we will reschedule at a convenient time.',
  },
  {
    question: 'Are your teachers qualified?',
    answer:
      'Yes, all our tutors are qualified educators with degrees in education and subject-specific expertise. They are handpicked and trained in our structured curriculum approach.',
  },
  {
    question: 'How many students per class?',
    answer:
      'Our group sessions have up to 4 students to ensure personalised attention. We also offer one-on-one sessions for a fully individualised experience.',
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      'Yes, you can cancel with 2 weeks\' notice. There are no long-term contracts or cancellation fees.',
  },
  {
    question: 'When are classes scheduled?',
    answer:
      'Classes are scheduled to suit local school timings, typically after school hours and on weekends. You can choose the time slots that work best for your family.',
  },
];

// Server component: picks the region's questions here so only those reach the
// browser; the accordion itself is the small FaqList client component.
export default function FAQ({ region = 'au' }: FAQProps = {}) {
  const currentRegion = region;
  const isAu = currentRegion === 'au';
  const isCa = currentRegion === 'ca';
  const isNz = currentRegion === 'nz';
  const isUs = currentRegion === 'us';
  const isIn = currentRegion === 'in';

  const faqs = isIn
    ? IN_HOME_COPY.faq.items
    : isUs
    ? US_HOME_COPY.faq.items
    : isNz
    ? NZ_HOME_COPY.faq.items
    : isCa
    ? CA_HOME_COPY.faq.items
    : isAu
    ? AU_HOME_COPY.faq.items
    : defaultFaqData;

  const eyebrow = isIn
    ? IN_HOME_COPY.faq.eyebrow
    : isUs
    ? US_HOME_COPY.faq.eyebrow
    : isNz
    ? NZ_HOME_COPY.faq.eyebrow
    : isCa
    ? CA_HOME_COPY.faq.eyebrow
    : isAu
    ? AU_HOME_COPY.faq.eyebrow
    : 'Got Questions?';

  const title = isIn
    ? IN_HOME_COPY.faq.title
    : isUs
    ? US_HOME_COPY.faq.title
    : isNz
    ? NZ_HOME_COPY.faq.title
    : isCa
    ? CA_HOME_COPY.faq.title
    : isAu
    ? AU_HOME_COPY.faq.title
    : 'Frequently Asked Questions';

  const intro = isIn
    ? IN_HOME_COPY.faq.intro
    : isUs
    ? US_HOME_COPY.faq.intro
    : isNz
    ? NZ_HOME_COPY.faq.intro
    : isCa
    ? CA_HOME_COPY.faq.intro
    : isAu
    ? AU_HOME_COPY.faq.intro
    : 'Find answers to common questions about our tutoring services.';

  const faqSchema = createFaqSchema(faqs);

  return (
    <section className="faq section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container">
        <div className="section-header section-header--center">
          <p className="section-header__label section-header__label--no-before">
            <Image src="/images/icons/circle_icon.webp" alt="" className="section-header__label-icon" width={20} height={20} />
            {eyebrow}
          </p>
          <h2 className="section-header__title">
            {title}
          </h2>
          <p className="section-header__subtitle">
            {intro}
          </p>
        </div>

        <FaqList items={faqs} />
      </div>
    </section>
  );
}
