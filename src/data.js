const categoryImages = {
  hardware: 'https://marisolmarine.com/cdn/shop/collections/Deck_Hardware_1024x1024.png?v=1770349818',
  mooring: 'https://tecisoft.com/cdn/shop/files/Lewmar-66840066-Stainless-Steel-Anchor-Bow-Roller.jpg?v=1712212030&width=1946',
  plumbing: 'https://rimalmarine.ae/cdn/shop/files/316_Stainless_Steel_Marine_Deck_Fill_Fittings_Water_Fuel_Diesel_1-1_2.jpg?v=1774174046&width=947',
  maintenance: 'https://captainspreferredproducts.com/cdn/shop/files/PRODUCT-SILO-Soft-Brush-Handle-Kit-Closeup.jpg?v=1751558649&width=1445',
  rigging: 'https://image.made-in-china.com/202f0j00BvwoOfmIGubS/Marine-Hardware-Rigging-Stainless-Steel-D-Shackle-Lifting-Drop-Forged-Shackle-with-Screw-Pin.jpg',
  interior: 'https://img.nauticexpo.it/images_ne/photo-g/30300-11993815.jpg',
  bimini: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85',
  steering: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1200&q=85'
}

export const categories = [
  { id: 'hardware', name: 'Deck & Cabin Hardware', count: 5, description: 'Cleats, hinges, deck plates and functional fittings for yacht decks and cabins.', image: categoryImages.hardware },
  { id: 'mooring', name: 'Anchoring & Mooring', count: 6, description: 'Anchors, bow rollers and dependable components for anchoring and mooring systems.', image: categoryImages.mooring },
  { id: 'plumbing', name: 'Hull & Fluid Systems', count: 5, description: 'Thru-hull fittings, strainers, vents and deck fillers for onboard fluid systems.', image: categoryImages.plumbing },
  { id: 'bimini', name: 'Bimini & Tube Fittings', count: 5, description: 'Tube connectors, eye ends, brackets and fittings for canopy and rail assemblies.', image: categoryImages.bimini },
  { id: 'steering', name: 'Steering & Accessories', count: 5, description: 'Steering wheels, rod holders, antenna bases and practical deck accessories.', image: categoryImages.steering },
  { id: 'rigging', name: 'Rigging Hardware', count: 2, description: 'Marine-grade connection components for selected rigging applications.', image: categoryImages.rigging },
  { id: 'maintenance', name: 'Maintenance & Accessories', count: 1, description: 'Selected essentials for routine care, service and onboard upkeep.', image: categoryImages.maintenance },
  { id: 'interior', name: 'Yacht Interior', count: 1, description: 'Refined functional details for considered yacht interior spaces.', image: categoryImages.interior }
]

export const products = [
  { slug: 'deck-cleat', name: 'Deck Cleat', category: 'hardware', code: 'NV-DH-001', summary: 'A considered deck fitting for dependable everyday mooring.', material: '316 / 316L stainless steel options', finish: 'Polished / satin options', image: categoryImages.hardware },
  { slug: 'stainless-hinge', name: 'Stainless Hinge', category: 'hardware', code: 'NV-DH-002', summary: 'Marine-oriented hinge hardware for lockers, doors and access panels.', material: 'Stainless steel options', finish: 'Polished / satin options', image: categoryImages.hardware },
  { slug: 'deck-plate', name: 'Deck Plate', category: 'hardware', code: 'NV-DH-003', summary: 'A deck access fitting for inspection, service and equipment access.', material: '316 / 316L stainless steel options', finish: 'Polished / satin options', image: categoryImages.hardware },
  { slug: 'marine-lock-latch', name: 'Marine Lock Ring & Latch', category: 'hardware', code: 'NV-DH-004', summary: 'Functional locking hardware for selected marine compartments and access panels.', material: 'Stainless steel options', finish: 'Project dependent', image: categoryImages.hardware },
  { slug: 'folding-step-pedal', name: 'Folding Step Pedal', category: 'hardware', code: 'NV-DH-005', summary: 'A compact folding step component for selected deck and boarding applications.', material: 'Stainless steel options', finish: 'Polished / satin options', image: categoryImages.hardware },

  { slug: 'anchor-roller', name: 'Anchor Roller', category: 'mooring', code: 'NV-AM-001', summary: 'A bow-mounted hardware component designed for selected anchoring arrangements.', material: 'Stainless steel options', finish: 'Polished / satin options', image: categoryImages.mooring },
  { slug: 'marine-anchor', name: 'Marine Anchor', category: 'mooring', code: 'NV-AM-002', summary: 'Anchor designs for different vessel types and seabed conditions; model selection requires application review.', material: '316 / 316L stainless steel options', finish: 'Polished finish options', image: categoryImages.mooring },
  { slug: 'anchor-swivel', name: 'Anchor Swivel Connector', category: 'mooring', code: 'NV-AM-003', summary: 'A connecting fitting between anchor and chain for compatible anchoring systems.', material: '316 / 316L stainless steel options', finish: 'Polished finish options', image: categoryImages.mooring },
  { slug: 'marine-bollard', name: 'Marine Bollard', category: 'mooring', code: 'NV-AM-004', summary: 'A deck-mounted mooring fitting for selected vessel and dockside applications.', material: 'Stainless steel options', finish: 'Polished / satin options', image: categoryImages.mooring },
  { slug: 'chain-stopper', name: 'Chain Stopper', category: 'mooring', code: 'NV-AM-005', summary: 'A chain securing component for compatible anchoring and windlass arrangements.', material: 'Stainless steel options', finish: 'Project dependent', image: categoryImages.mooring },
  { slug: 'anchor-cable-guide', name: 'Anchor Cable Guide', category: 'mooring', code: 'NV-AM-006', summary: 'A guide fitting for routing and managing selected anchoring lines or cables.', material: 'Stainless steel options', finish: 'Polished / satin options', image: categoryImages.mooring },

  { slug: 'deck-filler', name: 'Deck Filler', category: 'plumbing', code: 'NV-HF-001', summary: 'A deck-level access component for onboard water, fuel or waste fill systems.', material: '316 / 316L stainless steel options', finish: 'Polished / satin options', image: categoryImages.plumbing },
  { slug: 'inspection-hatch', name: 'Inspection Hatch', category: 'plumbing', code: 'NV-HF-002', summary: 'Access hardware for inspection and service applications.', material: 'Marine-grade material options', finish: 'Project dependent', image: categoryImages.plumbing },
  { slug: 'thru-hull-fitting', name: 'Thru-Hull Fitting', category: 'plumbing', code: 'NV-HF-003', summary: 'A hull penetration fitting available in selected threaded and hose-connection configurations.', material: '316 / 316L stainless steel options', finish: 'Polished / satin options', image: categoryImages.plumbing },
  { slug: 'intake-strainer-valve', name: 'Intake Strainer & Valve', category: 'plumbing', code: 'NV-HF-004', summary: 'A water intake and filtration component for compatible onboard fluid systems.', material: 'Marine-grade material options', finish: 'Project dependent', image: categoryImages.plumbing },
  { slug: 'tank-vent', name: 'Tank Vent', category: 'plumbing', code: 'NV-HF-005', summary: 'A vent fitting for compatible onboard tank installations.', material: 'Stainless steel options', finish: 'Polished / satin options', image: categoryImages.plumbing },

  { slug: 'bimini-top-cap', name: 'Bimini Top Cap & Eye End', category: 'bimini', code: 'NV-BT-001', summary: 'A tube-end fitting for selected bimini and canopy frame connections.', material: '316 stainless steel options', finish: 'Polished finish options', image: categoryImages.bimini },
  { slug: 'slide-jaw-slide', name: 'Slide Jaw Slide', category: 'bimini', code: 'NV-BT-002', summary: 'An adjustable tube fitting for compatible marine canopy and frame assemblies.', material: 'Stainless steel options', finish: 'Polished / satin options', image: categoryImages.bimini },
  { slug: 'bimini-deck-hinge', name: 'Bimini Deck Hinge', category: 'bimini', code: 'NV-BT-003', summary: 'A deck connection fitting for selected bimini and tubular frame installations.', material: '316 stainless steel options', finish: 'Polished finish options', image: categoryImages.bimini },
  { slug: 'tube-bracket', name: 'Marine Tube Bracket', category: 'bimini', code: 'NV-BT-004', summary: 'A support bracket for compatible tube, rail and canopy assemblies.', material: 'Stainless steel options', finish: 'Project dependent', image: categoryImages.bimini },
  { slug: 'rail-connector', name: 'Rail Connector', category: 'bimini', code: 'NV-BT-005', summary: 'A connector fitting for selected marine rail and tube configurations.', material: '316 stainless steel options', finish: 'Polished / satin options', image: categoryImages.bimini },

  { slug: 'fishing-rod-holder', name: 'Fishing Rod Holder', category: 'steering', code: 'NV-SA-001', summary: 'A deck-mounted rod holder for selected recreational and sportfishing vessels.', material: '316 / 316L stainless steel options', finish: 'Polished finish options', image: categoryImages.steering },
  { slug: 'antenna-base', name: 'Antenna Base', category: 'steering', code: 'NV-SA-002', summary: 'A mounting base for compatible marine antenna installations.', material: 'Stainless steel options', finish: 'Polished / satin options', image: categoryImages.steering },
  { slug: 'steering-wheel', name: 'Marine Steering Wheel', category: 'steering', code: 'NV-SA-003', summary: 'A helm steering component available for selected vessel configurations.', material: 'Material options by specification', finish: 'Multiple finish options', image: categoryImages.steering },
  { slug: 'boat-hook', name: '316L Boat Hook', category: 'steering', code: 'NV-SA-004', summary: 'A practical boat hook for selected docking, handling and onboard tasks.', material: '316L stainless steel options', finish: 'Polished finish options', image: categoryImages.steering },
  { slug: 'round-base-fitting', name: 'Round Base Fitting', category: 'steering', code: 'NV-SA-005', summary: 'A round mounting base for compatible marine accessories and fittings.', material: 'Stainless steel options', finish: 'Polished / satin options', image: categoryImages.steering },

  { slug: 'rigging-shackle', name: 'Rigging Shackle', category: 'rigging', code: 'NV-RH-001', summary: 'A connection component for selected rigging applications.', material: '316 / 316L stainless steel options', finish: 'Polished / satin options', image: categoryImages.rigging },
  { slug: 'rigging-turnbuckle', name: 'Rigging Turnbuckle', category: 'rigging', code: 'NV-RH-002', summary: 'An adjustable tensioning component for compatible marine rigging systems.', material: 'Stainless steel options', finish: 'Polished finish options', image: categoryImages.rigging },
  { slug: 'maintenance-kit', name: 'Maintenance Essentials', category: 'maintenance', code: 'NV-MA-001', summary: 'Selected accessories for routine care and onboard upkeep.', material: 'Product dependent', finish: 'Product dependent', image: categoryImages.maintenance },
  { slug: 'interior-hardware', name: 'Interior Hardware', category: 'interior', code: 'NV-YI-001', summary: 'Refined functional details for yacht interior environments.', material: 'Material options by specification', finish: 'Multiple finish options', image: categoryImages.interior }
]

export const getCategory = id => categories.find(c => c.id === id)
