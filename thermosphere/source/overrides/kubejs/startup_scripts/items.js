// Thermosphere custom items
StartupEvents.registry('item', event => {
  event.create('mechanical_core').displayName('Electric Core').maxStackSize(16).rarity('uncommon').tooltip('It gives you a small shock. Kept when crafting.')
  event.create('thermal_core').displayName('Thermal Core').maxStackSize(16).rarity('uncommon').tooltip('Hums with heat. Kept when crafting.')
  event.create('digital_core').displayName('Digital Core').maxStackSize(16).rarity('uncommon').tooltip('It counts to itself. Kept when crafting.')
  event.create('reactor_core').displayName('Reactor Core').maxStackSize(16).rarity('uncommon').tooltip('Slightly warm. Kept when crafting.')
  event.create('synthesis_core').displayName('Synthesis Core').maxStackSize(16).rarity('uncommon').tooltip('Energy, but solid. Kept when crafting.')
  event.create('conductive_blend').displayName('Conductive Blend').tooltip('Smelt it.')
  event.create('conductive_ingot').displayName('Conductive Ingot').tag('forge:ingots').tooltip('Four of them make a plate in a Flux Compactor.')
  event.create('conductive_plate').displayName('Conductive Plate').tag('forge:plates')
  event.create('power_cell').displayName('Power Cell').maxStackSize(16).tooltip('It hums when you hold it.')
  event.create('thermo_coin').displayName('Thermo Coin').tooltip('Earned from quests. Spend it in the Shop chapter.')
  event.create('heart_of_the_void').displayName('Heart of the Void').maxStackSize(1).rarity('epic').glow(true).tooltip('Everything you built, in one place.')
})
