export const DISCOVERIES = [
  {
    id: 'black-holes',
    title: 'Black Holes',
    category: 'Relativity & Gravity',
    tagline: 'Regions where spacetime bends so steeply that not even light can escape.',
    accent: '#8B5CF6',
    image: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000222/GSFC_20171208_Archive_e000222~medium.jpg',
    summary:
      'A black hole forms when immense mass is compressed into an extraordinarily tiny volume, creating a gravitational pull beyond the speed of light at a boundary called the event horizon.',
    explanation: [
      'Stellar-mass black holes are born when giant stars (more than ~20 times our Sun’s mass) exhaust their fuel and collapse inward in a supernova explosion.',
      'Supermassive black holes—millions to billions of times heavier than the Sun—anchor the centers of almost every large galaxy, including Sagittarius A* at the heart of the Milky Way.',
      'Though black holes themselves emit no light, matter spiraling inward heats up to millions of degrees in an accretion disk, shining fiercely in X-rays and radio waves.',
    ],
    keyFacts: [
      'Boundary of no return: Event Horizon',
      'First direct image: M87* (Event Horizon Telescope, 2019)',
      'Time passes dramatically slower near a black hole’s edge',
    ],
  },
  {
    id: 'exoplanets',
    title: 'Exoplanets',
    category: 'Planetary Science',
    tagline: 'Thousands of alien worlds orbiting distant stars across the Milky Way.',
    accent: '#38BDF8',
    image: 'https://images-assets.nasa.gov/image/PIA24372/PIA24372~medium.jpg',
    summary:
      'Exoplanets are planets located outside our Solar System. Since the first confirmed discoveries in the 1990s, astronomers have cataloged more than 5,800 exoplanets.',
    explanation: [
      'Most exoplanets are found by the transit method: watching a star dim ever so slightly each time an orbiting planet crosses in front of it from our viewpoint.',
      'Exoplanets range from scorching “hot Jupiters” skimming close to their stars, to rocky super-Earths, water worlds, and potentially temperate planets in their star’s habitable zone.',
      'Today, the James Webb Space Telescope analyzes starlight filtering through exoplanet atmospheres to search for water vapor, carbon dioxide, methane, and clues to habitability.',
    ],
    keyFacts: [
      'Over 5,800 confirmed exoplanets discovered so far',
      'Nearest known exoplanet: Proxima Centauri b (4.24 light-years)',
      'TRAPPIST-1 system hosts seven Earth-sized rocky worlds',
    ],
  },
  {
    id: 'dark-matter',
    title: 'Dark Matter',
    category: 'Cosmology',
    tagline: 'The invisible gravitational scaffolding holding entire galaxies together.',
    accent: '#6366F1',
    image: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001972/GSFC_20171208_Archive_e001972~medium.jpg',
    summary:
      'Dark matter emits, absorbs, or reflects no light, yet its gravitational pull makes up roughly 27% of the universe—more than five times the mass of all ordinary atomic matter.',
    explanation: [
      'Astronomers inferred dark matter’s existence by observing that outer stars in spiral galaxies spin far too rapidly to stay bound by visible stars and gas alone.',
      'Gravitational lensing—where massive galaxy clusters bend the light of distant background galaxies like cosmic magnifying glasses—lets scientists map where dark matter concentrates.',
      'While its exact particle identity remains one of science’s greatest mysteries, dark matter forms the vast cosmic web into which ordinary gas flows to ignite stars and galaxies.',
    ],
    keyFacts: [
      '~27% of the universe is dark matter; ~68% is dark energy',
      'Only ~5% of the cosmos is ordinary matter we can see',
      'First strong galactic rotation evidence championed by Vera Rubin',
    ],
  },
  {
    id: 'neutron-stars',
    title: 'Neutron Stars',
    category: 'Extreme Physics',
    tagline: 'City-sized remnants of dead stars so dense a teaspoon outweighs Mount Everest.',
    accent: '#00D4FF',
    image: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001435/GSFC_20171208_Archive_e001435~medium.jpg',
    summary:
      'When a massive star collapses without quite becoming a black hole, extreme pressure crushes protons and electrons together into a sphere of nearly pure neutrons about 20 km wide.',
    explanation: [
      'Packing 1.4 to 2 times the mass of the Sun into a sphere the size of a city makes neutron stars the densest observable objects in the universe.',
      'Rapidly spinning neutron stars called pulsars sweep beams of radiation across space like cosmic lighthouses—some rotating more than 700 times per second.',
      'When two neutron stars collide, they unleash ripples in spacetime (gravitational waves) and forge much of the universe’s gold, platinum, and heavy elements.',
    ],
    keyFacts: [
      'Typical diameter: ~20 km (smaller than many cities)',
      'Magnetic fields can be a trillion times stronger than Earth’s',
      'Merging neutron stars create heavy elements like gold',
    ],
  },
  {
    id: 'supernovas',
    title: 'Supernovas',
    category: 'Stellar Evolution',
    tagline: 'Cataclysmic stellar explosions that briefly outshine an entire galaxy.',
    accent: '#F59E0B',
    image: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000842/GSFC_20171208_Archive_e000842~medium.jpg',
    summary:
      'A supernova is the violent death of a massive star or the thermonuclear detonation of a white dwarf, seeding interstellar space with the building blocks of new worlds and life.',
    explanation: [
      'Core-collapse supernovas happen when massive stars fuse elements up to iron in their cores, abruptly run out of energy to resist gravity, and bounce outward in a colossal shockwave.',
      'Type Ia supernovas occur in binary systems when a white dwarf steals mass from a companion star until it triggers a runaway explosion with remarkably consistent peak brightness.',
      'The calcium in your bones, the oxygen you breathe, and the iron in your blood were forged inside ancient stars and scattered across space by supernovas.',
    ],
    keyFacts: [
      'Can outshine 100 billion stars for weeks or months',
      'Source of heavy elements essential for rocky planets and life',
      'Expanding shockwaves trigger new star formation in nearby clouds',
    ],
  },
  {
    id: 'galaxies',
    title: 'Galaxies',
    category: 'Large-Scale Structure',
    tagline: 'Majestic gravitational islands containing billions to trillions of stars.',
    accent: '#38BDF8',
    image: 'https://images-assets.nasa.gov/image/PIA15416/PIA15416~medium.jpg',
    summary:
      'Galaxies are vast systems of stars, gas, dust, and dark matter bound together by gravity. The observable universe contains an estimated two trillion galaxies.',
    explanation: [
      'Astronomers group galaxies into three primary shapes: graceful spirals (like our Milky Way and Andromeda), vast rounded ellipticals, and chaotic irregular galaxies shaped by collisions.',
      'Galaxies constantly evolve—merging, colliding, and triggering dramatic bursts of star formation. In about 4.5 billion years, the Milky Way and Andromeda will begin to merge.',
      'At the center of nearly every massive galaxy sits a supermassive black hole whose energy output regulates how quickly new stars can form.',
    ],
    keyFacts: [
      'The Milky Way spans ~100,000 light-years across',
      'Estimated 2 trillion galaxies in the observable universe',
      'Our Solar System orbits the Milky Way center every ~230M years',
    ],
  },
];
