import type { Automation } from '~/types';

/** Built by the owner in Zapier. The steps follow the owner's own workflows. */
export const automations: Automation[] = [
  {
    title: 'Google review replies',
    technologies: ['Zapier', 'ChatGPT (OpenAI)', 'Google Business Profile'],
    diagram: {
      title: 'Google review replies',
      description:
        'A new review on Google Business Profile starts the workflow. A filter decides whether it continues, ChatGPT writes a reply, and after a delay the reply is posted to the review.',
      nodes: [
        {
          id: 'review',
          label: 'New review',
          detail: 'Google Business',
          col: 0,
          row: 0,
          kind: 'external',
        },
        { id: 'filter', label: 'Filter', detail: 'checks conditions', col: 1, row: 0 },
        { id: 'ai', label: 'ChatGPT', detail: 'writes a reply', col: 2, row: 0 },
        { id: 'delay', label: 'Delay', detail: 'waits before posting', col: 2, row: 1 },
        {
          id: 'reply',
          label: 'Create reply',
          detail: 'Google Business',
          col: 1,
          row: 1,
          kind: 'external',
        },
      ],
      edges: [
        { from: 'review', to: 'filter' },
        { from: 'filter', to: 'ai', label: 'passes' },
        { from: 'ai', to: 'delay' },
        { from: 'delay', to: 'reply' },
      ],
    },
  },
  {
    title: 'Payment requests',
    technologies: ['Zapier', 'Google Sheets', 'Webhooks'],
    diagram: {
      title: 'Payment requests',
      description:
        'A new row in Google Sheets starts the workflow and is split into salary or other payments. Each path waits, sends a webhook request, then finds the row in the sheet and updates it.',
      nodes: [
        {
          id: 'row',
          label: 'New sheet row',
          detail: 'Google Sheets',
          col: 0,
          row: 0,
          kind: 'external',
        },
        { id: 'split', label: 'Split by type', detail: 'salary or other', col: 1, row: 0 },
        { id: 'delay', label: 'Delay', detail: 'waits', col: 2, row: 0 },
        { id: 'request', label: 'Webhook request', detail: 'custom request', col: 2, row: 1 },
        {
          id: 'update',
          label: 'Update sheet',
          detail: 'finds the row first',
          col: 1,
          row: 1,
          kind: 'store',
        },
      ],
      edges: [
        { from: 'row', to: 'split' },
        { from: 'split', to: 'delay', label: 'each path' },
        { from: 'delay', to: 'request' },
        { from: 'request', to: 'update' },
      ],
    },
  },
  {
    title: 'Payment status and invoice email',
    technologies: ['Zapier', 'Webhooks', 'Google Sheets', 'Google Docs', 'Gmail'],
    diagram: {
      title: 'Payment status and invoice email',
      description:
        'A webhook starts the workflow. Its date, number and text values are formatted, then it is split into paid or unpaid. Both paths find, check and update the matching row in Google Sheets. For paid items, an invoice is created from a Google Docs template and emailed with Gmail.',
      nodes: [
        {
          id: 'hook',
          label: 'Webhook received',
          detail: 'payment status',
          col: 0,
          row: 0,
          kind: 'external',
        },
        { id: 'format', label: 'Format data', detail: 'date, number, text', col: 1, row: 0 },
        { id: 'split', label: 'Split by status', detail: 'paid or unpaid', col: 2, row: 0 },
        {
          id: 'paid',
          label: 'Update sheet',
          detail: 'find, check, update',
          col: 3,
          row: 0,
          kind: 'store',
        },
        {
          id: 'unpaid',
          label: 'Update sheet',
          detail: 'find, check, update',
          col: 2,
          row: 1,
          kind: 'store',
        },
        { id: 'invoice', label: 'Create invoice', detail: 'Google Docs template', col: 3, row: 1 },
        { id: 'email', label: 'Send email', detail: 'Gmail', col: 3, row: 2, kind: 'external' },
      ],
      edges: [
        { from: 'hook', to: 'format' },
        { from: 'format', to: 'split' },
        { from: 'split', to: 'paid', label: 'paid' },
        { from: 'split', to: 'unpaid', label: 'unpaid' },
        { from: 'paid', to: 'invoice' },
        { from: 'invoice', to: 'email' },
      ],
    },
  },
];
