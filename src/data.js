const categoryImages = {
  hardware: 'https://marisolmarine.com/cdn/shop/collections/Deck_Hardware_1024x1024.png?v=1770349818',
  mooring: 'https://tecisoft.com/cdn/shop/files/Lewmar-66840066-Stainless-Steel-Anchor-Bow-Roller.jpg?v=1712212030&width=1946',
  plumbing: 'https://rimalmarine.ae/cdn/shop/files/316_Stainless_Steel_Marine_Deck_Fill_Fittings_Water_Fuel_Diesel_1-1_2.jpg?v=1774174046&width=947',
  bimini: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85',
  steering: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1200&q=85'
}

export const categories = [
  { id: 'mooring', name: 'Anchoring & Mooring', count: 7, description: 'Anchors, rollers, swivels, bollards, chain stoppers, cable guides and precision rigging.', image: categoryImages.mooring },
  { id: 'plumbing', name: 'Hull & Fluid Systems', count: 5, description: 'Through-hull outlets, intake strainers, tank vents, deck fillers and scupper drains.', image: categoryImages.plumbing },
  { id: 'hardware', name: 'Deck & Cabin Hardware', count: 7, description: 'Marine cleats, casting hinges, lift rings, deck plates, latches, folding steps and swim ladders.', image: categoryImages.hardware },
  { id: 'bimini', name: 'Bimini & Tube Fittings', count: 6, description: 'Top caps, jaw slides, deck hinges, tube brackets, rail connectors and round bases.', image: categoryImages.bimini },
  { id: 'steering', name: 'Steering & Accessories', count: 4, description: 'Fishing rod holders, antenna bases, steering wheels and 316L boat hooks.', image: categoryImages.steering }
]

const makeProduct = (slug, name, category, code, summary, image) => ({
  slug, name, category, code, summary,
  material: 'Material grade and alloy to be confirmed against the selected model and purchase specification',
  finish: 'Finish options to be confirmed by model',
  image
})

export const products = [
  // Anchoring & Mooring
  makeProduct('316l-anchor', '316L Anchor', 'mooring', 'NV-AM-001', 'Marine anchor range covering selected Bruce, Plow, Delta and Danforth-style profiles. Confirm vessel size, anchor weight and seabed application when enquiring.', categoryImages.mooring),
  makeProduct('anchor-roller', 'Anchor Roller', 'mooring', 'NV-AM-002', 'Bow-mounted roller assemblies for guiding and deploying compatible anchors and chains.', categoryImages.mooring),
  makeProduct('anchor-swivel', 'Anchor Swivel', 'mooring', 'NV-AM-003', 'Articulating anchor-to-chain connectors designed for compatible ground tackle configurations.', categoryImages.mooring),
  makeProduct('marine-bollard', 'Marine Bollard', 'mooring', 'NV-AM-004', 'Deck-mounted mooring bollards in selected profiles for vessel and dockside applications.', categoryImages.mooring),
  makeProduct('chain-stopper', 'Chain Stopper', 'mooring', 'NV-AM-005', 'Chain securing hardware for compatible anchoring and windlass arrangements.', categoryImages.mooring),
  makeProduct('cable-guide', 'Cable Guide', 'mooring', 'NV-AM-006', 'Marine chocks, fairleads and hawse-style guides for selected rope and cable routing applications.', categoryImages.mooring),
  makeProduct('precision-rigging', 'Precision Rigging', 'mooring', 'NV-AM-007', 'Selected rigging components including eye bolts, shackles and pad eyes. Working loads and dimensions require model-specific confirmation.', categoryImages.mooring),

  // Hull & Fluid Systems
  makeProduct('thru-hull-outlet', 'Thru-Hull Outlet', 'plumbing', 'NV-HF-001', 'Through-hull outlet fittings for compatible vessel plumbing and discharge installations. Thread standard and dimensions are confirmed by model.', categoryImages.plumbing),
  makeProduct('intake-strainer-valves', 'Intake Strainer & Valves', 'plumbing', 'NV-HF-002', 'Raw-water intake strainers and compatible valve products for selected onboard fluid systems.', categoryImages.plumbing),
  makeProduct('tank-vent', 'Tank Vent', 'plumbing', 'NV-HF-003', 'Vent fittings for compatible fuel and water tank installations. Connection type and application must be specified.', categoryImages.plumbing),
  makeProduct('deck-filler', 'Deck Filler', 'plumbing', 'NV-HF-004', 'Deck fill fittings for selected onboard water, fuel and waste tank applications.', categoryImages.plumbing),
  makeProduct('scupper-drain', 'Scupper Drain', 'plumbing', 'NV-HF-005', 'Cockpit and deck drainage fittings for compatible marine drainage layouts.', categoryImages.plumbing),

  // Deck & Cabin Hardware
  makeProduct('marine-cleat', 'Marine Cleat', 'hardware', 'NV-DH-001', 'Marine cleat range including pull-up, folding and stud-mounted configurations.', categoryImages.hardware),
  makeProduct('casting-hinge', 'Casting Hinge', 'hardware', 'NV-DH-002', 'Cast marine hinges for selected deck, hatch, locker and access-panel applications.', categoryImages.hardware),
  makeProduct('floor-lift-ring', 'Floor Lift Ring', 'hardware', 'NV-DH-003', 'Flush lift rings and spring-return pull fittings for selected floor, hatch and locker access points.', categoryImages.hardware),
  makeProduct('deck-plate', 'Deck Plate', 'hardware', 'NV-DH-004', 'Locking inspection and access plates for compatible deck and bilge applications.', categoryImages.hardware),
  makeProduct('lock-ring-latch', 'Lock Ring & Latch', 'hardware', 'NV-DH-005', 'Marine locking hardware including selected compression cam locks and latches.', categoryImages.hardware),
  makeProduct('folding-step-pedal', 'Folding Step Pedal', 'hardware', 'NV-DH-006', 'Folding step fittings for selected mast, deck and service access applications.', categoryImages.hardware),
  makeProduct('swim-ladder', 'Swim Ladder', 'hardware', 'NV-DH-007', 'Marine boarding ladder range including selected telescopic and folding configurations.', categoryImages.hardware),

  // Bimini & Tube Fittings
  makeProduct('external-top-cap', 'External Top Cap', 'bimini', 'NV-BT-001', 'External tube-end caps and top fittings for compatible bimini and rail assemblies.', categoryImages.bimini),
  makeProduct('slide-jaw-slide', 'Slide Jaw Slide', 'bimini', 'NV-BT-002', 'Sleeve and split clamp-on jaw slide fittings for selected marine tube systems.', categoryImages.bimini),
  makeProduct('deck-hinge', 'Deck Hinge', 'bimini', 'NV-BT-003', 'Deck-mounted hinge and swivel-base fittings for compatible canopy and tubular frame structures.', categoryImages.bimini),
  makeProduct('tube-bracket', 'Tube Bracket', 'bimini', 'NV-BT-004', 'Tube brackets and rail stanchion fittings for selected marine frame geometries.', categoryImages.bimini),
  makeProduct('rail-connector', 'Rail Connector', 'bimini', 'NV-BT-005', 'Elbow, tee and multi-way connector fittings for compatible marine rail and tube assemblies.', categoryImages.bimini),
  makeProduct('round-base', 'Round Base', 'bimini', 'NV-BT-006', 'Round mounting bases in selected angles for compatible marine railing and tube installations.', categoryImages.bimini),

  // Steering & Accessories
  makeProduct('fishing-rod-holder', 'Fishing Rod Holder', 'steering', 'NV-SA-001', 'Marine rod holder range including selected flush-mount, side-mount and clamp-on configurations.', categoryImages.steering),
  makeProduct('antenna-base', 'Antenna Base', 'steering', 'NV-SA-002', 'Mounting bases for compatible VHF, GPS and other marine antenna installations.', categoryImages.steering),
  makeProduct('steering-wheel', 'Steering Wheel', 'steering', 'NV-SA-003', 'Marine helm steering wheels for selected vessel steering systems and hub configurations.', categoryImages.steering),
  makeProduct('316l-boat-hook', '316L Boat Hook', 'steering', 'NV-SA-004', 'Boat hook products for selected docking, line handling and onboard utility applications.', categoryImages.steering)
]

export const getCategory = id => categories.find(c => c.id === id)
