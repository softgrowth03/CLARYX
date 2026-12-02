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
    family: 'Standard hard plastic',
    abbe: '≈ 58',
    density: '≈ 1.32 g/cm³',
    tag: 'Crisp everyday view',
    copy: 'A classic clear plastic lens known for sharp sight and very little colour blur.',
    overview: 'CR-39 is a trusted everyday plastic lens made by pouring liquid resin into clean glass moulds. It has been a favourite for decades because it gives very sharp, natural sight and takes sun tints smoothly.',
    lensEffects: {
      thickness: 'At 1.498 index, it bends light gently, so stronger prescriptions (above ±3.00 D) look noticeably thicker at the edges or centre.',
      clarity: 'An Abbe score around 58 keeps sight very crisp, with almost no rainbow colour edges even near the sides of the lens.',
      weight: 'Medium weight (~1.32 g/cm³). Feels comfortable in mild prescriptions, though heavier than polycarbonate or Trivex in high powers.',
      impact: 'Strong enough for everyday full-rim frames, but less tough than polycarbonate or Trivex; not ideal for rimless frames.',
      treatments: 'Takes scratch coats, anti-glare layers, and sun tints easily. Needs an added UV treatment for full sun-ray blocking.'
    },
    bestFor: ['Mild prescriptions (±0.25 D to ±2.50 D)', 'People who want very clean, sharp side vision', 'Full-rim glasses and tinted sunglasses'],
    watchOuts: ['Looks thicker in stronger prescriptions', 'Not the best choice for rimless frames or sports safety'],
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.8 mm',
      edgeMinus4: '5.8 mm',
      edgePlus4: '4.9 mm',
      slimNote: 'Standard 1.498 thickness'
    },
    images: [
      { id: '/images/mat-cr39-1.jpg', alt: 'Classic round tortoiseshell glasses with clear CR-39 lenses on fabric', caption: 'Crisp everyday clarity with minimal colour blur at the edges.' },
      { id: '/images/mat-cr39-2.jpg', alt: 'Full-rim round black glasses resting above an open book', caption: 'Full-rim frame style that pairs well with standard 1.498 CR-39 lenses.' }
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
    family: 'Light impact-safe plastic',
    abbe: '≈ 43–45',
    density: '≈ 1.11 g/cm³',
    tag: 'Featherlight & tough',
    copy: 'A very light, shatter-resistant lens that gives clearer sight than standard polycarbonate.',
    overview: 'Trivex is a modern cast plastic built to be both super light (~1.11 g/cm³) and impact-tough, while still keeping vision clearer and sharper than polycarbonate.',
    lensEffects: {
      thickness: 'At ~1.53 index, lenses sit slightly thinner than CR-39 and a touch thicker than polycarbonate for the same power.',
      clarity: 'An Abbe score of 43–45 keeps both centre and side vision sharp, with far less colour fringing than polycarbonate.',
      weight: 'One of the lightest lens materials made (~1.11 g/cm³), so frames feel gentle on your nose all day.',
      impact: 'Very strong against hits and drops. Holds screw and drill holes cleanly without cracking in rimless frames.',
      treatments: 'Blocks UV light naturally and works smoothly with scratch coats, anti-glare layers, and light-changing tints.'
    },
    bestFor: ['Rimless and half-rim frames', 'Kids, active lifestyles, and safety glasses', 'Mild-to-medium prescriptions needing low weight and crisp sight'],
    watchOuts: ['Edges still get thicker than 1.60 or 1.67 in strong powers above ±4.00 D'],
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.3 mm',
      edgeMinus4: '5.2 mm',
      edgePlus4: '4.4 mm',
      slimNote: '~10% thinner than CR-39'
    },
    images: [
      { id: '/images/mat-trivex-1.jpg', alt: 'Featherlight rimless Trivex glasses on a clean white stand', caption: 'Ultra-light 1.11 g/cm³ material reduces nose pressure in rimless frames.' },
      { id: '/images/mat-trivex-2.jpg', alt: 'Rimless glasses beside a measuring gauge on brushed metal', caption: 'Crisp Abbe 43–45 clarity paired with strong drill-hole durability.' }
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
    family: 'Value mid-thin plastic',
    abbe: 'Varies by brand',
    density: 'Varies by brand',
    tag: 'Everyday slim step-up',
    copy: 'A budget-friendly step thinner than CR-39. Exact quality varies by maker.',
    overview: 'Mid-index (~1.56) lenses sit between basic CR-39 (1.498) and 1.60 high-index lenses. Because different factories use slightly different mixes, checking the brand’s spec sheet is always smart.',
    lensEffects: {
      thickness: 'Bends light a bit faster than CR-39, trimming mild edge or centre thickness without jumping up in cost.',
      clarity: 'Abbe clarity is usually in the mid-30s to low-40s — a practical balance between slimness and clear vision.',
      weight: 'Similar weight to CR-39, with a slightly slimmer shape.',
      impact: 'Best suited for full-rim frames; less tough against impacts than polycarbonate or Trivex.',
      treatments: 'Pairs best with a scratch-resistant hard coat and anti-glare coating for clearer daily wear.'
    },
    bestFor: ['Everyday full-rim single-vision or reading glasses', 'Mild prescriptions wanting a small slimming upgrade over CR-39'],
    watchOuts: ['Quality and UV blocking vary across makers — check exact spec sheet details'],
    dimensions: {
      blankDia: '65 / 70 / 72 mm',
      centerMin: '1.5 mm',
      edgeMinus4: '5.0 mm',
      edgePlus4: '4.3 mm',
      slimNote: '~14% thinner than CR-39'
    },
    images: [
      { id: '/images/mat-156-1.jpg', alt: 'Dark rectangular mid-index glasses beside a slim case on stone', caption: 'Mid-index lenses suit everyday full-rim frames cleanly.' },
      { id: '/images/mat-156-2.jpg', alt: 'Clear amber full-rim glasses on white studio background', caption: 'Check exact brand sheet for UV cut-off and clarity ratings.' }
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
    family: 'Impact-proof moulded plastic',
    abbe: '≈ 30–31',
    density: '≈ 1.20–1.22 g/cm³',
    tag: 'Built for impact',
    copy: 'A thin, lightweight, shatter-resistant lens that blocks UV light naturally.',
    overview: 'Polycarbonate is a tough, lightweight lens moulded under heat. It resists cracking under hard hits, making it a go-to choice for active wear, kids’ glasses, and slim everyday frames.',
    lensEffects: {
      thickness: 'Its 1.586 index trims edge and centre thickness well compared to CR-39 in mild-to-medium prescriptions.',
      clarity: 'Lower Abbe score (30–31) means strong prescriptions can show slight colour fringes when looking far off to the sides.',
      weight: 'Light (~1.20–1.22 g/cm³) and thinner, feeling noticeably lighter than standard CR-39.',
      impact: 'Very shatter-resistant; ideal for children, sports, and protective eyewear.',
      treatments: 'Blocks UV naturally. Because bare polycarbonate is soft, it must have a factory hard coat to stop scratches.'
    },
    bestFor: ['Children, sports, and safety glasses', 'Moderate prescriptions wanting thin, light lenses', 'Half-rim frames with smooth edge finishing'],
    watchOuts: ['Always needs a hard coat to prevent scratches', 'Lower Abbe score (30–31) may show slight side colour blur in high powers'],
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.3 mm',
      edgeMinus4: '4.7 mm',
      edgePlus4: '4.1 mm',
      slimNote: '~19% thinner than CR-39'
    },
    images: [
      { id: '/images/mat-poly-1.jpg', alt: 'Clear shatter-resistant wrap glasses on dark stone', caption: 'Tough 1.586 index lens combining slim look with light weight.' },
      { id: '/images/mat-poly-2.jpg', alt: 'Clear and tinted shatter-resistant shield lenses', caption: 'High impact protection finished with a hard scratch coat.' }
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
    family: 'High-index clear plastic',
    abbe: '≈ 41',
    density: '≈ 1.30 g/cm³',
    tag: 'Thin & crystal clear',
    copy: 'A popular 1.60 lens chosen for giving both a slim look and sharp vision.',
    overview: 'MR-8 is a high-grade 1.60 lens material built to give strong prescriptions a much slimmer edge while keeping clarity crisp and frames durable.',
    lensEffects: {
      thickness: 'At 1.60 index, lenses stay visibly thinner than CR-39 and Trivex across medium-to-strong prescriptions.',
      clarity: 'A strong Abbe score (~41) gives much cleaner side vision than polycarbonate while staying slim.',
      weight: 'Even at ~1.30 g/cm³, using less edge plastic keeps finished glasses balanced and light.',
      impact: 'Strong and flexible enough to hold grooved half-rim and drilled rimless frames safely.',
      treatments: 'Bonds cleanly with anti-glare, water-repelling, and UV layers. Anti-glare coating is important to reduce surface shine.'
    },
    bestFor: ['Medium-to-strong prescriptions (±3.00 D to ±6.00 D)', 'Rimless and half-rim frames', 'Upgrading from polycarbonate for sharper side sight'],
    watchOuts: ['Reflects more surface glare if left uncoated — always add anti-glare coating'],
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.3 mm',
      edgeMinus4: '4.5 mm',
      edgePlus4: '3.9 mm',
      slimNote: '~22% thinner than CR-39'
    },
    images: [
      { id: '/images/mat-mr8-1.jpg', alt: 'Minimalist metal half-rim glasses with soft blue-green anti-glare sheen', caption: 'Slim 1.60 profile paired with clear ≈41 Abbe vision.' },
      { id: '/images/mat-mr8-2.jpg', alt: 'Rectangular metal glasses casting clean light refraction on warm background', caption: 'Durable strength made for slim half-rim and rimless mounts.' }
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
    family: 'Slim high-index plastic',
    abbe: '≈ 30–32',
    density: '≈ 1.35–1.37 g/cm³',
    tag: 'Much thinner edges',
    copy: 'A high-index lens built to slim down thicker prescriptions. Feel varies by brand grade.',
    overview: '1.67 high-index lenses bend light strongly so people with higher prescriptions avoid thick lens edges or oversized eye appearance in frames.',
    lensEffects: {
      thickness: 'High 1.67 light bending creates flatter curves and much thinner edges on strong minus or plus powers.',
      clarity: 'Abbe score around 30–32 means careful eye measurements and well-sized frames help keep side vision crisp.',
      weight: 'Although slightly denser (~1.36 g/cm³), removing thick edges keeps high-power glasses light overall.',
      impact: 'Good everyday toughness; confirm rimless compatibility by specific resin grade.',
      treatments: 'Higher index reflects more surface light (~6% uncoated), so anti-glare coating is strongly recommended.'
    },
    bestFor: ['Strong prescriptions (±4.00 D to ±8.00 D)', 'Trimming thick outer lens rings or magnified eyes', 'Slim metal and acetate frames'],
    watchOuts: ['Noticeable reflections without anti-glare coating', 'Needs accurate eye centring for crisp side vision'],
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.2 mm',
      edgeMinus4: '4.0 mm',
      edgePlus4: '3.6 mm',
      slimNote: '~31% thinner than CR-39'
    },
    images: [
      { id: '/images/mat-167-1.jpg', alt: 'Close view of ultra-thin 1.67 lenses mounted in brushed metal rimless frames', caption: '1.67 light bending trims bulk in stronger prescriptions.' },
      { id: '/images/mat-167-2.jpg', alt: 'Slim double-bridge metal glasses lying over technical sheet', caption: 'Works best with anti-glare layers to cut extra surface reflection.' }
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
    family: 'Ultra-slim 1.74 plastic',
    abbe: '≈ 32–33',
    density: '≈ 1.47 g/cm³',
    tag: 'Slimmest plastic option',
    copy: 'Our thinnest plastic lens for very high prescriptions — note that higher density means it is not always lighter on mild powers.',
    overview: '1.74 ultra-high-index is among the slimmest optical plastics available, made especially for very strong prescriptions where keeping edges thin matters most.',
    lensEffects: {
      thickness: 'Bends light strongly at 1.74 index, delivering the thinnest plastic lens profile for very strong nearsighted or farsighted eyes.',
      clarity: 'Abbe score of 32–33; works best with flatter aspheric shaping and smaller frames so side views stay clean.',
      weight: 'Higher material density (~1.47 g/cm³) means weight savings mostly show up in genuinely strong prescriptions where edges shrink a lot.',
      impact: 'Less flexible than 1.60 or Trivex; best fitted inside sturdy full-rim frames rather than drilled rimless frames.',
      treatments: 'Reflects more light naturally, so a quality hard coat and multi-layer anti-glare coat are a must.'
    },
    bestFor: ['Very strong prescriptions (above ±6.00 D)', 'Keeping thick edges subtle in compact full-rim frames'],
    watchOuts: ['Not lighter than 1.60 for mild prescriptions', 'Not suited to drilled rimless frames; anti-glare coating is required'],
    dimensions: {
      blankDia: '65 / 70 / 75 mm',
      centerMin: '1.1 mm',
      edgeMinus4: '3.6 mm',
      edgePlus4: '3.3 mm',
      slimNote: '~38% thinner than CR-39'
    },
    images: [
      { id: '/images/mat-174-1.jpg', alt: 'Wire-frame glasses next to a thin 1.74 lens disc showing anti-glare sheen on dark slate', caption: '1.74 bending gives the slimmest plastic edge in small full-rim frames.' },
      { id: '/images/mat-174-2.jpg', alt: 'Side-by-side glass glare comparison showing uncoated reflections versus clear anti-glare optics', caption: 'Multi-layer anti-glare coating keeps 1.74 lenses clear and bright.' }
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
    family: 'Natural mineral glass',
    abbe: '≈ 59',
    density: '≈ 2.54 g/cm³',
    tag: 'Classic sharp glass',
    copy: 'Real optical glass with top scratch resistance and sharp clarity, though heavier and breakable.',
    overview: 'Real crown glass (1.523) offers the hardest natural surface and sharpest colour clarity available, though lighter plastics have replaced it for most active everyday glasses.',
    lensEffects: {
      thickness: 'Standard 1.523 glass is similar in thickness to CR-39.',
      clarity: 'Highest Abbe clarity score (~59) among everyday lenses — crisp view with virtually zero colour fringes.',
      weight: 'Noticeably heavy (~2.54 g/cm³) — nearly double CR-39 and over twice Trivex, which can press on the nose.',
      impact: 'Hard and brittle; can break on strong impact, so avoid for sports, kids, or rimless glasses.',
      treatments: 'Resists scratches naturally and pairs cleanly with anti-glare and sun-darkening glass treatments.'
    },
    bestFor: ['Dusty or high-heat workplaces where plastic scratches fast', 'Wearers who want maximum natural scratch resistance and crisp sight'],
    watchOuts: ['Heavy to wear all day', 'Less impact-safe than plastic lenses — not for kids or sports'],
    dimensions: {
      blankDia: '60 / 65 / 70 mm',
      centerMin: '2.0 mm',
      edgeMinus4: '5.7 mm',
      edgePlus4: '4.8 mm',
      slimNote: '1.523 standard optical glass'
    },
    images: [
      { id: '/images/mat-glass-1.jpg', alt: 'Classic tortoiseshell glasses next to clear polished glass lens blanks on stone', caption: 'Pure clarity (Abbe ≈ 59) with naturally hard glass surface.' },
      { id: '/images/mat-glass-2.jpg', alt: 'Clean optical glass prism splitting light rays across a dark background', caption: 'Crisp light clarity balanced against heavier ≈2.54 g/cm³ weight.' }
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
    family: 'Clear acrylic plastic',
    abbe: 'Varies',
    density: '≈ 1.18 g/cm³',
    tag: 'Magnifiers & demos',
    copy: 'A clear acrylic plastic used in magnifiers and display lenses rather than custom prescription glasses.',
    overview: 'PMMA (acrylic) is a light, clear plastic commonly seen in magnifiers, optical demos, and non-prescription sample lenses inside frames rather than custom everyday glasses.',
    lensEffects: {
      thickness: 'Index near 1.49 bends light similarly to CR-39.',
      clarity: 'Lets ~92% of light through cleanly when uncoated.',
      weight: 'Very light (~1.18 g/cm³).',
      impact: 'Cracks more easily under pressure or drops than polycarbonate or Trivex.',
      treatments: 'Scratches more easily unless coated and reacts poorly to harsh alcohol or acetone cleaners.'
    },
    bestFor: ['Reading magnifiers and optical inspection tools', 'Non-prescription sample lenses in frame displays'],
    watchOuts: ['Not made to replace modern custom prescription glasses', 'Avoid alcohol or harsh cleaners'],
    dimensions: {
      blankDia: '50 / 65 / 75 mm',
      centerMin: '2.0 mm',
      edgeMinus4: '6.0 mm',
      edgePlus4: '5.1 mm',
      slimNote: 'Non-prescription reference'
    },
    images: [
      { id: '/images/mat-pmma-1.jpg', alt: 'Clear acrylic magnifier lens beside clear optical blocks in cool blue light', caption: 'High light clarity suited to magnifiers and display demos.' },
      { id: '/images/mat-pmma-2.jpg', alt: 'Compact optical magnifier loupe on a matte bench', caption: 'Often used for magnifiers and specialty non-Rx tools.' }
    ],
    video: null
  }
];

export const designs = [
  ['01','Single vision','One steady power across the whole lens for one main viewing range.','Great for clear far sight, reading, or computer distance alone.'],
  ['02','Bifocal','Two clear zones—far on top and reading below—separated by a visible line.','Easy switching between far sight and close reading in one frame.'],
  ['03','Progressive','Smooth power shift from far at the top, screen use in the middle, to reading at the bottom—no line.','All-distance sight in one smooth lens without any visible dividing line.'],
  ['04','Aspheric','A flatter, smoother front curve that cuts bulging and eye magnification.','Gives strong prescriptions a slimmer, more natural look on your face.'],
  ['05','Atoric','Shaped smoothly across both directions of the lens to match astigmatism.','Gives wider, sharper vision for eyes with astigmatism.'],
  ['06','Occupational','Tuned specifically for desk, laptop, and near room distance.','Keeps long hours at screens and paperwork relaxed and comfortable.'],
  ['07','Digital freeform','Computer-guided cutting shapes the exact prescription smoothly onto the back surface.','Tailors focus zones to your exact eyes and frame—it is a shaping method, not a coating.']
];

export const coatings = [
  ['Hard coat','Adds a tough outer shield to protect plastic lenses from daily scuffs.','Makes lenses scratch-resistant (not scratch-proof).'],
  ['Anti-reflective','Ultra-thin layers cut annoying glare and reflections on both sides of the lens.','Performance depends on layer count and quality testing.'],
  ['Hydrophobic','Water-repelling top layer makes raindrops bead and roll right off.','Makes wiping quicker; still needs gentle cloth care.'],
  ['Oleophobic','Oil-repelling layer keeps fingerprints and smudges from sticking easily.','Light wipes keep lenses clean with less effort.'],
  ['Anti-static','Helps keep dust and lint from clinging to the lens surface.','Available on selected multi-layer coating packages.'],
  ['UV filtering','Blocks harmful invisible UV sun rays depending on lens material and finish.','Always confirm full UV rating on the lens sheet.'],
  ['Blue filtering','Reduces a set band of high-energy blue light from screens and indoor LEDs.','Best checked using measured light-curve charts.']
];

export const glossary = [
  ['Abbe number','A clarity score (higher is cleaner) showing how little rainbow colour blur a lens adds at the edges.'],
  ['Birefringence','Hidden internal stress in a lens that can slightly bend light unevenly.'],
  ['Focimeter','An eye-lab meter used to check the exact prescription power of a finished lens.'],
  ['Freeform','Computer-guided precision cutting that carves custom vision zones on the back of a lens.'],
  ['Refractive index','How strongly a lens bends light—higher numbers allow thinner lenses for the same prescription.'],
  ['Semi-finished blank','A lens disc with its front curve ready and extra back thickness waiting to be shaped to your prescription.'],
  ['Transmission','How much helpful light passes cleanly through the lens to your eye.']
];

export const manufacturingSteps = [
  {
    num: '01',
    id: 'rx-review',
    stage: 'prep',
    stageLabel: 'Order & Lens Prep',
    title: 'Order & Prescription Check',
    shortTitle: 'Order & Rx check',
    shortDesc: 'Check prescription numbers, lens style, frame shape & eye measurements',
    description:
      'Every pair starts with checking your prescription details, scanning the exact shape of your chosen frame, and confirming eye spacing (PD) and pupil height before selecting a lens blank.',
    img: '/images/mfg-step-01.jpg',
    alt: 'Eyeglass checking station with frame scanner, measuring gauge, trial lenses, and lens curve map',
    equipment: '3D Frame Scanner & Lab Software',
    inputs: 'Lens power, cylinder, axis, reading add, eye spacing (PD) & frame size',
    checkpoint: 'Confirmed fit, safe edge thickness, and exact eye alignment',
    tolerance: 'Within ±0.5 mm eye alignment',
    mechanism:
      'Lab software turns your eye doctor’s prescription and the scanned shape of your frame into an exact 3D map of how thick and curved the lens should be.',
    opticalImpact:
      'Makes sure your pupil looks through the exact clear sweet spot of the lens—preventing eyestrain and keeping lens edges as thin as possible.',
    processControl:
      'Automatic checks catch missing measurements or frames that are too shallow for progressive lenses before any cutting starts.',
    controls: [
      '3D scan of the inside groove of your chosen frame',
      'Adjusting for how close and angled the frame sits on your face',
      'Checking safe centre and edge thickness for your chosen material'
    ],
    checks: [
      'Double-checked left/right eye powers and astigmatism angle',
      'Confirmed reading and distance zones fit comfortably inside the frame height',
      'Assigned a tracking barcode so your pair stays matched from start to finish'
    ]
  },
  {
    num: '02',
    id: 'blank-selection',
    stage: 'prep',
    stageLabel: 'Order & Lens Prep',
    title: 'Choosing the Lens Blank',
    shortTitle: 'Blank selection',
    shortDesc: 'Pick a clear round blank matching the right material, curve & size',
    description:
      'Stock powers may use pre-made ready lenses, while custom orders pull a thick clear round lens blank matching your material (CR-39, Trivex, Polycarbonate, MR-8, 1.67, or 1.74), front curve, and frame width.',
    img: '/images/mfg-step-02.jpg',
    alt: 'Clear round optical lens blanks lined up from thin to thick on a clean lab tray',
    equipment: 'Smart Blank Stock & Curve Selector',
    inputs: 'Material index, front curve, blank width & batch code',
    checkpoint: 'Crystal-clear material checked for zero bubbles and full batch records',
    tolerance: 'Front curve matched within ±0.12 D',
    mechanism:
      'A semi-finished blank already has a smooth curved front face, with extra thickness on the back waiting to be carved to your exact eyesight.',
    opticalImpact:
      'Picking the right front curve reduces side-view distortion and keeps lenses from bulging outward or looking bulky.',
    processControl:
      'Scanning the blank barcode links every lens back to its original factory batch, material grade, and UV rating.',
    controls: [
      'Curve chart matching front curve to your prescription power',
      'Choosing a wide enough disc so the frame cuts out cleanly without short edges',
      'Keeping blanks stored in clean, temperature-controlled racks'
    ],
    checks: [
      'Inspected for zero tiny bubbles, streaks, or edge chips',
      'Front curve verified against the lab work ticket',
      'Batch number saved with your order for full traceability'
    ]
  },
  {
    num: '03',
    id: 'blocking',
    stage: 'prep',
    stageLabel: 'Order & Lens Prep',
    title: 'Holding & Aligning the Lens',
    shortTitle: 'Lens blocking',
    shortDesc: 'Lock the blank straight so cutting machines carve at the exact angle',
    description:
      'A blue protective film guards the smooth front face while a removable metal holder is gently attached to the front, locking the lens dead-straight for precision cutting.',
    img: '/images/mfg-step-03.jpg',
    alt: 'Clear lens blank mounted in a holding chuck with blue protective film and centre mount',
    equipment: 'Optical Blocker & Film Taping Unit',
    inputs: 'Optical centre spot, cylinder angle & chuck grip pressure',
    checkpoint: 'Straightness verified before moving to the cutting machine',
    tolerance: 'Wobble under 10 µm · Angle within ±0.5°',
    mechanism:
      'After laying down smooth blue tape to guard the front face from scratches, the blocker attaches a temporary grip block centred over your exact eye alignment mark.',
    opticalImpact:
      'Even a tiny tilt here would shift your vision off-centre or twist an astigmatism angle—locking the lens straight keeps front and back perfectly aligned.',
    processControl:
      'Gentle low-heat metal or UV gel holds the lens tightly without squeezing or warping thin plastics like polycarbonate.',
    controls: [
      'Smooth protective tape laid over the front curve without air bubbles',
      'Alignment camera locking the holder straight to the lens centre',
      'Even cooling check before placing into the cutting machine'
    ],
    checks: [
      'Spin test confirms zero wobble on the mount',
      'No dust or wrinkles trapped under the protective front film',
      'Alignment notch checked so the axis never rotates during cutting'
    ]
  },
  {
    num: '04',
    id: 'surfacing',
    stage: 'surfacing',
    stageLabel: 'Shaping & Polishing',
    title: 'Precision Back-Side Shaping',
    shortTitle: 'CNC shaping',
    shortDesc: 'Carve your exact prescription curve onto the back of the lens',
    description:
      'Computer-guided machines use ultra-fine diamond tips to carve your exact prescription—single vision, astigmatism, or smooth progressive zones—onto the back of the lens down to tiny fractions of a millimetre.',
    img: '/images/mfg-step-04.jpg',
    alt: 'Precision CNC diamond cutting machine carving smooth concentric curves on a lens under cooling spray',
    equipment: '3-Axis CNC Diamond Lens Generator',
    inputs: 'Digital 3D prescription map & cut blank diameter',
    checkpoint: 'Back curve accuracy and safe centre thickness checked right after cutting',
    tolerance: 'Shape accurate to ±1–2 µm',
    mechanism:
      'First a rough cutter trims away extra plastic; then a fast-moving natural diamond tip shaves thousands of ultra-fine passes per second across the spinning lens.',
    opticalImpact:
      'Carving custom curves onto the back surface closest to your eye widens clear side vision and reduces the gentle "swim" feeling in progressive lenses.',
    processControl:
      'Chilled coolant spray runs continuously so heat never builds up to smear soft plastics or stress ultra-thin high-index lenses.',
    controls: [
      'Fine 3D surface grid calculated down to 0.01 D precision',
      'Live tracking of diamond tip sharpness for clean cuts',
      'Filtered cooling spray keeping lens temperature steady'
    ],
    checks: [
      'Automated probe checks exact centre thickness after cutting',
      'Smooth spiral cut surface without ridges or chatter lines',
      'Surface profile checked against your order file'
    ]
  },
  {
    num: '05',
    id: 'polishing',
    stage: 'surfacing',
    stageLabel: 'Shaping & Polishing',
    title: 'Wet Fining & Polishing',
    shortTitle: 'Fining & polishing',
    shortDesc: 'Buff the carved lens surface until it is crystal clear',
    description:
      'Soft, flexible foam pads and cooled polishing liquid gently smooth out microscopic cutter marks, leaving the lens glass-clear without changing its prescription curve.',
    img: '/images/mfg-step-05.jpg',
    alt: 'Soft polishing pads applying white optical polish onto a wet clear lens inside a stainless machine',
    equipment: 'Flexible-Pad Lens Polisher',
    inputs: 'Pad softness, polish fluid mix, light pressure & polish time',
    checkpoint: 'Mirror-clear finish with zero haze, waves, or swirl marks',
    tolerance: 'Micro-smooth under 2 nm · Power stays unchanged',
    mechanism:
      'Unlike old rigid metal tools, flexible foam petals bend smoothly to hug every curve of modern progressive and aspheric lenses.',
    opticalImpact:
      'Turns the frosted cut lens completely transparent while preserving delicate focus zones and stopping hazy night glare.',
    processControl:
      'Fluid strength, chilled temperature, and pad pressure are tuned differently for soft polycarbonate versus harder CR-39 and 1.60 plastics.',
    controls: [
      'Two-stage soft foam pads shaped to follow concave curves',
      'Temperature-cooled polishing liquid circulating evenly',
      'Balanced pressure across the centre and thin edges'
    ],
    checks: [
      'Bright-light angled inspection to spot any leftover cutter lines',
      'Holder block removed and blue tape peeled off cleanly',
      'Thickness re-checked after polishing to confirm accuracy'
    ]
  },
  {
    num: '06',
    id: 'coating',
    stage: 'finishing',
    stageLabel: 'Coating & Quality Checks',
    title: 'Deep Cleaning & Protective Layers',
    shortTitle: 'Cleaning & coating',
    shortDesc: 'Add scratch shield, anti-glare layers, and easy-clean topcoat',
    description:
      'Polished lenses go through warm pure-water cleaning baths before receiving a tough scratch coat and ultra-thin vacuum layers for anti-glare clarity, UV care, and easy wipe-clean protection.',
    img: '/images/mfg-step-06.jpg',
    alt: 'Cleanroom vacuum chambers used to apply ultra-thin anti-glare layers onto optical lenses',
    equipment: 'Ultrasonic Baths, Hard Coater & Vacuum Coating Chamber',
    inputs: 'Bonding primer, oven baking cycle & layer thickness control',
    checkpoint: 'Scratch resistance, layer grip & reflection levels checked',
    tolerance: 'Layer thickness even within ±1–2 nm',
    mechanism:
      'First a clear hard coat (plus primer when needed) seals the lens against scuffs. Then inside a clean vacuum chamber, paper-thin anti-glare layers cancel reflections so almost all light passes straight through.',
    opticalImpact:
      'Raises light passing through from ~90–92% up toward 99%, removes distracting headlight reflections at night, and makes water and fingerprints wipe away cleanly.',
    processControl:
      'Dust-free air filtration and closely controlled curing ovens stop coatings from cracking, peeling, or yellowing over time.',
    controls: [
      'Multi-step purified water wash leaving zero drying spots',
      'Scratch-shield dipping and baking inside a cleanroom booth',
      'Automated crystal sensors measuring each ultra-thin layer'
    ],
    checks: [
      'Light-meter check verifying low glare and UV cut-off',
      'Standard scratch and tape-pull grip tests on sample lenses',
      'Water-drop test confirming droplets bead up smoothly'
    ]
  },
  {
    num: '07',
    id: 'verification',
    stage: 'finishing',
    stageLabel: 'Coating & Quality Checks',
    title: 'Laser Marking & Power Check',
    shortTitle: 'Marking & verification',
    shortDesc: 'Verify exact lens power, axis angle & surface quality',
    description:
      'Coated lenses are measured on digital meters under bright inspection lights to confirm the exact prescription, astigmatism angle, progressive markings, and clean spotless surfaces.',
    img: '/images/mfg-step-07.jpg',
    alt: 'Digital lens power meter inspecting prescription strength and alignment marks on a finished lens',
    equipment: 'Digital Lens Meter (Focimeter) & Stress Viewer',
    inputs: 'ISO prescription accuracy limits & alignment cross position',
    checkpoint: 'Verified power stamped cleanly so framing cuts stay straight',
    tolerance: 'Within ISO limits (±0.12 D power · ±2°–7° angle)',
    mechanism:
      'Automated optical sensors scan across distance, middle, and reading areas at once, while tiny barely visible laser marks record alignment points for progressive lenses.',
    opticalImpact:
      'Proves the finished lens matches your eye test and guides cutting machines so your astigmatism angle never twists off axis.',
    processControl:
      'Any lens with a tiny pit, hazy coating spot, uneven internal stress, or wrong power is stopped here before cutting to your frame.',
    controls: [
      'Dark-booth spotlight check for surface cleanliness',
      'Automated power checks across distance and reading zones',
      'Clean ink alignment stamps guiding exact frame mounting'
    ],
    checks: [
      'Power, cylinder, axis, and reading add within strict ISO limits',
      'Clear micro-marks confirming corridor height and lens index',
      'Polarized light test showing balanced, stress-free plastic'
    ]
  },
  {
    num: '08',
    id: 'edging',
    stage: 'finishing',
    stageLabel: 'Coating & Quality Checks',
    title: 'Shaping to Frame & Mounting',
    shortTitle: 'Edging & fitting',
    shortDesc: 'Cut the round lens to your exact frame outline and fit it securely',
    description:
      'Using the saved 3D scan of your frame, water-cooled diamond wheels trim the round lens into your frame’s exact outline, shape a smooth edge bevel or groove, and fit it carefully into the frame.',
    img: '/images/mfg-step-08.jpg',
    alt: 'Lab technician by a water-cooled lens cutter checking newly fitted glasses',
    equipment: 'CNC Patternless Lens Edger & Mounting Bench',
    inputs: 'Saved 3D frame trace, edge shape type & rim polish setting',
    checkpoint: 'Snug, tension-free fit in full-rim, half-rim, or rimless frames',
    tolerance: 'Frame outline fit within ±0.05 mm',
    mechanism:
      'Special non-slip pads hold slick coated lenses securely while rough and fine diamond wheels cut the shape, carve a V-bevel or cord groove, and polish the edges under water spray.',
    opticalImpact:
      'Keeps astigmatism angles straight and positions thicker edges cleanly inside the frame rim so finished glasses look neat and balanced.',
    processControl:
      'Gentle anti-slip pads prevent twisting slick anti-smudge coatings, while gentle grinding speeds protect brittle high-index or rimless drill holes.',
    controls: [
      'Non-slip grip pads safe for slick anti-smudge coatings',
      'Smart bevel positioning to hide edge thickness gracefully',
      'Smooth safety rounding along back edges and cord grooves'
    ],
    checks: [
      'Lenses sit snugly without twisting or straining the frame rim',
      'Smooth, chip-free lens edges with crisp corner fit',
      'Mounted glasses checked against pupil-height alignment chart'
    ]
  },
  {
    num: '09',
    id: 'dispatch',
    stage: 'finishing',
    stageLabel: 'Coating & Quality Checks',
    title: 'Final Check & Packing',
    shortTitle: 'Final inspection & pack',
    shortDesc: 'Confirm finished pair balance, cleaning & safe protective packing',
    description:
      'Finished glasses undergo a final bench check for straight hinges, comfortable nose pads, matched left-and-right prescription power, spotless wiping, and barcode-tracked safe packing.',
    img: '/images/mfg-step-09.jpg',
    alt: 'Quality team inspecting finished pairs of clear eyeglasses in a clean lab before packing',
    equipment: 'Final Inspection Bench & Barcode Packing Desk',
    inputs: 'Matched left/right power check, level frame sitting & batch ID',
    checkpoint: 'Approved final sign-off with complete order history saved',
    tolerance: 'Zero visible dust, smudges, or scratches at reading distance',
    mechanism:
      'Opticians gently wipe away alignment ink marks, sit the frame flat to align temples and nose pads, verify final powers inside the frame, and seal your order record.',
    opticalImpact:
      'Confirms the whole pair—lens power, frame fit, and clear coatings—works together smoothly for comfortable sight right out of the case.',
    processControl:
      'Soft lint-free wraps, sturdy cases, and sealed order sleeves shield coated lenses from heat and rubbing during delivery.',
    controls: [
      'Final power meter check of both mounted lenses together',
      'Four-point bench balance check so temples rest level',
      'Batch barcode label keeping full material and coating records'
    ],
    checks: [
      'Spotless surface free of assembly fingerprints or tiny marks',
      'Right cleaning cloth, lens notes, and verification details packed',
      'Final approval stamp before protective shipping dispatch'
    ]
  }
];

export const visionConditions = [
  {
    num: '01',
    id: 'myopia',
    title: 'Myopia (Nearsightedness)',
    shortTitle: 'Myopia',
    tag: 'Far objects look blurry',
    focalStatus: 'Light focuses TOO EARLY (in front of retina)',
    rxSign: 'Concave (−) lens · Thinner centre',
    shortDesc: 'Close things look sharp, while street signs, faces, and boards far away look blurry.',
    whyItOccurs:
      'Myopia happens when the eyeball is slightly longer front-to-back than normal, or the front of the eye bends light too strongly. Because of this, light rays meet and cross too early inside the eye before ever reaching the retina at the back.',
    visualCause:
      'A slightly longer eyeball or steeper front curve makes faraway light focus early in front of the retina, leaving a blurry circle on the back wall instead of a sharp point.',
    howLensHelps:
      'A concave (minus-power) lens—thinner in the middle and thicker at the edge—spreads incoming light slightly apart before it enters your eye, pushing the focus back so it lands cleanly on the retina.',
    symptoms: [
      'Blurry road signs, TV subtitles, or classroom boards from a distance',
      'Squinting often to see faraway details better',
      'Comfortable, sharp vision when reading a book or phone up close'
    ],
    opticalNotes: [
      'Stronger minus prescriptions look much slimmer with 1.60 MR-8, 1.67, or 1.74 high-index lenses.',
      'Flatter aspheric lens shaping helps keep eyes looking natural instead of smaller behind glasses.',
      'Anti-glare coatings cut halos around bright car headlights at night.'
    ],
    recommendedOptions: ['Single vision (−)', 'Slanted-curve Aspheric', '1.60 / 1.67 / 1.74 Slim']
  },
  {
    num: '02',
    id: 'hypermetropia',
    title: 'Hypermetropia / Hyperopia (Farsightedness)',
    shortTitle: 'Hypermetropia',
    tag: 'Near work feels tiring',
    focalStatus: 'Light aims TOO FAR BACK (behind retina)',
    rxSign: 'Convex (+) lens · Fuller centre',
    shortDesc: 'Reading or screen work tires your eyes quickly and makes close text look blurry.',
    whyItOccurs:
      'Hypermetropia happens when the eyeball is slightly shorter front-to-back than normal, or the front of the eye curves too flatly. Light rays hit the back of the eye before they finish coming together, leaving their sharp spot behind the retina.',
    visualCause:
      'A slightly shorter eyeball or flatter front curve does not bend light strongly enough, so rays hit the retina early while still aiming behind it.',
    howLensHelps:
      'A convex (plus-power) lens—slightly fuller in the centre and thinner at the edge—starts focusing light before it reaches your eye, pulling the focus forward onto the retina so your eye muscles can relax.',
    symptoms: [
      'Tired eyes or mild headaches after reading or computer work',
      'Close text slipping in and out of sharp focus by late afternoon',
      'Constant background eye effort even at arm’s length'
    ],
    opticalNotes: [
      'Flatter aspheric designs prevent eyes from looking overly magnified behind stronger plus lenses.',
      'Light materials like Trivex or 1.60 MR-8 trim centre thickness and keep frames light on your nose.',
      'Well-centred frame fit keeps top and inner edges neat and balanced.'
    ],
    recommendedOptions: ['Single vision (+)', 'Aspheric design', 'Trivex / 1.60 MR-8']
  },
  {
    num: '03',
    id: 'astigmatism',
    title: 'Astigmatism (Uneven Eye Curve)',
    shortTitle: 'Astigmatism',
    tag: 'Stretched or doubled sight',
    focalStatus: 'Light splits into TWO blurry spots',
    rxSign: 'Toric / Atoric Cylinder lens',
    shortDesc: 'Vertical and horizontal lines look stretched, smeared, or slightly shadowed at all distances.',
    whyItOccurs:
      'Instead of being evenly round like a basketball, the front window of the eye (or inner lens) curves slightly like an oval football—steeper one way and flatter the other. Light bends unevenly between the two angles, creating two separate focus points instead of one sharp image.',
    visualCause:
      'Different curves across up-and-down versus side-to-side angles force incoming light rays to cross at two different depths instead of meeting together on the retina.',
    howLensHelps:
      'A custom cylinder (toric or digital atoric) lens adds a different bending strength at a set angle—lining both light paths back up so they meet at one sharp spot on the retina.',
    symptoms: [
      'Streaks, halos, or light flares around streetlamps and headlights at night',
      'Letters on dark screens looking vertically stretched or slightly shadowed',
      'Frequent eye tiredness or slightly tilting your head to see sharp lines'
    ],
    opticalNotes: [
      'Digital atoric shaping smooths vision across the entire lens, not just the very centre.',
      'Clean-clarity materials like CR-39, Trivex, or 1.60 MR-8 keep side edges sharp for astigmatism.',
      'Precise angle alignment during lens cutting (within 1–2°) keeps sight crisp and distortion-free.'
    ],
    recommendedOptions: ['Atoric / Toric Rx', 'High-clarity optics', 'Freeform AR coated']
  },
  {
    num: '04',
    id: 'presbyopia',
    title: 'Presbyopia (Age-Related Near Focus)',
    shortTitle: 'Presbyopia',
    tag: 'Close focus fades after 40',
    focalStatus: 'Near light lands BEHIND retina',
    rxSign: 'Progressive (+ Add) / Reading',
    shortDesc: 'Small print on phones or menus gets blurry up close, usually starting after age 40.',
    whyItOccurs:
      'Presbyopia is a normal part of growing older—not an eyeball shape problem. Starting around age 40, the clear focusing lens inside the eye slowly becomes firmer and less flexible, so it can no longer thicken easily to bring close objects into focus.',
    visualCause:
      'Because the firmer inner lens cannot flex enough for close objects (~40 cm away), spreading rays from near text pass the retina before coming into sharp focus.',
    howLensHelps:
      'Progressive, office, or reading lenses gently add extra plus power (+ Add) in the lower viewing area—giving close rays the extra bend they need so far, computer, and reading views all feel effortless.',
    symptoms: [
      'Holding menus, phone messages, or medicine labels at arm’s length to read them',
      'Needing a brighter lamp than before for reading or close handiwork',
      'Momentary blur when looking up from a laptop toward the far side of a room'
    ],
    opticalNotes: [
      'Digital progressive lenses smooth away visible bifocal lines and let you see clearly from far to near.',
      'Office / computer designs give extra-wide screen and desk comfort for people who work at desks all day.',
      'Careful pupil-height and frame-tilt measurements make getting used to new progressives quick and easy.'
    ],
    recommendedOptions: ['Digital Progressive', 'Desk / Office', 'Photochromic AR']
  }
];
