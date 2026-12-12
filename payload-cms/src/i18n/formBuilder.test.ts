import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import type { Field } from 'payload'

import {
  formBuilderPlOverrides,
  formFieldTexts,
  relabel,
  submissionFieldTexts,
} from './formBuilder.ts'

describe('relabel', () => {
  it('labels fields by name at any depth and leaves the rest alone', () => {
    const fields: Field[] = [
      { name: 'title', type: 'text' },
      {
        name: 'emails',
        type: 'array',
        fields: [{ type: 'row', fields: [{ name: 'message', type: 'richText' }] }],
      },
      {
        name: 'fields',
        type: 'blocks',
        blocks: [{ slug: 'message', fields: [{ name: 'message', type: 'richText' }] }],
      },
    ]

    const result = relabel(fields, formFieldTexts)

    assert.equal((result[0] as { label?: unknown }).label, undefined)
    const emails = result[1] as Extract<Field, { type: 'array' }>
    assert.deepEqual(emails.label, formFieldTexts.emails.label)
    assert.deepEqual(emails.labels, formFieldTexts.emails.labels)
    const row = emails.fields[0] as Extract<Field, { type: 'row' }>
    assert.deepEqual((row.fields[0] as { label?: unknown }).label, formFieldTexts.message.label)
    const blocks = result[2] as Extract<Field, { type: 'blocks' }>
    const block = blocks.blocks[0] as { fields: Array<{ label?: unknown }> }
    assert.deepEqual(block.fields[0].label, formFieldTexts.message.label)
  })

  it('does not mutate the plugin defaults', () => {
    const fields: Field[] = [{ name: 'form', type: 'relationship', relationTo: 'forms' }]
    relabel(fields, submissionFieldTexts)
    assert.equal((fields[0] as { label?: unknown }).label, undefined)
  })
})

describe('texts', () => {
  it('give every label an English and a Polish text', () => {
    for (const texts of [formFieldTexts, submissionFieldTexts]) {
      for (const { label, labels } of Object.values(texts)) {
        for (const text of [label, labels?.singular, labels?.plural]) {
          if (text) assert.ok(text.en && text.pl && text.en !== text.pl, JSON.stringify(text))
        }
      }
    }
    assert.ok(Object.values(formBuilderPlOverrides).every(Boolean))
  })
})
