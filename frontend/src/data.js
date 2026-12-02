// Optional per-material video: place .mp4/.webm files in frontend/public/videos/ and set
// video: { src: '/videos/cr39.mp4', title: '...', caption: '...' } on each material entry.

export const materials = [
  {
    id: 'cr39',
    name: 'CR-39',
    index: '1.498',
    numericIndex: 1.498,
    numericAbbe: 58,
    numericDensity: 1.32,
    family: 'Thermoset polymer',
    abbe: '≈ 58',
    density: '≈ 1.32 g/cm³',
    tag: 'Everyday clarity',
    copy: 'A familiar optical resin with good clarity and relatively low chromatic dispersion.',
    overview: 'CR-39 (allyl diglycol carbonate) is a classic thermoset optical resin formed by cast polymerisation. It has been the benchmark everyday ophthalmic lens substrate for decades due to its crisp optical purity and easy tintability.',
    lensEffects: {
      thickness: 'With a 1.498 refractive index, light bends more gently than in high-index materials, producing noticeably thicker edges or centres on higher prescriptions (above ±3.00 D).',
      clarity: 'An Abbe number around 58 keeps chromatic dispersion very low — meaning minimal colour fringing even toward the lens periphery.',
      weight: 'Density (~1.32 g/cm³) is moderate; comfortable for mild-to-moderate prescriptions, though heavier than polycarbonate or Trivex in thick powers.',
      impact: 'Suitable for everyday full-rim eyewear, but lower impact toughness than polycarbonate or Trivex; generally not preferred for rimless drill-mounts.',
      treatments: 'Accepts hard coats, anti-reflective multilayers, and uniform or gradient tints well; standard CR-39 typically needs an added UV treatment for full 380–400 nm blocking.'
    },
    bestFor: ['Low to mild prescriptions (±0.25 D to ±2.50 D)', 'Wearers sensitive to peripheral colour fringing', 'Full-rim frames and tinted sun lenses'],
    watchOuts: ['Becomes thicker in higher prescriptions', 'Not recommended where high impact resistance or drill-mount rims are required'],
    images: [
      { id: 'photo-1447968954315-3f0c44f7313c', alt: 'Classic black-framed CR-39 style reading glasses resting on an open book', caption: 'Everyday single-vision clarity with minimal peripheral colour dispersion.' },
      { id: 'photo-1574258495973-f010dfbb5371', alt: 'Clear optical eyeglasses frame in studio light', caption: 'Full-rim frame pairing ideal for standard 1.498 CR-39 substrates.' }
    ],
    video: null
  },
  {
    id: 'trivex',
    name: 'Trivex',
    index: '≈ 1.53',
    numericIndex: 1.53,
    numericAbbe: 44,
    numericDensity: 1.11,
    family: 'Urethane-based thermoset',
    abbe: '≈ 43–45',
    density: '≈ 1.11 g/cm³',
    tag: 'Lightweight resilience',
    copy: 'A lightweight material with good impact performance and a higher Abbe value than polycarbonate.',
    overview: 'Trivex is a urethane-based pre-polymer cast as a thermoset resin. It combines high impact resistance and featherweight density (~1.11 g/cm³) with noticeably cleaner optics than standard polycarbonate.',
    lensEffects: {
      thickness: 'At ~1.53 refractive index, lenses are slightly thinner than CR-39 and slightly thicker than polycarbonate at identical powers.',
      clarity: 'Abbe number of 43–45 provides crisp central and peripheral clarity with substantially lower chromatic aberration than polycarbonate.',
      weight: 'One of the lowest densities in ophthalmic optics (~1.11 g/cm³), making finished lenses feel remarkably light on the bridge.',
      impact: 'Very high tensile strength and shatter resistance, holding drill holes cleanly without stress cracking in rimless and semi-rimless frames.',
      treatments: 'Naturally blocks UV radiation and pairs well with hard coats, anti-reflective stacks, and photochromic treatments.'
    },
    bestFor: ['Rimless drill-mount and semi-rimless frames', 'Active wearers, safety, and children’s eyewear', 'Mild to moderate prescriptions prioritising crisp optics and low weight'],
    watchOuts: ['Noticeably thicker than 1.60/1.67 in strong prescriptions above ±4.00 D'],
    images: [
      { id: 'photo-1517841905240-472988babdf9', alt: 'Person wearing lightweight clear optical glasses', caption: 'Featherweight 1.11 g/cm³ density reduces pressure for all-day wear.' },
      { id: 'photo-1444427169197-de497742b62d', alt: 'Lightweight eyeglasses resting on studio paper', caption: 'Balanced clarity and tensile strength suited to semi-rimless and rimless mounts.' }
    ],
    video: null
  },
  {
    id: '156',
    name: 'Mid-index',
    index: '≈ 1.56',
    numericIndex: 1.56,
    numericAbbe: 38,
    numericDensity: 1.28,
    family: 'Index category; chemistry varies',
    abbe: 'Varies by formulation',
    density: 'Varies by formulation',
    tag: 'A balanced profile',
    copy: 'An index category used for value-oriented options. Chemistry and performance vary by supplier.',
    overview: 'Mid-index (≈ 1.56) is a broad commercial category covering cast thermoset formulations positioned between CR-39 (1.498) and 1.60 high-index resins. Because exact monomer chemistry varies by producer, verifying the supplier datasheet is essential.',
    lensEffects: {
      thickness: 'Bends light slightly stronger than CR-39, offering modest edge/centre slimming on mild-to-moderate prescriptions.',
      clarity: 'Abbe value varies by formulation (commonly mid-30s to low-40s), offering a practical compromise between thickness and dispersion.',
      weight: 'Density is similar to CR-39; slightly thinner profiles can modestly trim total lens mass.',
      impact: 'Standard mid-index resins are generally less impact-resistant than polycarbonate or Trivex and suit full-rim frames best.',
      treatments: 'Hard coating and AR treatments are recommended to protect surface durability and reduce reflections.'
    },
    bestFor: ['Everyday full-rim single vision or reading glasses', 'Low-to-moderate prescriptions seeking modest thinning over CR-39'],
    watchOuts: ['Properties differ significantly across suppliers — check exact Abbe, UV cut-off, and tensile strength on the datasheet'],
    images: [
      { id: 'photo-1534078477103-9f6a18b3a5e2', alt: 'Assorted modern prescription eyewear frames on display', caption: 'Mid-index options fit standard full-rim everyday optical collections.' },
      { id: 'photo-1470526446583-d0fe2363d8cb', alt: 'Precision eyewear inspection setting', caption: 'Verify formulation-specific optical and UV specifications per supplier grade.' }
    ],
    video: null
  },
  {
    id: 'poly',
    name: 'Polycarbonate',
    index: '1.586',
    numericIndex: 1.586,
    numericAbbe: 30,
    numericDensity: 1.21,
    family: 'Thermoplastic polymer',
    abbe: '≈ 30–31',
    density: '≈ 1.20–1.22 g/cm³',
    tag: 'Impact-ready design',
    copy: 'A lightweight thermoplastic with high impact resistance and strong intrinsic UV absorption.',
    overview: 'Optical-grade polycarbonate is an amorphous thermoplastic formed by precision injection moulding into finished or semi-finished blanks. It is widely used for impact-demanding, thin, and lightweight eyewear.',
    lensEffects: {
      thickness: 'A 1.586 refractive index noticeably reduces lens edge and centre thickness compared to CR-39, keeping profiles sleek in moderate prescriptions.',
      clarity: 'An Abbe number of 30–31 means higher chromatic dispersion — sensitive wearers with strong prescriptions may notice slight colour fringing off-axis.',
      weight: 'Low density (1.20–1.22 g/cm³) combined with thinner geometry makes polycarbonate substantially lighter than CR-39.',
      impact: 'Very high impact resistance; resists shattering under shock and is widely specified for active, paediatric, and protective eyewear.',
      treatments: 'Intrinsically absorbs UV light; because bare polycarbonate is relatively soft, a factory-validated primer and hard coat are essential before AR coating.'
    },
    bestFor: ['Children’s, sports, and protective eyewear', 'Moderate prescriptions needing thinner, lightweight lenses', 'Semi-rimless frames (with proper edge finishing)'],
    watchOuts: ['Requires hard coat for scratch resistance', 'Lower Abbe number (30–31) can create peripheral dispersion in high powers'],
    images: [
      { id: 'photo-1591076482161-42ce6da69f67', alt: 'Lightweight impact-resistant polycarbonate eyewear', caption: 'Sleek, impact-ready lens profile combining 1.586 index with low density.' },
      { id: 'photo-1696346304047-18a3202f7b74', alt: 'Precision optical lens finishing environment', caption: 'Requires compatible primer and hard-coat stack for durable everyday abrasion protection.' }
    ],
    video: null
  },
  {
    id: 'mr8',
    name: 'MR-8',
    index: '≈ 1.60',
    numericIndex: 1.60,
    numericAbbe: 41,
    numericDensity: 1.30,
    family: 'Trade-grade resin',
    abbe: '≈ 41',
    density: '≈ 1.30 g/cm³',
    tag: 'High-index polymer',
    copy: 'A trade-grade high-index resin often chosen for a balance of thickness reduction and optical performance.',
    overview: 'MR-8 (1.60 thiourethane-based thermoset resin) is an industry-respected high-index substrate engineered to pair meaningful lens thinning with higher Abbe clarity and strong tensile toughness.',
    lensEffects: {
      thickness: 'At 1.60 index, lenses become visibly slimmer than CR-39 and Trivex across moderate-to-high prescriptions.',
      clarity: 'With an Abbe value near 41, MR-8 avoids the heavy colour dispersion common in 1.586 polycarbonate while maintaining a 1.60 slim profile.',
      weight: 'Despite a 1.30 g/cm³ density, the reduced lens volume keeps finished frames balanced and comfortable.',
      impact: 'High tensile strength supports grooved semi-rimless and drilled rimless frames reliably.',
      treatments: 'Bonds cleanly with multi-layer AR, hydrophobic, and UV-blocking treatments; essential to apply AR to offset higher surface reflectance.'
    },
    bestFor: ['Moderate to moderately high prescriptions (±3.00 D to ±6.00 D)', 'Rimless and semi-rimless designer frames', 'Wearers upgrading from polycarbonate for sharper peripheral optics'],
    watchOuts: ['Higher surface reflection than CR-39 if left uncoated — always pair with a quality AR coating'],
    images: [
      { id: 'photo-1653355382541-999fa44231fa', alt: 'Close-up of optical eyewear and crisp eye focus', caption: 'Balanced 1.60 thinning with high-40s Abbe optical clarity.' },
      { id: 'photo-1483412468200-72182dbbc544', alt: 'Precision lens geometry in studio lighting', caption: 'Strong tensile integrity suited to sleek rimless and minimal frames.' }
    ],
    video: null
  },
  {
    id: '167',
    name: 'High-index',
    index: '≈ 1.67',
    numericIndex: 1.67,
    numericAbbe: 31,
    numericDensity: 1.36,
    family: 'MR-7 / MR-10 grade varies',
    abbe: '≈ 30–32',
    density: '≈ 1.35–1.37 g/cm³',
    tag: 'Thinner lens potential',
    copy: 'A high-index category used to reduce lens thickness. Exact properties differ by grade.',
    overview: '1.67 high-index resins (such as MR-7 and MR-10 thiourethane grades) are designed for stronger prescriptions where lens thickness, edge protrusion, and eye magnification/minification need meaningful reduction.',
    lensEffects: {
      thickness: 'Substantially bends light at 1.67 index, creating dramatically flatter curves and thinner edges on high minus or plus powers.',
      clarity: 'Abbe number sits around 30–32, so accurate optical centration (PD and fitting height) and proper frame sizing help keep peripheral vision sharp.',
      weight: 'Higher density (~1.36 g/cm³) is offset by much smaller lens edge volume in high prescriptions.',
      impact: 'Good tensile strength in MR-10/MR-7 grades when properly edged and polished; confirm drill-mount suitability by exact resin grade.',
      treatments: 'Higher refractive index increases natural surface reflection (~6% per surface uncoated), making an anti-reflective coating strongly recommended.'
    },
    bestFor: ['High prescriptions (±4.00 D to ±8.00 D)', 'Reducing "coke-bottle" edge rings or magnification appearance', 'Sleek metal and acetate frames'],
    watchOuts: ['Uncoated 1.67 lenses show noticeable reflections — AR coating is essential', 'Lower Abbe requires accurate fitting'],
    images: [
      { id: 'photo-1743842768257-e897326cd11e', alt: 'High-index optical lens precision curvature', caption: 'High 1.67 refractive bending reduces lens edge bulk in strong prescriptions.' },
      { id: 'photo-1574258495973-f010dfbb5371', alt: 'Slim modern eyewear profile', caption: 'Pairs with anti-reflective multilayers to control higher-index surface reflectance.' }
    ],
    video: null
  },
  {
    id: '174',
    name: 'Ultra-high-index',
    index: '≈ 1.74',
    numericIndex: 1.74,
    numericAbbe: 33,
    numericDensity: 1.47,
    family: 'MR-174 trade grade',
    abbe: '≈ 32–33',
    density: '≈ 1.47 g/cm³',
    tag: 'High prescription focus',
    copy: 'An ultra-high-index resin for thinner profiles; its higher density means it is not automatically lighter.',
    overview: '1.74 ultra-high-index (MR-174) represents one of the highest-index organic optical resins commercially available, engineered specifically for very strong prescriptions where edge thickness is the primary aesthetic and ergonomic challenge.',
    lensEffects: {
      thickness: 'Maximum organic light-bending capability (1.74), producing the slimmest possible plastic lens profile for very strong myopia or hyperopia.',
      clarity: 'Abbe number of 32–33; works best when paired with aspheric/atoric optical design and smaller, well-centred frames to minimise peripheral distortion.',
      weight: 'Higher density (~1.47 g/cm³) means weight savings are only realised on genuinely high powers where edge thickness drops substantially.',
      impact: 'More brittle than 1.60 or Trivex; best mounted in sturdy full-rim frames rather than drilled rimless frames.',
      treatments: 'High natural reflectivity requires multi-layer AR coating and hard coat; tinting options are often more limited than CR-39.'
    },
    bestFor: ['Very strong prescriptions (above ±6.00 D)', 'Minimising thick edges in compact full-rim frames'],
    watchOuts: ['Not lighter than 1.60 on mild prescriptions', 'Generally unsuitable for drill-mount rimless frames; AR coating is mandatory for clarity'],
    images: [
      { id: 'photo-1791334949879-3c7ff56edbe1', alt: 'Multi-layer anti-reflective optical lens reflections', caption: 'Anti-reflective coatings are essential on 1.74 substrates to maximise light transmission.' },
      { id: 'photo-1470526446583-d0fe2363d8cb', alt: 'Precision optical inspection', caption: 'Best paired with compact full-rim frames and accurate optical centration.' }
    ],
    video: null
  },
  {
    id: 'glass',
    name: 'Mineral glass',
    index: '1.523',
    numericIndex: 1.523,
    numericAbbe: 59,
    numericDensity: 2.54,
    family: 'Inorganic glass',
    abbe: '≈ 59',
    density: '≈ 2.54 g/cm³',
    tag: 'Classic optics',
    copy: 'An inorganic optical material with high surface hardness and optical quality, balanced against greater weight and brittleness.',
    overview: 'Ophthalmic crown glass (1.523) is an inorganic silica-based optical material. Though largely replaced by lighter polymers for everyday wear, it remains unmatched in natural surface hardness and optical Abbe clarity.',
    lensEffects: {
      thickness: 'Standard 1.523 crown glass produces profiles similar to CR-39 (high-index mineral glass variants exist separately for very high powers).',
      clarity: 'Highest Abbe number (~59) among common ophthalmic substrates — virtually free of chromatic colour fringing.',
      weight: 'Density of ~2.54 g/cm³ is nearly twice as heavy as CR-39 and more than double Trivex, creating noticeable nose-pad weight.',
      impact: 'Rigid and brittle; can shatter on sharp impact unless chemically or thermally toughened, making it unsuitable for sports, kids, or rimless frames.',
      treatments: 'Naturally scratch-resistant surface; accepts vacuum-deposited AR coatings and mineral photochromic formulations cleanly.'
    },
    bestFor: ['Wearers prioritising maximum natural scratch resistance and Abbe clarity', 'High-heat or dusty environments where polymer surfaces wear rapidly'],
    watchOuts: ['Significantly heavier on the face', 'Lower impact safety than organic resins — avoid for active wear or children'],
    images: [
      { id: 'photo-1447968954315-3f0c44f7313c', alt: 'Classic eyeglasses resting on book pages', caption: 'Classic optical clarity with an Abbe number around 59.' },
      { id: 'photo-1696346304047-18a3202f7b74', alt: 'Optical laboratory surfacing and inspection', caption: 'Superior natural surface hardness balanced against higher 2.54 g/cm³ mass.' }
    ],
    video: null
  },
  {
    id: 'pmma',
    name: 'PMMA / Acrylic',
    index: '≈ 1.49',
    numericIndex: 1.49,
    numericAbbe: 56,
    numericDensity: 1.18,
    family: 'Thermoplastic polymer',
    abbe: 'Varies',
    density: '≈ 1.18 g/cm³',
    tag: 'Specialty applications',
    copy: 'A transparent thermoplastic used in selected optical applications, not a universal substitute for ophthalmic lens materials.',
    overview: 'PMMA (polymethyl methacrylate / acrylic) is a clear thermoplastic historically used in optical domes, loupes, magnifiers, and non-prescription demonstration lenses rather than modern custom-surfaced Rx eyewear.',
    lensEffects: {
      thickness: 'Refractive index around 1.49 gives optical bending comparable to CR-39.',
      clarity: 'Good visible light transmission (~92% uncoated) and low dispersion, though precision ophthalmic surfacing usually favours thermoset resins.',
      weight: 'Lightweight density (~1.18 g/cm³).',
      impact: 'Lower fracture resistance than polycarbonate or Trivex and more prone to cracking under point loads.',
      treatments: 'Softer thermoplastic surface scratches easily without a protective hard coat and has lower chemical/solvent resistance than CR-39.'
    },
    bestFor: ['Optical loupes, magnifiers, and specialty plano shields', 'Frame display demo lenses (non-prescription)'],
    watchOuts: ['Not a standard substitute for custom prescription ophthalmic eyewear', 'Sensitive to alcohol/acetone cleaners unless hard-coated'],
    images: [
      { id: 'photo-1444427169197-de497742b62d', alt: 'Clear acrylic style optical frame over white paper', caption: 'High visible transmission suited to magnifiers, shields, and display optics.' },
      { id: 'photo-1534078477103-9f6a18b3a5e2', alt: 'Display eyewear collection', caption: 'Commonly used for optical demos and specialty non-Rx optics.' }
    ],
    video: null
  }
];

export const designs = [
  ['01','Single vision','One corrective power across the lens, tailored for a specific viewing distance.','A focused solution for distance, near or intermediate vision.'],
  ['02','Bifocal','Two distinct optical zones separated by a visible segment boundary.','Clear distance and near zones in one lens.'],
  ['03','Progressive','A gradual power change from distance through an intermediate corridor to near.','Multifocal vision without a visible segment line.'],
  ['04','Aspheric','A surface profile that changes gradually to manage lens form and magnification.','Can support a flatter, more refined lens appearance.'],
  ['05','Atoric','A design that considers different surface geometry across meridians.','A more tailored approach for prescriptions with astigmatism.'],
  ['06','Occupational','A near and intermediate focused design for defined work distances.','Designed around desk, screen and task viewing needs.'],
  ['07','Digital freeform','Precision surfacing places a prescribed optical design onto a lens surface.','Enables design customisation; it describes surfacing, not a coating.']
];

export const coatings = [
  ['Hard coat','Adds a more abrasion-resistant surface layer to protect the lens in everyday use.','Scratch-resistant, never scratch-proof.'],
  ['Anti-reflective','A multilayer treatment reduces reflections from lens surfaces.','Performance depends on the coating stack and verification data.'],
  ['Hydrophobic','A top layer helps water bead and release from the surface.','Does not make a lens self-cleaning.'],
  ['Oleophobic','A surface treatment helps reduce adhesion of oils and fingerprints.','Cleaning is still required.'],
  ['Anti-static','A coating layer can help reduce static attraction of dust.','Availability varies by coating system.'],
  ['UV filtering','UV performance depends on the substrate and applied treatment.','Product-specific spectral verification is required.'],
  ['Blue filtering','A spectral treatment selectively attenuates portions of visible blue-violet light.','Claims require measured spectral transmission data.']
];

export const glossary = [
  ['Abbe number','A measure associated with how strongly a material disperses light.'],
  ['Birefringence','A difference in refractive behaviour by direction, which can affect perceived optical quality.'],
  ['Focimeter','An instrument used to measure the optical power of a lens.'],
  ['Freeform','A digitally controlled surfacing method for producing a customised lens surface.'],
  ['Refractive index','A measure of how light propagates through a material; higher index can enable thinner designs.'],
  ['Semi-finished blank','A lens blank with one optical surface prepared, intended for prescription surfacing.'],
  ['Transmission','The proportion of light passing through a lens across a wavelength range.']
];
