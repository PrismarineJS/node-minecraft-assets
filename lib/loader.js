const fs = require('fs')
const path = require('path')

module.exports = mcDataToNode

function mcDataToNode (mcData, mcVersion) {
  const indexes = require('./indexes.js')(mcData)
  function findItemOrBlockByName (name) {
    if (typeof name !== 'string' || name.length === 0) return undefined
    const cleanName = name.startsWith('minecraft:') ? name.slice('minecraft:'.length) : name
    const item = indexes.itemsByName[cleanName]
    if (item !== undefined) return item
    return indexes.blocksByName[cleanName]
  }
  function getTexture (name) {
    const entry = findItemOrBlockByName(name)
    if (!entry || typeof entry.texture !== 'string') return null
    return entry.texture.replace('minecraft:', '')
  }
  return {
    blocks: indexes.blocksByName,
    blocksArray: mcData.blocksTextures,

    items: indexes.itemsByName,
    itemsArray: mcData.itemsTextures,

    textureContent: indexes.textureContentByName,
    textureContentArray: mcData.textureContent,

    blocksStates: mcData.blocksStates,
    blocksModels: mcData.blocksModels,
    directory: path.join(__dirname, '/../minecraft-assets/data/', mcVersion, '/'),
    version: mcVersion,

    findItemOrBlockByName,
    getTexture,

    getImageContent: function (name) {
      const texture = getTexture(name)
      if (texture == null) { return null }
      return 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '/../minecraft-assets/data/', mcVersion, '/', texture + '.png'), 'base64')
    }
  }
}
