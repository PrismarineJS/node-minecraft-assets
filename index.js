const mcDataToNode = require('./lib/loader')
const cache = {} // prevent reindexing when requiring multiple time the same version

function getVersion (mcVersion) {
  if (mcVersion == null) { return null }
  if (cache[mcVersion]) { return cache[mcVersion] }
  const mcData = data[mcVersion]
  if (mcData == null) { return null }
  const nmcData = mcDataToNode(mcData, mcVersion)
  cache[mcVersion] = nmcData
  return nmcData
}

function toMajor (version) {
  const [a, b] = (version + '').split('.')
  return b !== undefined ? a + '.' + b : a
}

function minor (version) {
  const [, , c] = (version + '.0').split('.')
  return parseInt(c, 10)
}

function yearDrop (version) {
  const [, b = '0', c = '0'] = (version + '').split('.')
  return parseInt(b, 10) * 100 + parseInt(c, 10)
}

module.exports = function (mcVersion) {
  if (mcVersion == null) { return null }
  const normalized = String(mcVersion).replace(/^pc_/, '')
  // Check exact version first
  let assets = getVersion(normalized)
  if (assets) { return assets }
  // If not found, resort to the last of major
  assets = getVersion(lastOfMajor[toMajor(normalized)])
  if (assets) { return assets }
  // For year-based versions (26.x+), fall back to the latest bundled drop in that release year
  const [firstPart] = normalized.split('.')
  if (/^\d+$/.test(firstPart) && parseInt(firstPart, 10) >= 26) {
    return getVersion(lastOfYear[firstPart])
  }
  return null
}

const data = {
  '1.8.8': {
    blocksTextures: require('./minecraft-assets/data/1.8.8/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.8.8/items_textures'),
    textureContent: require('./minecraft-assets/data/1.8.8/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.8.8/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.8.8/blocks_models')
  },
  1.9: {
    blocksTextures: require('./minecraft-assets/data/1.9/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.9/items_textures'),
    textureContent: require('./minecraft-assets/data/1.9/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.9/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.9/blocks_models')
  },
  '1.10': {
    blocksTextures: require('./minecraft-assets/data/1.10/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.10/items_textures'),
    textureContent: require('./minecraft-assets/data/1.10/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.10/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.10/blocks_models')
  },
  '1.11.2': {
    blocksTextures: require('./minecraft-assets/data/1.11.2/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.11.2/items_textures'),
    textureContent: require('./minecraft-assets/data/1.11.2/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.11.2/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.11.2/blocks_models')
  },
  1.12: {
    blocksTextures: require('./minecraft-assets/data/1.12/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.12/items_textures'),
    textureContent: require('./minecraft-assets/data/1.12/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.12/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.12/blocks_models')
  },
  1.13: {
    blocksTextures: require('./minecraft-assets/data/1.13/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.13/items_textures'),
    textureContent: require('./minecraft-assets/data/1.13/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.13/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.13/blocks_models')
  },
  '1.13.2': {
    blocksTextures: require('./minecraft-assets/data/1.13.2/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.13.2/items_textures'),
    textureContent: require('./minecraft-assets/data/1.13.2/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.13.2/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.13.2/blocks_models')
  },
  '1.14.4': {
    blocksTextures: require('./minecraft-assets/data/1.14.4/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.14.4/items_textures'),
    textureContent: require('./minecraft-assets/data/1.14.4/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.14.4/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.14.4/blocks_models')
  },
  '1.15.2': {
    blocksTextures: require('./minecraft-assets/data/1.15.2/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.15.2/items_textures'),
    textureContent: require('./minecraft-assets/data/1.15.2/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.15.2/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.15.2/blocks_models')
  },
  '1.16.1': {
    blocksTextures: require('./minecraft-assets/data/1.16.1/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.16.1/items_textures'),
    textureContent: require('./minecraft-assets/data/1.16.1/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.16.1/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.16.1/blocks_models')
  },
  '1.16.4': {
    blocksTextures: require('./minecraft-assets/data/1.16.4/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.16.4/items_textures'),
    textureContent: require('./minecraft-assets/data/1.16.4/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.16.4/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.16.4/blocks_models')
  },
  '1.17.1': {
    blocksTextures: require('./minecraft-assets/data/1.17.1/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.17.1/items_textures'),
    textureContent: require('./minecraft-assets/data/1.17.1/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.17.1/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.17.1/blocks_models')
  },
  '1.18.1': {
    blocksTextures: require('./minecraft-assets/data/1.18.1/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.18.1/items_textures'),
    textureContent: require('./minecraft-assets/data/1.18.1/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.18.1/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.18.1/blocks_models')
  },
  '1.19.1': {
    blocksTextures: require('./minecraft-assets/data/1.19.1/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.19.1/items_textures'),
    textureContent: require('./minecraft-assets/data/1.19.1/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.19.1/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.19.1/blocks_models')
  },
  '1.20.2': {
    blocksTextures: require('./minecraft-assets/data/1.20.2/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.20.2/items_textures'),
    textureContent: require('./minecraft-assets/data/1.20.2/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.20.2/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.20.2/blocks_models')
  },
  '1.21.1': {
    blocksTextures: require('./minecraft-assets/data/1.21.1/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.21.1/items_textures'),
    textureContent: require('./minecraft-assets/data/1.21.1/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.21.1/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.21.1/blocks_models')
  },
  '1.21.4': {
    blocksTextures: require('./minecraft-assets/data/1.21.4/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.21.4/items_textures'),
    textureContent: require('./minecraft-assets/data/1.21.4/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.21.4/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.21.4/blocks_models')
  },
  '1.21.5': {
    blocksTextures: require('./minecraft-assets/data/1.21.5/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.21.5/items_textures'),
    textureContent: require('./minecraft-assets/data/1.21.5/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.21.5/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.21.5/blocks_models')
  },
  '1.21.6': {
    blocksTextures: require('./minecraft-assets/data/1.21.6/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.21.6/items_textures'),
    textureContent: require('./minecraft-assets/data/1.21.6/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.21.6/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.21.6/blocks_models')
  },
  '1.21.7': {
    blocksTextures: require('./minecraft-assets/data/1.21.7/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.21.7/items_textures'),
    textureContent: require('./minecraft-assets/data/1.21.7/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.21.7/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.21.7/blocks_models')
  },
  '1.21.8': {
    blocksTextures: require('./minecraft-assets/data/1.21.8/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/1.21.8/items_textures'),
    textureContent: require('./minecraft-assets/data/1.21.8/texture_content'),
    blocksStates: require('./minecraft-assets/data/1.21.8/blocks_states'),
    blocksModels: require('./minecraft-assets/data/1.21.8/blocks_models')
  },
  26.1: {
    blocksTextures: require('./minecraft-assets/data/26.1/blocks_textures'),
    itemsTextures: require('./minecraft-assets/data/26.1/items_textures'),
    textureContent: require('./minecraft-assets/data/26.1/texture_content'),
    blocksStates: require('./minecraft-assets/data/26.1/blocks_states'),
    blocksModels: require('./minecraft-assets/data/26.1/blocks_models')
  }
}

module.exports.versions = Object.keys(data)

const lastOfMajor = {}
const lastOfYear = {}
for (const version in data) {
  const major = toMajor(version)
  if (lastOfMajor[major]) {
    if (minor(lastOfMajor[major]) < minor(version)) {
      lastOfMajor[major] = version
    }
  } else {
    lastOfMajor[major] = version
  }
  const [yearPart] = (version + '').split('.')
  if (/^\d+$/.test(yearPart) && parseInt(yearPart, 10) >= 26) {
    if (!lastOfYear[yearPart] || yearDrop(lastOfYear[yearPart]) < yearDrop(version)) {
      lastOfYear[yearPart] = version
    }
  }
}
