import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterServices,
  filterCaseStudies,
  filterBlogPosts,
  validateEmail,
  validateContactSubmission,
} from './filters';
import type { BlogPost, CaseStudy, Service } from '../types';

const sampleServices: Service[] = [
  {
    id: 's1',
    code: '01',
    title: 'Strategic Planning',
    description: 'Growth architecture.',
    icon: 'target',
    features: ['Positioning'],
    category: 'Strategy',
    outcome: '+30% margin',
  },
  {
    id: 's2',
    code: '02',
    title: 'Cloud Systems',
    description: 'Platform modernization.',
    icon: 'cpu',
    features: ['Migration'],
    category: 'Technology',
    outcome: '-40% latency',
  },
];

const sampleStudies: CaseStudy[] = [
  {
    id: 'c1',
    title: 'Series B Scaling',
    client: 'InnovateTech',
    industry: 'Technology',
    timeframe: '18 Months',
    challenge: 'Bottlenecks',
    solution: 'Automation',
    results: ['300% growth'],
    image: '/images/editorial/case-tech-scaling.jpg',
    metrics: { revenue: '+300%', efficiency: '-40%', satisfaction: '95%' },
  },
  {
    id: 'c2',
    title: 'Plant Automation',
    client: 'Global Corp',
    industry: 'Manufacturing',
    timeframe: '12 Months',
    challenge: 'Downtime',
    solution: 'Telemetry',
    results: ['60% less downtime'],
    image: '/images/editorial/case-industrial-automation.jpg',
    metrics: { revenue: '+45%', efficiency: '-60%', satisfaction: '88%' },
  },
];

const samplePosts: BlogPost[] = [
  {
    id: 'p1',
    title: 'AI Governance',
    excerpt: 'Summary',
    content: ['Paragraph'],
    author: 'Michael Chen',
    authorRole: 'Partner',
    date: '2025-01-15',
    category: 'Technology',
    image: '/images/editorial/editorial-digital-atrium.jpg',
    readTime: '5 min read',
    keyTakeaways: ['Point 1'],
  },
];

test('filterServices returns all on All and filters by exact category', () => {
  assert.equal(filterServices(sampleServices, 'All').length, 2);
  assert.equal(filterServices(sampleServices, 'Strategy').length, 1);
  assert.equal(filterServices(sampleServices, 'Finance').length, 0);
});

test('filterCaseStudies matches industry case-insensitively', () => {
  assert.equal(filterCaseStudies(sampleStudies, 'All').length, 2);
  assert.equal(filterCaseStudies(sampleStudies, 'manufacturing').length, 1);
});

test('filterBlogPosts filters by category', () => {
  assert.equal(filterBlogPosts(samplePosts, 'Technology').length, 1);
  assert.equal(filterBlogPosts(samplePosts, 'Operations').length, 0);
});

test('validateEmail rejects empty and malformed emails', () => {
  assert.ok(validateEmail('') !== null);
  assert.ok(validateEmail('not-an-email') !== null);
  assert.equal(validateEmail('partner@zawaago.com'), null);
});

test('validateContactSubmission returns field errors on invalid input and passes on valid input', () => {
  const invalid = validateContactSubmission({
    name: 'A',
    email: 'bad',
    phone: 'abc',
    service: '',
    message: 'too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.service);
  assert.ok(invalid.errors.message);

  const valid = validateContactSubmission({
    name: 'Elena Rostova',
    email: 'elena@enterprise.io',
    phone: '+1 (415) 555-0192',
    service: 'Strategic Planning',
    message: 'We need an operational audit across our EMEA fulfillment hubs.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
