/**
 * Copy for the product hub and the two product-line pages.
 * Keyword targets (natural use): PET bottles, PET plastic bottles, PET bottle supplier, PET bottle sizes,
 * 500ml / 1 liter PET bottle, PET juice bottles, PET bottle preform, PET preform manufacturers in Pakistan,
 * neck finish, preform weight, PET bottles wholesale/bulk.
 */
import type { Faq } from './home';
import { ROUTES } from './routes';

export const PRODUCT_DATES = { published: '2026-12-08', modified: '2026-12-08' };

export const PRODUCTS_HUB = {
  meta: {
    title: 'PET Bottles & PET Preforms — Product Range',
    description:
      'Explore EcoPack’s PET packaging: PET bottles from 240 ml to 12 L and PET preforms in a range of weights and neck finishes. Bulk supply in Pakistan and export.',
  },
  eyebrow: 'Products',
  title: 'PET bottles and PET preforms',
  intro:
    'Two product lines, one manufacturing partner. Buy finished PET bottles ready for your filling line, or PET preforms to blow on your own equipment — both made to consistent, food-grade standards.',
  choose: {
    title: 'Bottles or preforms — which is right for you?',
    rows: [
      { label: 'You have blow-moulding machines', bottles: false, preforms: true },
      { label: 'You want packaging ready to fill', bottles: true, preforms: false },
      { label: 'Lowest transport and storage cost', bottles: false, preforms: true },
      { label: 'No capital equipment needed', bottles: true, preforms: false },
    ],
  },
  custom: {
    title: 'Can’t see the format you need?',
    body: 'Our range covers the most common capacities and neck finishes. If your product needs something different, tell us your requirements and our technical team will discuss the options.',
    cta: { label: 'Discuss your requirements', href: ROUTES.quote },
  },
};

export const BOTTLES_PAGE = {
  meta: {
    title: 'PET Bottles — 240 ml to 12 L, Bulk Supply',
    description:
      'PET plastic bottles from 240 ml to 12 L for water, carbonated drinks, juice and edible oil. Filter by capacity and application, view specs and request a quote.',
  },
  eyebrow: 'PET bottles',
  title: 'PET bottles for water, drinks, juice and oil',
  intro:
    'Clear, food-grade PET plastic bottles from 240 ml up to 12 litres, delivered ready for your filling line. Filter by capacity and application, compare specifications and request a quote for bulk supply.',
  faqs: [
    {
      question: 'What PET bottle sizes are available?',
      answer:
        'Our PET bottles range from about 240 ml up to 12 litres — including popular 500 ml, 1 litre and 1.5 litre formats for water, carbonated drinks, juice and edible oil. If you need a size that is not listed, include it in your quote request.',
    },
    {
      question: 'What is the minimum order quantity for PET bottles?',
      answer:
        'Minimum quantities depend on the bottle, colour and whether any changes to the standard design are required. Share your estimated monthly volume in a quote request and our sales team will confirm what is possible.',
    },
    {
      question: 'Are your PET bottles food-grade?',
      answer:
        'Our bottles are made from PET resin for food and beverage packaging. Tell us your product and market in your enquiry and our quality team will confirm the documentation available for your application.',
    },
  ] satisfies Faq[],
};

export const PREFORMS_PAGE = {
  meta: {
    title: 'PET Preforms — Weights, Neck Finishes & Specs',
    description:
      'PET preforms for CSD, water, juice, squash, edible oil and pharma bottles. Choose by application, neck finish and weight. PET preform manufacturer in Pakistan.',
  },
  eyebrow: 'PET preforms',
  title: 'PET preforms by application, neck finish and weight',
  intro:
    'Injection-moulded PET bottle preforms for producers who blow their own bottles. Start with your application, narrow down by neck finish, then compare preform weights and the bottle sizes each one suits.',
  steps: ['Choose your application', 'Pick a neck finish', 'Compare matching preforms', 'Request a quote'],
  faqs: [
    {
      question: 'How do I choose the right preform weight?',
      answer:
        'Preform weight depends on the bottle size, the product and how strong the bottle must be. Carbonated drinks need heavier preforms than still water of the same size. Tell us your bottle size, product and blowing equipment and we will recommend a weight.',
    },
    {
      question: 'What neck finishes do you offer?',
      answer:
        'Our preforms cover common neck finishes including 28 mm PCO 1881 and PCO 1810, the lightweight 30/25 short neck for water, 38 mm necks for juices and oil, and wider necks for large containers. The neck must match your closure, so share your cap specification if you have one.',
    },
    {
      question: 'Why buy preforms instead of bottles?',
      answer:
        'Preforms are compact, so many more fit on a truck than finished bottles. If you have blow-moulding machines, buying preforms and blowing bottles in-house usually lowers transport and storage costs.',
    },
  ] satisfies Faq[],
};

export const SAMPLE_NOTICE =
  'Sample catalogue: these specifications are placeholders to demonstrate the catalogue and will be replaced with EcoPack’s verified product data.';
