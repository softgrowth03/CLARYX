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
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.8 mm',
      edgeMinus4: '5.8 mm',
      edgePlus4: '4.9 mm',
      slimNote: 'Baseline 1.498 reference'
    },
    images: [
      { id: '/images/mat-cr39-1.jpg', alt: 'Classic round tortoiseshell optical eyeglasses with CR-39 resin lenses on natural linen', caption: 'Everyday single-vision clarity with minimal peripheral colour dispersion.' },
      { id: '/images/mat-cr39-2.jpg', alt: 'Full-rim round black optical frames resting above an open reading book', caption: 'Full-rim frame pairing ideal for standard 1.498 CR-39 substrates.' }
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
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.3 mm',
      edgeMinus4: '5.2 mm',
      edgePlus4: '4.4 mm',
      slimNote: '~10% thinner profile vs 1.498'
    },
    images: [
      { id: '/images/mat-trivex-1.jpg', alt: 'Featherweight titanium rimless drill-mounted Trivex eyewear floating over a clean white plinth', caption: 'Featherweight 1.11 g/cm³ density reduces pressure for all-day rimless wear.' },
      { id: '/images/mat-trivex-2.jpg', alt: 'Rimless titanium glasses beside a stainless optical caliper on brushed anodized aluminium', caption: 'Balanced Abbe 43–45 clarity and high drill-hole tensile strength.' }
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
    dimensions: {
      blankDia: '65 / 70 / 72 mm',
      centerMin: '1.5 mm',
      edgeMinus4: '5.0 mm',
      edgePlus4: '4.3 mm',
      slimNote: '~14% thinner profile vs 1.498'
    },
    images: [
      { id: '/images/mat-156-1.jpg', alt: 'Dark acetate rectangular mid-index prescription glasses beside an aluminum case on stone', caption: 'Mid-index options fit everyday full-rim optical collections cleanly.' },
      { id: '/images/mat-156-2.jpg', alt: 'Translucent amber full-rim acetate optical glasses on crisp white studio ground', caption: 'Verify formulation-specific optical and UV properties per supplier datasheet.' }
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
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.3 mm',
      edgeMinus4: '4.7 mm',
      edgePlus4: '4.1 mm',
      slimNote: '~19% thinner profile vs 1.498'
    },
    images: [
      { id: '/images/mat-poly-1.jpg', alt: 'Clear high-impact polycarbonate wrap optical eyewear on dark slate stone', caption: 'Sleek impact-ready lens profile combining 1.586 index with low density.' },
      { id: '/images/mat-poly-2.jpg', alt: 'Interchangeable tinted and clear shatter-resistant polycarbonate shield lenses', caption: 'High shatter resistance requiring primer and hard coat for surface durability.' }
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
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.3 mm',
      edgeMinus4: '4.5 mm',
      edgePlus4: '3.9 mm',
      slimNote: '~22% thinner profile vs 1.498'
    },
    images: [
      { id: '/images/mat-mr8-1.jpg', alt: 'Minimalist matte steel semi-rimless nylor eyeglasses with green-blue MR-8 AR reflection', caption: 'Balanced 1.60 thinning paired with clean ≈41 Abbe clarity.' },
      { id: '/images/mat-mr8-2.jpg', alt: 'Rectangular metal optical frame casting crisp optical shadow refraction on warm surface', caption: 'Strong thiourethane tensile strength suited to sleek semi-rimless mounts.' }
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
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.2 mm',
      edgeMinus4: '4.0 mm',
      edgePlus4: '3.6 mm',
      slimNote: '~31% thinner profile vs 1.498'
    },
    images: [
      { id: '/images/mat-167-1.jpg', alt: 'Macro angle of ultra-thin 1.67 high-index lens bevels mounted in brushed metal rimless frames', caption: 'High 1.67 refractive bending reduces lens edge bulk in strong prescriptions.' },
      { id: '/images/mat-167-2.jpg', alt: 'Slim metallic double-bridge optical eyewear resting flat over technical paperwork', caption: 'Pairs with anti-reflective multilayers to control higher-index reflectance.' }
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
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.1 mm',
      edgeMinus4: '3.6 mm',
      edgePlus4: '3.3 mm',
      slimNote: '~38% thinner profile vs 1.498'
    },
    images: [
      { id: '/images/mat-174-1.jpg', alt: 'Compact wire-frame eyeglasses alongside an ultra-thin bare 1.74 lens disc showing AR sheen on dark slate', caption: '1.74 refractive bending delivers maximum slimming for compact full-rim frames.' },
      { id: '/images/mat-174-2.jpg', alt: 'Split visual comparison showing untreated reflective glass beside clear multi-layer AR coated optics', caption: 'Anti-reflective coatings are essential on 1.74 substrates to maximise light transmission.' }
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
    dimensions: {
      blankDia: '60 / 65 / 70 mm',
      centerMin: '2.0 mm',
      edgeMinus4: '5.7 mm',
      edgePlus4: '4.8 mm',
      slimNote: '1.523 optical crown glass'
    },
    images: [
      { id: '/images/mat-glass-1.jpg', alt: 'Heritage round tortoiseshell frames beside polished clear mineral crown glass lens blanks on travertine stone', caption: 'Classic optical clarity with ≈59 Abbe number and high natural hardness.' },
      { id: '/images/mat-glass-2.jpg', alt: 'Precision optical crown glass prism splitting light rays cleanly across dark studio backdrop', caption: 'Exceptional refractive purity balanced against higher ≈2.54 g/cm³ glass mass.' }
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
    dimensions: {
      blankDia: '50 / 65 / 75 mm',
      centerMin: '2.0 mm',
      edgeMinus4: '6.0 mm',
      edgePlus4: '5.1 mm',
      slimNote: 'Specialty non-Rx benchmark'
    },
    images: [
      { id: '/images/mat-pmma-1.jpg', alt: 'Crystal-clear cast PMMA acrylic magnifier lens alongside transparent sample blocks in cyan light', caption: 'High visible transmission suited to magnifiers, shields, and display optics.' },
      { id: '/images/mat-pmma-2.jpg', alt: 'Precision compact optical triplet inspection loupe resting on matte studio bench', caption: 'Commonly used for optical demos, magnifiers, and specialty non-Rx optics.' }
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

export const manufacturingSteps = [
  {
    num: '01',
    id: 'rx-review',
    stage: 'prep',
    stageLabel: 'Order & Blank Prep',
    title: 'Order & Rx Verification',
    shortTitle: 'Order & Rx review',
    shortDesc: 'Verify prescription, design, index, coating, frame & fitting data',
    description:
      'Every order starts with digital prescription validation, frame-shape tracing, pupillary distance (PD), fitting height, vertex distance, pantoscopic tilt, and wrap angle verification before blank calculation begins.',
    img: '/images/mfg-step-01.jpg',
    alt: 'Optical verification workstation with traced eyeglass frame, precision caliper, trial lenses, and wireframe surface mapping',
    equipment: '3D Frame Tracer & LMS Software',
    inputs: 'Sphere, cylinder, axis, add power, monocular PD & box dimensions',
    checkpoint: 'Confirmed Rx feasibility, minimum edge/centre thickness & decentration map',
    tolerance: '±0.5 mm decentration & PD alignment',
    mechanism:
      'Lab Management Software (LMS) translates the practitioner’s prescription and optical tracer coordinates (A-box, B-box, DBL, and effective diameter) into a mathematical 3D target lens profile.',
    opticalImpact:
      'Prevents induced horizontal or vertical prism errors, ensures the progressive corridor aligns cleanly with the wearer’s pupil, and optimizes blank diameter so lenses remain as thin as possible.',
    processControl:
      'Automated rule checks flag incompatible base curves, insufficient minimum edge thickness on rimless/grooved mounts, or missing monocular fitting parameters before machining is authorized.',
    controls: [
      '3D mechanical or optical groove tracing of the chosen eyewear frame',
      'Position-of-wear compensation (vertex distance, pantoscopic tilt, wrap)',
      'Minimum centre and edge thickness simulation per substrate index'
    ],
    checks: [
      'Verified R/L meridian transposition and cylinder axis convention',
      'Confirmed progressive corridor height fits inside frame B-measurement',
      'Assigned unique job tray barcode & blank SKU allocation'
    ]
  },
  {
    num: '02',
    id: 'blank-selection',
    stage: 'prep',
    stageLabel: 'Order & Blank Prep',
    title: 'Optical Blank Selection',
    shortTitle: 'Blank selection',
    shortDesc: 'Select finished or semi-finished blank matching curve & diameter',
    description:
      'Finished stock blanks come with both optical surfaces pre-formed, while custom Rx orders pull a semi-finished blank matching the required substrate index (CR-39, Trivex, 1.59 Polycarbonate, MR-8, 1.67, or 1.74), front base curve, and effective diameter.',
    img: '/images/mfg-step-02.jpg',
    alt: 'Crystal-clear circular optical lens blanks arranged in ascending edge thickness on an anodized laboratory tray',
    equipment: 'Automated Blank Inventory & Base-Curve Selector',
    inputs: 'Material index, front base curve, blank diameter & lot batch code',
    checkpoint: 'Verified substrate clarity, zero internal bubbles, and clean lot traceability',
    tolerance: 'Base curve matched within ±0.12 D',
    mechanism:
      'Semi-finished blanks already feature an optically smooth, pre-moulded or cast front convex curve (base curve) paired with excess back thickness waiting to be sculpted to the exact prescription.',
    opticalImpact:
      'Selecting the optimal front base curve keeps oblique astigmatism low across off-axis gaze angles, minimizes distracting magnification or minification, and balances lens thickness with frame wrap.',
    processControl:
      'Barcode verification links every lens puck back to its upstream polymer casting or injection-moulding batch, verifying refractive index grade, photochromic catalyst dye lot, and UV additive integrity.',
    controls: [
      'Ocular base curve chart matching Rx sphere-plus-cylinder sum',
      'Crib diameter calculation with safety margin for nasal decentration',
      'Substrate lot verification before pulling from climate-controlled racks'
    ],
    checks: [
      'Zero internal inclusions, bubbles, striae, or edge delamination',
      'Verified front surface radius against LMS calculation ticket',
      'Full raw-material batch number logged to wearer order ID'
    ]
  },
  {
    num: '03',
    id: 'blocking',
    stage: 'prep',
    stageLabel: 'Order & Blank Prep',
    title: 'Precision Optical Blocking',
    shortTitle: 'Blocking',
    shortDesc: 'Secure the blank for accurate optical alignment and surfacing',
    description:
      'A removable protective tape shields the finished front convex surface while a calibrated alloy or UV-curable block is bonded accurately onto the front geometry, referencing optical centre and prism orientation for CNC clamping.',
    img: '/images/mfg-step-03.jpg',
    alt: 'Clear lens blank secured inside an anodized optical blocking chuck with protective blue surface film and alloy centre block',
    equipment: 'Automated Optical Blocker & Protective Taping Unit',
    inputs: 'Prism reference axis, optical centre coordinates & chuck taper torque',
    checkpoint: 'Coaxial front-curve alignment checked before generator transfer',
    tolerance: 'Runout < 10 µm · Axis registration ±0.5°',
    mechanism:
      'After applying uniform electrostatic blue surface film to guard against tool scratches, the blocker injects low-melting metal alloy (or UV wax) into a precision ring adapter anchored concentrically to the front curve.',
    opticalImpact:
      'Even a slight tilt or decentering during blocking translates directly into unwanted prismatic error or wrong cylinder axis during CNC cutting—precise blocking locks front and back optical axes together.',
    processControl:
      'Temperature-monitored alloy or UV curing prevents thermal stress/warpage on thin or thermoplastic polycarbonate blanks while guaranteeing zero slip under high-torque CNC turning forces.',
    controls: [
      'Bubble-free protective adhesive film applied over front convex curve',
      'Optical alignment camera locking block centre to prism reference point',
      'Controlled alloy/wax cooling dwell prior to machine chucking'
    ],
    checks: [
      'Firm mechanical bond passing automated wobble and coaxiality test',
      'Clean tape edge integrity with zero particulate trapped underneath',
      'Laser chuck orientation notch verified before loading into generator'
    ]
  },
  {
    num: '04',
    id: 'surfacing',
    stage: 'surfacing',
    stageLabel: 'Surfacing & Polish',
    title: 'Freeform CNC Surfacing',
    shortTitle: 'Surfacing / freeform',
    shortDesc: 'Generate required back-surface prescription geometry',
    description:
      'Multi-axis CNC diamond-point generators mill and turn the back surface to micron tolerances—sculpting sphere, cylinder, progressive corridor, aspheric, or atoric point-cloud geometry directly onto the blocked blank.',
    img: '/images/mfg-step-04.jpg',
    alt: 'Inside a CNC freeform optical generator with a diamond-point spindle machining concentric lens surfaces under fine coolant mist',
    equipment: '3-Axis CNC Freeform Diamond-Point Generator',
    inputs: 'Digital back-surface SDF point cloud & cribbed blank diameter',
    checkpoint: 'Back-surface sagitta geometry and centre thickness verified within tolerance',
    tolerance: 'Surface accuracy ±1–2 µm (1–2 nanometres Ra target post-polish)',
    mechanism:
      'First a carbide/PCD milling cutter cribs the blank diameter and removes bulk stock; then a single-crystal natural or synthetic diamond fast-tool servo oscillates thousands of times per minute synchronized with spindle rotation.',
    opticalImpact:
      'Places complex, asymmetric progressive or atoric power gradients right on the back surface closest to the eye—widening the corridor field of view and reducing peripheral swim distortion.',
    processControl:
      'Continuous closed-loop coolant temperature control prevents heat buildup that would smear soft polymers (like Polycarbonate) or micro-fracture brittle high-index resins during diamond turning.',
    controls: [
      'High-density SDF point cloud calculated to 0.01 D back-vertex increment',
      'Precision diamond-tip wear tracking with automated cutter compensation',
      'Closed-loop filtered coolant temperature & swarf evacuation spray'
    ],
    checks: [
      'Automated tactile probe checks actual centre thickness post-cut',
      'Smooth spiral turning toolpaths without chatter steps or tears',
      'Immediate digital surface profile match against Rx ticket'
    ]
  },
  {
    num: '05',
    id: 'polishing',
    stage: 'surfacing',
    stageLabel: 'Surfacing & Polish',
    title: 'Wet Fining & Optical Polishing',
    shortTitle: 'Fining & polishing',
    shortDesc: 'Refine surfaced optics to clear optical finish',
    description:
      'Compliant soft-lap polishing heads paired with temperature-controlled optical polishing slurry remove microscopic machining marks from the freeform surface, restoring crystalline transmission without altering prescription power.',
    img: '/images/mfg-step-05.jpg',
    alt: 'Articulated soft polishing pads applying milky optical polishing slurry onto a wet transparent lens inside a stainless lab station',
    equipment: 'CNC Soft-Lap Orbiter & Slurry Circulation System',
    inputs: 'Pad compliance, slurry Baume concentration, dwell pressure & cycle time',
    checkpoint: 'Defect-free specular polish free of haze, orange peel, or swirl marks',
    tolerance: 'Sub-2 nm RMS micro-roughness · Zero optical power drift',
    mechanism:
      'Unlike rigid cast-iron laps used in older conventional Rx labs, freeform polishers use pneumatically cushioned flexible foam/polyurethane petals engineered to conform dynamically to non-spherical progressive contours.',
    opticalImpact:
      'Transforms the finely matte diamond-turned surface into mirror-clear optical transmission; uniform material removal preserves subtle corridor micro-curves and eliminates scatter glare at night.',
    processControl:
      'Slurry specific gravity (Baume), pH, chilled temperature, and pad replacement intervals are strictly regulated—along with substrate-tailored pressure curves for Polycarbonate vs. thermoset CR-39 and MR-8.',
    controls: [
      'Dual-stage compliant pad geometry matched to concave radius curvature',
      'Recirculated temperature-chilled alumina or colloidal silica slurry',
      'Pressure modulation profile across optical centre vs. thin periphery'
    ],
    checks: [
      'Bright-light oblique reflection check for complete machining mark removal',
      'De-blocking followed by protective film peel with zero thermal stress rings',
      'Thickness re-measurement confirming exact micron stock removal'
    ]
  },
  {
    num: '06',
    id: 'coating',
    stage: 'finishing',
    stageLabel: 'Coating & Quality QC',
    title: 'Cleaning & Multi-Layer Coating',
    shortTitle: 'Cleaning & coating',
    shortDesc: 'Apply compatible hard coat, AR & topcoat layers',
    description:
      'Surfaced lenses undergo multi-bath ultrasonic deionized cleaning and thermal curing before dip/spin abrasion-resistant hard coating and high-vacuum thin-film PVD deposition of anti-reflective, UV, and hydrophobic/oleophobic topcoats.',
    img: '/images/mfg-step-06.jpg',
    alt: 'Cleanroom vacuum thin-film coating deposition chambers used for optical anti-reflective multilayer stacks',
    equipment: 'Ultrasonic Line, Dip Hard-Coater & High-Vacuum PVD Chamber',
    inputs: 'Substrate primer compatibility, curing profile & nanometre layer stack thickness',
    checkpoint: 'Cross-hatch adhesion, Bayer abrasion & residual reflection spectrum verified',
    tolerance: 'Thin-film layer uniformity ±1–2 nm across lens dome',
    mechanism:
      'First an index-matched polysiloxane hard coat (with flexibility primer where required on Polycarbonate) protects against scratches. Inside high-vacuum chambers, alternating low/high refractive metal oxides evaporate onto rotating domes to cancel glare via destructive interference.',
    opticalImpact:
      'Elevates visible light transmission from ~90–92% up toward 99%, removes distracting ghost reflections during night driving, and creates a slick surface energy barrier against water and oil smudges.',
    processControl:
      'Strict cleanroom filtration, ion-beam plasma surface activation before PVD cycles, and substrate-tuned UV/thermal ovens prevent coating craze lines caused by CTE mismatch.',
    controls: [
      'Multi-tank ultrasonic surfactant & deionized rinse sequence with zero water spotting',
      'Index-matched thermal/UV curable hard coat with cleanroom laminar flow',
      'Quartz-crystal thickness monitoring during electron-beam PVD deposition'
    ],
    checks: [
      'Spectrophotometer verification of residual AR hue and UV cutoff curves',
      'Standardized Bayer abrasion & cross-hatch tape adhesion witness testing',
      'Contact-angle goniometry confirming hydrophobic and oleophobic beading'
    ]
  },
  {
    num: '07',
    id: 'verification',
    stage: 'finishing',
    stageLabel: 'Coating & Quality QC',
    title: 'Laser Marking & Focimetry Check',
    shortTitle: 'Marking & verification',
    shortDesc: 'Check power, cylinder/axis, layout & cosmetic quality',
    description:
      'Coated uncut lenses are inspected under automated lensometers (focimeters) and dark-field illumination to confirm vertex power, cylinder axis, progressive fitting cross, subtle laser micro-engravings, and zero surface blemishes.',
    img: '/images/mfg-step-07.jpg',
    alt: 'Precision optical focimeter instrument used to verify sphere, cylinder, axis, and optical alignment on finished lenses',
    equipment: 'Automated Mapper / Focimeter & Polariscope',
    inputs: 'ISO 8980 vertex power tolerance, axis tolerance & fitting cross position',
    checkpoint: 'Verified optical power & layout ink-marked accurately for frame glazing',
    tolerance: 'ISO 8980-1 / 8980-2 (±0.12 D power · ±2°–7° axis)',
    mechanism:
      'Multi-beam automated wavefront mappers sample dozens of grid points across distance, intermediate, and near zones simultaneously—while cold-laser etching places permanent semi-visible alignment engravings (17 mm left/right of prism reference).',
    opticalImpact:
      'Guarantees that the prescription reaching the wearer matches the doctor’s refraction and locks optical centration stamps cleanly so edging machines never twist a cylinder axis.',
    processControl:
      'Any lens showing micro-pits, coating orange peel, internal birefringence stress patterns, or out-of-spec add power is quarantined before costly precision edging takes place.',
    controls: [
      'High-intensity halogen & dark-field booth cosmetic inspection',
      'Automated focimetry across Distance Reference Point (DRP) & Near zone',
      'Pad-printed progressive fitting cross aligned to micro-engraved axes'
    ],
    checks: [
      'Sphere, cylinder, axis, add power, and prism inside ISO 8980 pass windows',
      'Sharp micro-engraving legibility showing corridor length & index code',
      'Crossed-polarizer check confirming balanced internal stress distribution'
    ]
  },
  {
    num: '08',
    id: 'edging',
    stage: 'finishing',
    stageLabel: 'Coating & Quality QC',
    title: 'Precision Edging & Glazing',
    shortTitle: 'Edging & fitting',
    shortDesc: 'Trace and edge lens to frame shape, bevel/groove & mount',
    description:
      'Using the 3D frame trace, multi-wheel diamond optical edgers profile the lens contour and mill the custom V-bevel, step-bevel, or nylor groove required before opticians glaze and tighten the lenses safely into the frame.',
    img: '/images/mfg-step-08.jpg',
    alt: 'Optical technician beside a water-cooled lens edger inspecting newly beveled eyeglasses during frame glazing',
    equipment: 'CNC Multi-Wheel Patternless Edger & Glazing Bench',
    inputs: 'Frame 3D groove trace, base-curve bevel placement & edge polish mode',
    checkpoint: 'Balanced tensionless fit inside full-rim, semi-rimless, or rimless chassis',
    tolerance: 'Contour accuracy ±0.05 mm · Pin bevel smooth chamfer',
    mechanism:
      'A sticky hydrophobic-safe edging chuck holds the coated lens without twisting slick AR layers; diamond roughing, finishing, V-bevel/grooving, and buffing wheels profile the exact frame outline with continuous coolant flushing.',
    opticalImpact:
      'Preserves cylinder axis alignment down to the degree while positioning the frame bevel forward or back along thicker edges so aesthetics stay sleek and lenses never distort frame bridge geometry.',
    processControl:
      'Specially formulated anti-slip edging pads prevent axis rotation on slippery oleophobic topcoats, while substrate-matched grinding feeds eliminate edge chipping on high-index or delicate rimless drill mounts.',
    controls: [
      'Hydrophobic grip chuck pad preventing AR twisting torque marks',
      'Base-curve / front-edge-guided bevel profile optimization',
      'Micro-safety bevel chamfering & controlled semi-rimless nylor grooving'
    ],
    checks: [
      'Zero frame eyewire stress or warping when screws/nylor line sit flush',
      'Crisp, chip-free rim polish & snug corner seating in acetate or metal',
      'Final mounted pupil heights verified against alignment grid chart'
    ]
  },
  {
    num: '09',
    id: 'dispatch',
    stage: 'finishing',
    stageLabel: 'Coating & Quality QC',
    title: 'Final Inspection & Dispatch',
    shortTitle: 'Final inspection & dispatch',
    shortDesc: 'Verify matched pair, lot traceability & packaging',
    description:
      'Finished eyewear pairs undergo cleanroom final alignment, hinge/nose-pad symmetry verification, stress polariscopy check, matched-pair focimetry confirmation, and barcode batch traceability sealing prior to safe dispatch.',
    img: '/images/mfg-step-09.jpg',
    alt: 'Cleanroom optical quality engineers performing final inspection of finished precision optics before dispatch',
    equipment: 'Inspections Booth, Ultrasonic Finisher & Batch Barcode System',
    inputs: 'Matched R/L prescription validation, four-point frame bench alignment & lot ID',
    checkpoint: 'Final release sign-off with full lot & order traceability record',
    tolerance: 'Zero cosmetic defects at 40 cm inspection distance',
    mechanism:
      'Trained opticians remove fitting alignment stamps cleanly, balance temple symmetry on a four-point bench plate, re-check final vertex Rx inside the mounted frame, and archive optical batch lot logs.',
    opticalImpact:
      'Confirms the entire optical system—lens power, axis stability, hinge tilt, nosepad splay, and coating clarity—delivers effortless comfortable vision straight out of the protective pouch.',
    processControl:
      'Clean lint-free microfiber wrapping, rigid protective sleeves, and serialized order packets protect coated optics from thermal swings and abrasion throughout shipping.',
    controls: [
      'Final mounted focimetry check of Right and Left lenses in frame',
      'Four-point table bench alignment of frame front, temples, and bridge',
      'Serialized batch traceability label linking raw blank through coating run'
    ],
    checks: [
      'Spotless hydrophobic surface free of residues or assembly micro-scratches',
      'Correct accessory kit, coating authenticity card & digital Rx verification report',
      'Approved sign-off before protective sealed packaging dispatch'
    ]
  }
];

export const visionConditions = [
  {
    num: '01',
    id: 'myopia',
    title: 'Myopia (Nearsightedness)',
    shortTitle: 'Myopia',
    tag: 'Distant focus blur',
    focalStatus: 'Light focuses IN FRONT of the retina',
    rxSign: 'Concave (− D) diverging lens',
    shortDesc: 'Close objects appear clear while distant signs, faces, and boards blur out.',
    whyItOccurs:
      'Myopia happens when the eyeball grows slightly longer front-to-back than ideal, or when the cornea and crystalline lens bend incoming light rays too steeply. As a result, parallel rays from distant objects converge to a focal point inside the vitreous cavity before reaching the retina.',
    visualCause:
      'Elongated axial eyeball length or excessive corneal refractive power converges distant rays early, projecting a wide blur circle onto the fovea instead of a crisp point.',
    howLensHelps:
      'A concave (minus-dioptre, thinner centre / thicker edge) ophthalmic lens gently diverges parallel incoming light before it enters the cornea, shifting the focal plane backward onto the retina.',
    symptoms: [
      'Blurry road signs, cinema screens, or classroom boards at distance',
      'Squinting frequently to sharpen faraway details',
      'Clear near reading vision without strain at close desk distance'
    ],
    opticalNotes: [
      'Higher minus prescriptions benefit strongly from 1.60 MR-8, 1.67, or 1.74 high-index substrates to keep lens edges thin.',
      'Aspheric geometry flattens the front surface and reduces the inward "minified eye" appearance behind thick minus frames.',
      'Multi-layer anti-reflective (AR) coatings help prevent bright night headlight halos and stray surface glare.'
    ],
    recommendedOptions: ['Single vision (−)', 'Aspheric design', '1.60 / 1.67 / 1.74 High-index']
  },
  {
    num: '02',
    id: 'hypermetropia',
    title: 'Hypermetropia / Hyperopia (Farsightedness)',
    shortTitle: 'Hypermetropia',
    tag: 'Near effort & strain',
    focalStatus: 'Light aims BEHIND the retina',
    rxSign: 'Convex (+ D) converging lens',
    shortDesc: 'Near reading or screen work causes rapid fatigue and blur, especially over long sessions.',
    whyItOccurs:
      'Hypermetropia occurs when the eyeball is slightly shorter front-to-back or when the cornea has a flatter curvature than average. Incoming light rays do not bend enough by the time they reach the back wall of the eye, placing their natural focal point behind the retina.',
    visualCause:
      'Short axial eye geometry or weaker corneal focusing power causes rays to strike the retina while still converging toward a theoretical focal point behind the sclera.',
    howLensHelps:
      'A convex (plus-dioptre, fuller centre / thinner edge) lens begins converging incoming light before it reaches the cornea, pulling the focal point forward cleanly onto the retina without exhausting the eye’s ciliary muscles.',
    symptoms: [
      'Tired eyes, frontal headaches, or aching temples after reading or laptop work',
      'Near text slipping in and out of sharp focus by evening',
      'Constant unconscious focusing effort even at intermediate distances'
    ],
    opticalNotes: [
      'Aspheric and atoric convex designs reduce outward peripheral magnification ("bug-eye" effect) on higher plus powers.',
      'Lightweight mid- and high-index materials keep centre thickness sleek and trim bridge weight.',
      'Balanced frame selection with accurate optical centration limits thick upper/inner nasal rims.'
    ],
    recommendedOptions: ['Single vision (+)', 'Aspheric profile', 'Trivex / 1.60 MR-8']
  },
  {
    num: '03',
    id: 'astigmatism',
    title: 'Astigmatism (Meridian Asymmetry)',
    shortTitle: 'Astigmatism',
    tag: 'Dual-plane distortion',
    focalStatus: 'Light splits into TWO focal planes',
    rxSign: 'Toric / Atoric Cylinder (Cyl × Axis)',
    shortDesc: 'Vertical and horizontal details stretch, ghost, or streak at both near and distance.',
    whyItOccurs:
      'Instead of curving uniformly like a sphere, the cornea (or internal lens) in an astigmatic eye is slightly steeper along one meridian and flatter along the perpendicular 90° meridian—similar to the side curve of a rugby ball. Because each direction bends light differently, no single focal point forms on the retina.',
    visualCause:
      'Unequal refractive power across perpendicular corneal meridians forces vertical rays and horizontal rays to converge at two separated depths rather than meeting at one point.',
    howLensHelps:
      'A toric or digital atoric lens pairs cylindrical corrective power with a custom optical axis orientation—compensating differently along each meridian so both light planes merge onto a single sharp retinal image.',
    symptoms: [
      'Halos, starburst streaks, or doubled outlines around traffic lights at night',
      'Letters appearing vertically or horizontally smeared on high-contrast screens',
      'Eye fatigue or tilting the head slightly to clarify fine lines'
    ],
    opticalNotes: [
      'Digital freeform atoric surfacing tailors curvature across every oblique angle rather than just two axes.',
      'Mid-to-high Abbe number substrates (CR-39, Trivex, 1.60 MR-8) minimize peripheral colour fringing in high-cylinder orders.',
      'Exact axis registration during blocking and edging (within ±1–2°) is vital for distortion-free wear.'
    ],
    recommendedOptions: ['Atoric toric Rx', 'High-Abbe optics', 'Freeform AR coated']
  },
  {
    num: '04',
    id: 'presbyopia',
    title: 'Presbyopia (Loss of Near Accommodation)',
    shortTitle: 'Presbyopia',
    tag: 'Age-related near focus shift',
    focalStatus: 'Near rays focus BEHIND the retina',
    rxSign: 'Progressive (+ Add) / Multifocal lens',
    shortDesc: 'Reading small text requires holding phones or menus farther away, typically after age 40.',
    whyItOccurs:
      'Presbyopia is a natural biological shift rather than an eyeball shape irregularity. Starting in the early-to-mid 40s, proteins inside the internal crystalline lens gradually stiffen and lose elasticity, limiting how much the lens can bulge when focusing on diverging light rays from close objects.',
    visualCause:
      'Reduced flexibility of the ageing internal crystalline lens weakens close-range accommodation amplitude, leaving divergent rays from 35–40 cm objects focused behind the retinal plane.',
    howLensHelps:
      'Adding calibrated plus power (+ Add) in the lower viewing zone of a progressive, office/occupational, or bifocal lens provides the extra bending power the crystalline lens can no longer supply—yielding smooth focus from far to desk to near.',
    symptoms: [
      'Holding menus, watches, or phone screens at arm’s length to read small print',
      'Needing noticeably brighter lamps to see fine craftwork or book text',
      'Blurred transition when glancing from a computer monitor up toward the room'
    ],
    opticalNotes: [
      'Freeform digital progressives eliminate visible bifocal lines and customize distance, intermediate corridor, and near width.',
      'Occupational/office designs widen the mid-range monitor and desk zones for extended studio or office hours.',
      'Precise monocular PD, fitting height, pantoscopic tilt, and vertex distance measurements optimize adaptation comfort.'
    ],
    recommendedOptions: ['Freeform Progressive', 'Digital / Office', 'Photochromic AR']
  }
];
