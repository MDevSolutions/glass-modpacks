ServerEvents.recipes(event => {
  event.remove({output: 'extendedcrafting:ultimate_singularity'})
  event.custom({
 "type": "extendedcrafting:shaped_table",
 "tier": 4,
 "pattern": [
  "BBBBABBBB",
  "BaTTTTTbB",
  "BTcEEEdTB",
  "BTEXWXETB",
  "ATEWDWETA",
  "BTEXWXETB",
  "BTeEEEfTB",
  "BgTTThTiB",
  "BBBBABBBB"
 ],
 "key": {
  "B": {
   "item": "extendedcrafting:black_iron_ingot"
  },
  "A": {
   "item": "draconicevolution:awakened_core"
  },
  "T": {
   "tag": "forge:ingots/enderium"
  },
  "E": {
   "item": "mekanism:pellet_antimatter"
  },
  "X": {
   "tag": "kubejs:heart_choice"
  },
  "W": {
   "item": "minecraft:nether_star"
  },
  "D": {
   "item": "draconicevolution:dragon_heart"
  },
  "a": {
   "type": "forge:partial_nbt",
   "item": "extendedcrafting:singularity",
   "nbt": "{Id:\"extendedcrafting:iron\"}"
  },
  "b": {
   "type": "forge:partial_nbt",
   "item": "extendedcrafting:singularity",
   "nbt": "{Id:\"extendedcrafting:gold\"}"
  },
  "c": {
   "type": "forge:partial_nbt",
   "item": "extendedcrafting:singularity",
   "nbt": "{Id:\"extendedcrafting:copper\"}"
  },
  "d": {
   "type": "forge:partial_nbt",
   "item": "extendedcrafting:singularity",
   "nbt": "{Id:\"extendedcrafting:redstone\"}"
  },
  "e": {
   "type": "forge:partial_nbt",
   "item": "extendedcrafting:singularity",
   "nbt": "{Id:\"extendedcrafting:diamond\"}"
  },
  "f": {
   "type": "forge:partial_nbt",
   "item": "extendedcrafting:singularity",
   "nbt": "{Id:\"extendedcrafting:emerald\"}"
  },
  "g": {
   "type": "forge:partial_nbt",
   "item": "extendedcrafting:singularity",
   "nbt": "{Id:\"extendedcrafting:tin\"}"
  },
  "h": {
   "type": "forge:partial_nbt",
   "item": "extendedcrafting:singularity",
   "nbt": "{Id:\"extendedcrafting:electrum\"}"
  },
  "i": {
   "type": "forge:partial_nbt",
   "item": "extendedcrafting:singularity",
   "nbt": "{Id:\"extendedcrafting:steel\"}"
  }
 },
 "result": {
  "item": "kubejs:heart_of_the_void"
 }
}).id('thermosphere:heart_of_the_void')
})
