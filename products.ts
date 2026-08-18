import { Product } from '../types';
import junkoHoodieImg from '../assets/images/junko_cyber_hoodie_remake_1786973068240.jpg';
import junkoHoodieAltImg from '../assets/images/enoshima_capsule_hoodie_1786913566340.jpg';
import junkoHoodieDetailImg from '../assets/images/junko_hoodie_detail_1786973101680.jpg';
import junkoHoodieBackDetailImg from '../assets/images/junko_hoodie_back_detail_1786976448920.jpg';
import junkoTeeImg from '../assets/images/junko_cyber_tee_remake_1786973051761.jpg';
import junkoTeeAltImg from '../assets/images/enoshima_capsule_tee_1786913582553.jpg';
import junkoTeeDetailImg from '../assets/images/junko_tee_graphic_detail_1786973083305.jpg';
import sakuraRoninHoodieImg from '../assets/images/sakura_ronin_hoodie_1786906175018.jpg';
import sakuraRoninHoodieFrontImg from '../assets/images/sakura_ronin_hoodie_front_1786975353945.jpg';
import cherryForestHoodieImg from '../assets/images/cherry_forest_hoodie_1786906188231.jpg';
import cherryForestHoodieFrontImg from '../assets/images/cherry_forest_hoodie_front_1786975369460.jpg';
import sakuraRoninTeeImg from '../assets/images/sakura_ronin_tee_1786906201705.jpg';
import sakuraRoninTeeFrontImg from '../assets/images/sakura_ronin_tee_front_1786975437480.jpg';
import cherryForestTeeImg from '../assets/images/cherry_forest_tee_1786906218411.jpg';
import cherryForestTeeFrontImg from '../assets/images/cherry_forest_tee_front_1786975458577.jpg';
import sakuraOniHoodieImg from '../assets/images/sakura_oni_hoodie_1786906838049.jpg';
import sakuraOniHoodieFrontImg from '../assets/images/sakura_oni_hoodie_front_1786975388550.jpg';
import sakuraKatanaTeeImg from '../assets/images/sakura_katana_tee_1786906856216.jpg';
import sakuraKatanaTeeFrontImg from '../assets/images/sakura_katana_tee_front_1786975473015.jpg';
import sakuraTacticalCargosImg from '../assets/images/sakura_tactical_cargos_1786906871565.jpg';
import sakuraCargosBackImg from '../assets/images/sakura_cargos_back_1786975508004.jpg';
import sakuraBeanieImg from '../assets/images/sakura_beanie_1786906890117.jpg';
import sakuraBeanieBackImg from '../assets/images/sakura_beanie_back_1786975527155.jpg';
import sakuraCrossbodyImg from '../assets/images/sakura_crossbody_1786906906351.jpg';
import voidPhantomHoodieImg from '../assets/images/void_phantom_hoodie_1786912493058.jpg';
import voidPhantomHoodieFrontImg from '../assets/images/void_phantom_hoodie_front_1786975402725.jpg';
import cyberGlitchTeeImg from '../assets/images/cyber_glitch_tee_1786912502525.jpg';
import cyberGlitchTeeFrontImg from '../assets/images/cyber_glitch_tee_front_1786975493106.jpg';
import stealthWatchCapImg from '../assets/images/stealth_watch_cap_1786912512733.jpg';
import stealthWatchCapBackImg from '../assets/images/stealth_watch_cap_back_1786975543052.jpg';
import shadowTechZipupImg from '../assets/images/shadow_tech_zipup_1786912521890.jpg';
import shadowZipUpBackImg from '../assets/images/shadow_zip_up_back_1786975420758.jpg';
import techWoolBlazerImg from '../assets/images/tech_wool_blazer_cyber_1786974884299.jpg';
import techWoolBlazerAltImg from '../assets/images/tech_wool_blazer_1786973806640.jpg';
import commuterOvershirtImg from '../assets/images/commuter_overshirt_cyber_1786974895797.jpg';
import commuterOvershirtAltImg from '../assets/images/commuter_overshirt_1786973822888.jpg';
import merinoMockneckImg from '../assets/images/merino_mockneck_cyber_1786974906954.jpg';
import merinoMockneckAltImg from '../assets/images/merino_mockneck_1786973844294.jpg';
import pleatedTrousersImg from '../assets/images/pleated_trousers_cyber_1786974917747.jpg';
import pleatedTrousersAltImg from '../assets/images/pleated_trousers_1786973866597.jpg';
import commuterMacCoatImg from '../assets/images/commuter_mac_coat_1786975990461.jpg';
import macCoatBackImg from '../assets/images/mac_coat_back_1786976007582.jpg';
import merinoKnitPoloImg from '../assets/images/merino_knit_polo_1786976020197.jpg';
import knitPoloBackImg from '../assets/images/knit_polo_back_1786976034317.jpg';

export const PRODUCTS: Product[] = [
  // --- Sakura Capsule Main Event Exclusive ---
  {
    id: 'sakura-enoshima-hoodie',
    title: 'Sakura Junko Haori Hoodie',
    subtitle: '500GSM Heavyweight / Remade Junko Despair Edition',
    category: 'sakura-capsule',
    price: 131.25,
    image: junkoHoodieImg,
    gallery: [junkoHoodieImg, junkoHoodieAltImg, junkoHoodieDetailImg, junkoHoodieBackDetailImg],
    description:
      'The undisputed flagship main event piece of the Sakura Capsule. Features ultra-vibrant neon magenta despair artwork of Junko Enoshima reimagined with braided high pigtails, dark cropped cyber haori streetwear clothing, and glowing falling cherry blossoms. Custom-crafted from 500GSM organic French terry cotton with reinforced drop-shoulders, oversized haori hood, and custom gunmetal hardware.',
    specs: [
      '500GSM Ultra-Heavyweight Organic Cotton Terry',
      'High-Definition 14-Pass Neon Magenta Pigment Discharge Print',
      'Double-Lined Oversized Haori Hood with Gunmetal Cord Locks',
      'Concealed Kangaroo Zip Pocket for phone & everyday carry',
      'Ribbed 2x2 Cuffs & Hem with thumbhole sleeves',
      'Pre-shrunk vintage enzyme noir wash with brushed fleece lining',
    ],
    colors: [
      { name: 'Vanta Black Noir', value: 'vanta', hex: '#080808' },
      { name: 'Sakura Despair Magenta', value: 'sakura', hex: '#260e1d' },
      { name: 'Pitch Charcoal', value: 'charcoal', hex: '#181818' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'SAKURA CAPSULE // MAIN EVENT',
    isNew: true,
  },
  {
    id: 'sakura-enoshima-tee',
    title: 'Sakura Junko Cyber Boxy Tee',
    subtitle: '280GSM Heavyweight Acid Wash / Remade Junko Cyberpunk Edition',
    category: 'sakura-capsule',
    price: 43.50,
    image: junkoTeeImg,
    gallery: [junkoTeeImg, junkoTeeAltImg, junkoTeeDetailImg],
    description:
      'Reimagined edition of the signature Junko despair tee. Showcases the redesigned anime fashion icon with futuristic braided twin-tails, dark cropped haori streetwear jacket, glowing cherry blossom sakura petals, and Tokyo cyberpunk typography. Hand-treated acid mineral wash on 280GSM combed cotton.',
    specs: [
      '280GSM Combed Ring-Spun Vintage Cotton',
      'Hand-Treated Acid Mineral Wash Treatment',
      'Ultra-Vibrant Micro-Pigment Screenprint',
      'Reinforced 1.25" Ribbed Collar with Raw-Edge Hem',
      'Relaxed Tokyo Streetwear Boxy Silhouette',
    ],
    colors: [
      { name: 'Acid Mineral Black', value: 'black', hex: '#141414' },
      { name: 'Vapor Grey', value: 'grey', hex: '#333333' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'SAKURA CAPSULE // EXCLUSIVE',
    isNew: true,
  },

  // --- General Catalog: Heavyweight Hoodies ---
  {
    id: 'sakura-ronin-hoodie',
    title: 'Ronin Sakura Haori Hoodie',
    subtitle: '480GSM Heavyweight / Anime Samurai Graphic',
    category: 'hoodies',
    price: 123.75,
    image: sakuraRoninHoodieImg,
    gallery: [sakuraRoninHoodieImg, sakuraRoninHoodieFrontImg],
    description:
      'Engineered with heavyweight French terry fleece and high-definition discharge print depicting the master anime ronin swordsman draped in cherry blossom pink haori with dual blades. Finished with cybernetic kanji typography, reinforced drop-shoulders, and custom gunmetal hardware.',
    specs: [
      '480GSM Ultra-Heavyweight Organic Cotton Terry',
      'High-Definition 12-Pass Discharge Back Print',
      'Double-Lined Oversized Hood with drawcord locks',
      'Custom Matte Gunmetal Aglets & Eyelets',
      'Pre-shrunk vintage wash with soft brushed interior',
    ],
    colors: [
      { name: 'Vanta Black', value: 'vanta', hex: '#0a0a0a' },
      { name: 'Sakura Blush Noir', value: 'sakura', hex: '#24141d' },
      { name: 'Pitch Charcoal', value: 'charcoal', hex: '#1c1c1c' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'CORE DROP',
    isNew: true,
  },
  {
    id: 'cherry-forest-hoodie',
    title: 'Sakura Blossom Forest Hoodie',
    subtitle: '500GSM Terry / Luminous Botanical Backprint',
    category: 'hoodies',
    price: 116.25,
    image: cherryForestHoodieImg,
    gallery: [cherryForestHoodieImg, cherryForestHoodieFrontImg],
    description:
      'A mystical ancient cherry blossom sanctuary woven into high-density urban techwear. Glowing sakura petal canopy artwork with neon cyan coordinates, double-stitched ergonomic sleeves, and waterproof concealed media pocket.',
    specs: [
      '500GSM Heavyweight Loopback Terry',
      'UV-Reactive Floral Pigment Inks',
      'Concealed Kangaroo Zip Pocket for phone & keys',
      'Ribbed 2x2 Cuffs & Hem with thumbholes',
      'Preshrunk colorfast treatment',
    ],
    colors: [
      { name: 'Vanta Black', value: 'vanta', hex: '#0a0a0a' },
      { name: 'Blossom Night', value: 'blossom', hex: '#1a0e1b' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'FEATURED HOODIE',
    isNew: true,
  },
  {
    id: 'cyber-skate-hoodie',
    title: 'Sakura Oni Cyber Haori Hoodie',
    subtitle: '480GSM Terry / Sakura Branch & Katana Graphic',
    category: 'hoodies',
    price: 108.75,
    image: sakuraOniHoodieImg,
    gallery: [sakuraOniHoodieImg, sakuraOniHoodieFrontImg],
    description:
      'Features glowing cyberpunk cherry blossom branches entwined with ancient katana typography. Built from heavy 480GSM terry with tactical drop-shoulder construction and neon magenta accents.',
    specs: [
      '480GSM Ultra-Dense French Terry Cotton',
      'UV-Reactive Sakura Petal Pigments',
      'Oversized Tokyo Haori Silhouette',
      'Hidden zippered internal phone pouch',
      'Double-stitched ribbed hem and cuffs',
    ],
    colors: [
      { name: 'Vanta Black', value: 'vanta', hex: '#0a0a0a' },
      { name: 'Sakura Night', value: 'sakura', hex: '#22111c' },
      { name: 'Cyber Cyan', value: 'cyan', hex: '#00F3FF' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'ARCHIVE CYBER',
  },
  {
    id: 'void-walker-hoodie',
    title: 'Sakura Phantom Haori Hoodie',
    subtitle: '500GSM Heavyweight / Petal Discharge Print',
    category: 'hoodies',
    price: 101.25,
    image: voidPhantomHoodieImg,
    gallery: [voidPhantomHoodieImg, voidPhantomHoodieFrontImg],
    description:
      'Ultra-dense noir hoodie infused with delicate falling cherry blossom petal illustrations across the shoulders and sleeves. Custom matte black drawcord hardware and cozy brushed fleece lining.',
    specs: [
      '500GSM Organic Heavyweight Cotton',
      'High-Density Screenprint with Metallic Aglets',
      'Reinforced Ergonomic Sleeves with Thumbholes',
      'Anti-pilling enzyme wash treatment',
    ],
    colors: [
      { name: 'Vanta Black', value: 'vanta', hex: '#0a0a0a' },
      { name: 'Blossom Charcoal', value: 'charcoal', hex: '#1c1419' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    tag: 'CORE HOODIE',
  },
  {
    id: 'shadow-zip-up',
    title: 'Sakura Bloom Tech Zip-Up',
    subtitle: 'Archive Capsule / Asymmetric Haori Collar',
    category: 'hoodies',
    price: 112.50,
    image: shadowTechZipupImg,
    gallery: [shadowTechZipupImg, shadowZipUpBackImg],
    description:
      'Archival asymmetric tech fleece zip-up with magnetic pocket closures and subtle sakura petal graphic lining. Limited archive release.',
    specs: [
      'Bonded Tech Fleece with Weather Coating',
      'Two-Way Asymmetric Front Zipper',
      'Sakura Blossom Interior Lining Print',
      'Fidlock® Magnetic Pocket Latches',
    ],
    colors: [{ name: 'Vanta Black', value: 'black', hex: '#0a0a0a' }],
    sizes: ['S', 'M', 'L', 'XL'],
    isSoldOut: false,
    tag: 'TECHWEAR ZIP',
  },

  // --- General Catalog: Graphic Acid Tees ---
  {
    id: 'sakura-ronin-tee',
    title: 'Blossom Ronin Acid Tee',
    subtitle: '280GSM Heavyweight Vintage Wash',
    category: 'tees',
    price: 41.25,
    image: sakuraRoninTeeImg,
    gallery: [sakuraRoninTeeImg, sakuraRoninTeeFrontImg],
    description:
      'Heavyweight drop-shoulder vintage washed graphic tee featuring the legendary captain ronin in floral kimono haori with dual blades. Hand-distressed seams, breathable mineral-wash treatment, and soft-touch pigment print.',
    specs: [
      '280GSM Combed Ring-Spun Cotton',
      'Hand-Dyed Acid Mineral Wash',
      'Raw Edge Hem Finish with reinforced side seams',
      'Reinforced 1.25-inch Ribbed Collar',
      'Relaxed vintage streetwear drape',
    ],
    colors: [
      { name: 'Acid Mineral Black', value: 'black', hex: '#161616' },
      { name: 'Vapor Grey', value: 'grey', hex: '#3a3a3a' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'VINTAGE WASH',
    isNew: true,
  },
  {
    id: 'cherry-forest-tee',
    title: 'Sakura Canopy Box-Cut Tee',
    subtitle: '260GSM Washed Cotton / Cherry Blossom Print',
    category: 'tees',
    price: 37.50,
    image: cherryForestTeeImg,
    gallery: [cherryForestTeeImg, cherryForestTeeFrontImg],
    description:
      'Sublime high-resolution cherry blossom forest canopy print framed in cyber brutalist layout. Soft-washed for instant broken-in comfort and draped in an ultra-relaxed boxy cut.',
    specs: [
      '260GSM Pre-Shrunk Pure Cotton',
      'Ultra-Fine Micro-Pigment Screenprint',
      'Relaxed Boxy Fit with Drop Shoulder',
      'Twin-Needle Sleeve and Bottom Hem',
    ],
    colors: [
      { name: 'Shadow Washed Grey', value: 'grey', hex: '#262626' },
      { name: 'Vanta Black', value: 'black', hex: '#0a0a0a' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'SUMMER DROP',
  },
  {
    id: 'acid-wash-tee',
    title: 'Sakura Katana Acid Tee',
    subtitle: '280GSM Heavyweight / Falling Petals Blade',
    category: 'tees',
    price: 36.00,
    image: sakuraKatanaTeeImg,
    gallery: [sakuraKatanaTeeImg, sakuraKatanaTeeFrontImg],
    description:
      'Hand-treated acid wash streetwear tee showcasing twin cyber katanas enveloped in falling cherry blossoms. Softened mineral wash gives it an instant broken-in archival feel.',
    specs: [
      '280GSM 100% Combed Ringspun Cotton',
      'Hand-Dyed Acid Mineral Wash Process',
      'Ultra-Smooth Micro-Pigment Back Graphic',
      'Reinforced 1.25" collar with twin-needle hem',
    ],
    colors: [
      { name: 'Vapor Grey', value: 'grey', hex: '#3a3a3a' },
      { name: 'Acid Noir', value: 'black', hex: '#141414' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'BESTSELLER',
  },
  {
    id: 'glitch-tee',
    title: 'Sakura Cyber Glitch Tee',
    subtitle: '260GSM Oversized Boxy / Holographic Petals',
    category: 'tees',
    price: 39.00,
    image: cyberGlitchTeeImg,
    gallery: [cyberGlitchTeeImg, cyberGlitchTeeFrontImg],
    description:
      'Futuristic glitch effect fusing traditional Japanese cherry blossoms with cybernetic matrix typography. Cut in an oversized boxy drop-shoulder silhouette.',
    specs: [
      '260GSM Heavyweight Soft Cotton Jersey',
      'UV Cyan & Magenta Glow Overlay Detail',
      'Seamless ribbed collar band',
      'Pre-shrunk relaxed silhouette',
    ],
    colors: [
      { name: 'Matrix Black', value: 'black', hex: '#080808' },
      { name: 'Sakura Tint Grey', value: 'grey', hex: '#2c2229' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'GRAPHIC TEE',
  },

  // --- General Catalog: Tactical Cargos ---
  {
    id: 'tech-cargo-pants',
    title: 'Sakura Tactical Ronin Cargo Pants',
    subtitle: 'Ripstop Canvas / Embroidered Blossom Crest',
    category: 'pants',
    price: 86.25,
    image: sakuraTacticalCargosImg,
    gallery: [sakuraTacticalCargosImg, sakuraCargosBackImg],
    description:
      'Heavy-duty tactical cargo pants custom-engineered to pair with our heavyweight hoodies and tee sets. Features modular straps, 8 deep utility pockets, and delicate pink sakura blossom crest embroidery on the right thigh pocket.',
    specs: [
      'Military Grade Water-Repellent Ripstop Canvas',
      'Sakura Blossom Floral Crest Embroidery',
      '8 Expandable Modular Utility Pockets',
      'Adjustable Ankle Drawstrings for Tapered Stance',
      'Integrated D-ring for keychains and accessories',
    ],
    colors: [
      { name: 'Pitch Black', value: 'black', hex: '#0a0a0a' },
      { name: 'Dark Sakura Charcoal', value: 'charcoal', hex: '#1e181c' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    tag: 'TACTICAL GEAR',
    lowStock: true,
  },

  // --- General Catalog: Headwear ---
  {
    id: 'decay-beanie',
    title: 'Sakura Petal Ribbed Beanie',
    subtitle: 'Merino Wool Blend / Embroidered Blossom Pin',
    category: 'headwear',
    price: 28.50,
    image: sakuraBeanieImg,
    gallery: [sakuraBeanieImg, sakuraBeanieBackImg],
    description:
      'Double-knit ribbed watch cap featuring an embroidered vivid pink Japanese sakura cherry blossom emblem on the front cuff with distressed raw edge details.',
    specs: [
      '100% Merino Wool & Soft Acrylic Blend',
      'Embroidered Sakura Blossom Flower Emblem',
      'Snug fit with thermal heat retention',
      'One Size Fits All (Adaptive Stretch)',
    ],
    colors: [
      { name: 'Onyx Noir', value: 'onyx', hex: '#0e0e0e' },
      { name: 'Sakura Blossom Pink', value: 'sakura', hex: '#d9487f' },
    ],
    sizes: ['ONE SIZE'],
    tag: 'HEADWEAR',
  },
  {
    id: 'stealth-beanie',
    title: 'Sakura Ronin Watch Cap',
    subtitle: 'Thermal Knit / Cherry Blossom Icon Badge',
    category: 'headwear',
    price: 24.00,
    image: stealthWatchCapImg,
    gallery: [stealthWatchCapImg, stealthWatchCapBackImg],
    description:
      'Low-profile tactical beanie engineered with 3M reflective threads woven into the crown and a high-density woven sakura flower patch.',
    specs: [
      '100% Thermal Soft Acrylic Knit',
      'Reflective 3M Accent Threading',
      'Woven Sakura Flower Patch',
      'One Size Fits All',
    ],
    colors: [{ name: 'Stealth Black', value: 'black', hex: '#080808' }],
    sizes: ['ONE SIZE'],
    tag: 'WATCH CAP',
  },

  // --- General Catalog: Accessories & Bags ---
  {
    id: 'utility-crossbody',
    title: 'Sakura Ronin Tactical Crossbody',
    subtitle: '1000D Cordura / Metal Cobra Buckle & Crest',
    category: 'accessories',
    price: 56.25,
    image: sakuraCrossbodyImg,
    gallery: [sakuraCrossbodyImg, sakuraCrossbodyImg],
    description:
      'Ultra-durability Cordura nylon sling bag with quick-release metal tactical buckle and Japanese cherry blossom patch. Designed to carry your everyday carry gear seamlessly.',
    specs: [
      '1000D Cordura® Water Resistant Nylon',
      'Quick-Release Matte Black Cobra Buckle',
      'Embroidered Sakura Blossom Emblem',
      'YKK AquaGuard® Weatherproof Zips',
      '3.5L Storage Capacity with internal organizer',
    ],
    colors: [{ name: 'Stealth Black', value: 'black', hex: '#080808' }],
    sizes: ['ONE SIZE'],
    tag: 'BAGS & GEAR',
  },

  // --- Modern Business Casual & Commuter Atelier Line ---
  {
    id: 'tech-wool-tailored-blazer',
    title: 'Atelier Tech-Wool Relaxed Blazer',
    subtitle: 'Japanese Stretch Wool / Subtle Horn Buttons / Modern Minimalist Fit',
    category: 'business-casual',
    price: 183.75,
    image: techWoolBlazerImg,
    gallery: [techWoolBlazerImg, techWoolBlazerAltImg],
    dressCode: 'BUSINESS FORMAL // ATELIER',
    pairingGuide: 'Pair with the Pleated Commuter Trousers and Merino Mockneck for a cohesive executive look.',
    description:
      'Engineered for the modern workspace and urban mobility. Crafted from a premium Japanese tech-wool blend offering wrinkle resistance, natural stretch, and breathability. Features clean unstructured shoulders, interior concealed passport/device pockets, and matte horn buttons.',
    specs: [
      '70% Fine Merino Wool / 28% Technical Poly / 2% Elastane',
      'Wrinkle-Resistant 4-Way Technical Weave',
      'Unstructured Soft-Shoulder Tailoring',
      'Dual Interior Concealed Zip Pockets',
      'Cupro Bemberg Breathable Half-Lining',
    ],
    colors: [
      { name: 'Charcoal Noir', value: 'charcoal', hex: '#1c1c1e' },
      { name: 'Deep Midnight', value: 'navy', hex: '#141b24' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'BUSINESS CASUAL // ATELIER BLAZER',
    isNew: true,
  },
  {
    id: 'commuter-mac-coat',
    title: 'Minimalist Tech-Twill Commuter Mac Coat',
    subtitle: 'Japanese Water-Repellent Twill / Concealed Horn Placket / Riding Vent',
    category: 'business-casual',
    price: 215.00,
    image: commuterMacCoatImg,
    gallery: [commuterMacCoatImg, macCoatBackImg],
    dressCode: 'BUSINESS COMMUTER // SMART TRANSIT',
    pairingGuide: 'Layer effortlessly over the Oxford Overshirt or Tech-Wool Blazer for wet-weather city commutes.',
    description:
      'The essential tailored top layer for the urban professional. Cut from high-density water-resistant Japanese micro-twill with a structured point collar, storm flap throat tab, deep fleece-lined handwarmer pockets, and a deep center back riding vent for walking and cycling comfort.',
    specs: [
      'Japanese High-Density Water-Repellent Micro-Twill',
      'Concealed Matte Horn Button Front Closure',
      'Ergonomic Center Back Vent for mobility',
      'Dual Internal Device Zip Pockets with Cable Pass-Through',
      'Wind-Resistant Laminated Membrane Lining',
    ],
    colors: [
      { name: 'Obsidian Noir', value: 'noir', hex: '#0e0e10' },
      { name: 'Slate Graphite', value: 'slate', hex: '#202226' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'NEW RELEASE // COMMUTER COAT',
    isNew: true,
  },
  {
    id: 'commuter-oxford-poplin-overshirt',
    title: 'Commuter Structured Oxford Overshirt',
    subtitle: '100% Long-Staple Japanese Cotton / Clean French Placket',
    category: 'business-casual',
    price: 82.50,
    image: commuterOvershirtImg,
    gallery: [commuterOvershirtImg, commuterOvershirtAltImg],
    dressCode: 'SMART CASUAL // DAILY OFFICE',
    pairingGuide: 'Wear buttoned up for board meetings or open over a clean boxy tee on relaxed creative workdays.',
    description:
      'A refined Japanese smart-casual essential. Constructed from 100% Egyptian long-staple cotton poplin, treated for subtle drape and easy care. Features a crisp clean spread collar, concealed button placket, and seamless chest pocket.',
    specs: [
      '100% Long-Staple Combed Cotton Poplin',
      'Subtle Easy-Iron Natural Finish',
      'Clean French Seamless Front Placket',
      'Mother of Pearl Look Bio-Resin Buttons',
      'Reinforced Split Yoke for shoulder mobility',
    ],
    colors: [
      { name: 'Optic Bone / Off-White', value: 'bone', hex: '#f0ede6' },
      { name: 'Obsidian Slate', value: 'black', hex: '#121212' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'BUSINESS CASUAL // OXFORD SHIRT',
    isNew: true,
  },
  {
    id: 'merino-knit-mockneck',
    title: 'Ultra-Fine Merino Mockneck Knit',
    subtitle: '100% Australian Extra-Fine Merino / 16-Gauge Seamless Knit',
    category: 'business-casual',
    price: 101.25,
    image: merinoMockneckImg,
    gallery: [merinoMockneckImg, merinoMockneckAltImg],
    dressCode: 'BUSINESS FORMAL // SMART CASUAL',
    pairingGuide: 'The cornerstone layering piece under the Atelier Tech-Wool Blazer or worn standalone with trousers.',
    description:
      'Luxurious 16-gauge seamless knit sweater crafted from pure extra-fine Australian Merino wool. Naturally thermoregulating, odor-resistant, and ultra-soft against the skin. Perfect standalone or layered cleanly underneath a tailored blazer.',
    specs: [
      '100% 19.5 Micron Extra-Fine Australian Merino Wool',
      'Seamless 16-Gauge Precision Whole-Garment Knit',
      'Self-Ribbed Mockneck Collar & Cuffs',
      'Natural Temperature Regulation & Odor Resistance',
    ],
    colors: [
      { name: 'Obsidian Noir', value: 'noir', hex: '#0f0f10' },
      { name: 'Heather Charcoal', value: 'charcoal', hex: '#2c2c30' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'BUSINESS CASUAL // MERINO KNIT',
    isNew: true,
  },
  {
    id: 'fine-gauge-merino-polo',
    title: 'Seamless Fine-Gauge Merino Knit Polo',
    subtitle: '100% Italian-Spun Merino / Clean Buttonless Open Collar',
    category: 'business-casual',
    price: 94.50,
    image: merinoKnitPoloImg,
    gallery: [merinoKnitPoloImg, knitPoloBackImg],
    dressCode: 'SMART CASUAL // EXECUTIVE WORKWEAR',
    pairingGuide: 'Matches seamlessly with the Pleated Commuter Trousers for elevated everyday office comfort.',
    description:
      'A masterclass in understated elegance. Woven with 18-gauge Italian spun fine merino wool featuring a buttonless knit collar, ribbed hem, and relaxed tailored drape. Breathable, anti-microbial, and naturally temperature-adapting throughout the workday.',
    specs: [
      '100% Italian Spun 18-Gauge Fine Merino Wool',
      'Engineered Buttonless Camp-Style Knit Collar',
      'Seamless Fully Fashioned Shoulder Construction',
      'Naturally Odor-Resistant & Breathable',
    ],
    colors: [
      { name: 'Midnight Charcoal', value: 'charcoal', hex: '#161618' },
      { name: 'Vanta Black', value: 'black', hex: '#0a0a0a' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'BUSINESS CASUAL // KNIT POLO',
    isNew: true,
  },
  {
    id: 'pleated-commuter-trousers',
    title: 'Pleated Relaxed Commuter Trousers',
    subtitle: 'Double-Pleat Tailored Silhouette / Hidden Elastic Waistband',
    category: 'business-casual',
    price: 105.00,
    image: pleatedTrousersImg,
    gallery: [pleatedTrousersImg, pleatedTrousersAltImg],
    dressCode: 'BUSINESS FORMAL // SMART CASUAL',
    pairingGuide: 'Designed to pair with the Atelier Blazer or Oxford Overshirt for a balanced architectural silhouette.',
    description:
      'The definitive modern office trouser. Combines classic tailoring with commuter utility, featuring double forward pleats, a comfortable tapered leg, hidden internal drawstring waistband, and deep water-repellent zip security pockets.',
    specs: [
      '68% Poly / 29% Rayon / 3% Spandex Tech-Drape Blend',
      'Hidden Internal Drawstring with Belt Loops',
      'Double Forward Architectural Pleats',
      'Concealed Right Pocket Phone Sleeve',
      'Clean Blind-Stitched Trouser Hem',
    ],
    colors: [
      { name: 'Slate Charcoal', value: 'slate', hex: '#24252a' },
      { name: 'Pitch Black', value: 'black', hex: '#0d0d0e' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tag: 'BUSINESS CASUAL // TAILORED TROUSERS',
    isNew: true,
  },
];

export function getProductById(id: string): Product {
  const found = PRODUCTS.find((p) => p.id === id);
  return found || PRODUCTS[0];
}

