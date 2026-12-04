import test from 'node:test'
import assert from 'node:assert/strict'
import { unitPrice, lineTotal } from './pricing.js'
import { products, wholesaleProducts } from '../data/products.js'

const find = (id) => products.find((product) => product.id === id)

test('worked regular and sale examples', () => {
  assert.equal(lineTotal(find('riggs-sprays'), 2, false), 7000)
  assert.equal(lineTotal(find('club-de-nuit-limited'), 1, true), 116500)
  assert.equal(lineTotal(find('combo-24k-white'), 1, false) + lineTotal(find('combo-pink-lover'), 1, false), 32500)
  assert.equal(lineTotal(find('ramz-lattafa'), 1, false) + lineTotal(find('vanilla-crush'), 1, false) + lineTotal(find('mystery-box-15k'), 1, false), 37000)
})

test('worked wholesale examples', () => {
  const riggs = wholesaleProducts[0]
  const vanilla = wholesaleProducts[1]
  const ophylia = wholesaleProducts[2]
  assert.equal(unitPrice(riggs, 12), 3000)
  assert.equal(lineTotal(riggs, 12), 36000)
  assert.equal(lineTotal(vanilla, 24), 48000)
  assert.equal(lineTotal(ophylia, 7), 20300)
  assert.equal(lineTotal(riggs, 2), 19800)
})
