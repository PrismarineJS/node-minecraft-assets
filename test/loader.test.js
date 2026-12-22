const assert = require('assert')
const mcDataToNode = require('../lib/loader')

const mockData = {
  blocksTextures: [
    { name: 'air', blockState: 'air', model: null, texture: null },
    { name: 'stone', blockState: 'stone', model: 'stone', texture: 'minecraft:blocks/stone' }
  ],
  itemsTextures: [
    { name: 'diamond_sword', model: 'diamond_sword', texture: 'minecraft:items/diamond_sword' }
  ],
  textureContent: [],
  blocksStates: {},
  blocksModels: {}
}

const assets = mcDataToNode(mockData, '1.12')

assert.strictEqual(assets.getTexture('air'), null)
assert.strictEqual(assets.getImageContent('air'), null)
assert.strictEqual(assets.getTexture('missing_item'), null)
assert.strictEqual(assets.getImageContent('missing_item'), null)
assert.strictEqual(assets.getTexture('stone'), 'blocks/stone')
assert.strictEqual(assets.getTexture('minecraft:stone'), 'blocks/stone')
assert.strictEqual(assets.getTexture('minecraft:diamond_sword'), 'items/diamond_sword')

console.log('node-minecraft-assets loader tests passed')
