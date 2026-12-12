export interface AssetManifestEntry {
  id: string;
  name: string;
  localPath: string;
  source: 'Kenney' | 'Poly Haven' | 'Quaternius / Three.js' | 'tevy.dev';
  creator: string;
  license: 'CC0 1.0 Universal';
  licenseUrl: string;
  originalUrl: string;
  commercialUse?: boolean;
  attributionRequired?: boolean;
  redistributionNotes?: string;
  category:
    | 'character'
    | 'architecture'
    | 'infrastructure'
    | 'electronics'
    | 'furniture'
    | 'nature'
    | 'props'
    | 'vehicle';
  usage: string;
}

export const LICENSE_POLICY_SUMMARY = {
  commercialUsePermitted: true,
  attributionRequired: false,
  redistributionRestrictions: 'None under CC0 1.0 Universal (Public Domain).',
};

export const ASSET_MANIFEST: AssetManifestEntry[] = [
  {
    id: 'teja-character',
    name: 'Character Male D (Teja)',
    localPath: '/models/kenney/mini-characters/character-male-d.glb',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/mini-characters-1',
    category: 'character',
    usage: 'Rigged & animated protagonist Teja with idle, walk, sprint, emote, and interact clips.',
  },
  {
    id: 'companion-bot',
    name: 'Robot Expressive',
    localPath: '/models/characters/RobotExpressive.glb',
    source: 'Quaternius / Three.js',
    creator: 'Tomás Laulhé (Quaternius)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive',
    category: 'character',
    usage: 'Animated autonomous lab companion bot in Automation Lab & Applications Workshop.',
  },
  {
    id: 'polyhaven-laptop',
    name: 'Classic Laptop (1k glTF)',
    localPath: '/models/polyhaven/classic_laptop/classic_laptop_1k.gltf',
    source: 'Poly Haven',
    creator: 'Poly Haven Contributors',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://polyhaven.com/a/classic_laptop',
    category: 'electronics',
    usage: 'Hero workstation laptop prop in Website Studio and Applications Workshop.',
  },
  {
    id: 'polyhaven-plant',
    name: 'Anthurium Botany 01 (1k glTF)',
    localPath: '/models/polyhaven/anthurium_botany_01/anthurium_botany_01_1k.gltf',
    source: 'Poly Haven',
    creator: 'Poly Haven Contributors',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://polyhaven.com/a/anthurium_botany_01',
    category: 'nature',
    usage: 'Detailed studio botanical plant in Website Studio & SaaS Campus.',
  },
  {
    id: 'polyhaven-lamp',
    name: 'Desk Lamp Arm 01 (1k glTF)',
    localPath: '/models/polyhaven/desk_lamp_arm_01/desk_lamp_arm_01_1k.gltf',
    source: 'Poly Haven',
    creator: 'Poly Haven Contributors',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://polyhaven.com/a/desk_lamp_arm_01',
    category: 'electronics',
    usage: 'Articulated studio desk lamp in Website Studio.',
  },
  {
    id: 'kenney-city-commercial',
    name: 'City Kit (Commercial)',
    localPath: '/models/kenney/city-commercial/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/city-kit-commercial',
    category: 'architecture',
    usage: 'Multi-story commercial buildings & skyscrapers for SaaS Campus and Website Studio.',
  },
  {
    id: 'kenney-city-industrial',
    name: 'City Kit (Industrial)',
    localPath: '/models/kenney/city-industrial/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/city-kit-industrial',
    category: 'architecture',
    usage: 'Industrial buildings, tanks, and digital-twin structures for Automation Lab & SaaS Campus.',
  },
  {
    id: 'kenney-city-roads',
    name: 'City Kit (Roads)',
    localPath: '/models/kenney/city-roads/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/city-kit-roads',
    category: 'infrastructure',
    usage: 'Connected campus roadways, intersections, and street lighting.',
  },
  {
    id: 'kenney-modular-space',
    name: 'Modular Space Kit',
    localPath: '/models/kenney/modular-space/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/modular-space-kit',
    category: 'architecture',
    usage: 'High-security corridors, laser gates, and cabling for Cyber Defense Center.',
  },
  {
    id: 'kenney-space-station',
    name: 'Space Station Kit',
    localPath: '/models/kenney/space-station/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/space-station-kit',
    category: 'electronics',
    usage: 'Computer systems, wide monitoring walls, holographic planet table, and command chairs.',
  },
  {
    id: 'kenney-factory',
    name: 'Factory Kit',
    localPath: '/models/kenney/factory/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/conveyor-kit',
    category: 'props',
    usage: 'Automated conveyors, catwalks, and pipeline crates in Automation Lab.',
  },
  {
    id: 'kenney-furniture',
    name: 'Furniture Kit',
    localPath: '/models/kenney/furniture/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/furniture-kit',
    category: 'furniture',
    usage: 'Desks, ergonomic chairs, monitors, bookcases, and campus benches.',
  },
  {
    id: 'kenney-space',
    name: 'Space Kit',
    localPath: '/models/kenney/space/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/space-kit',
    category: 'props',
    usage: 'Fighter craft & speeder cockpit models for Virtual Fighter Cockpit in Applications Workshop.',
  },
  {
    id: 'kenney-mini-arcade',
    name: 'Mini Arcade Kit',
    localPath: '/models/kenney/mini-arcade/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/mini-arcade',
    category: 'props',
    usage: 'Arcade cabinets, pinball, and interactive game stations in Games Studio.',
  },
  {
    id: 'kenney-nature',
    name: 'Nature Kit',
    localPath: '/models/kenney/nature/',
    source: 'Kenney',
    creator: 'Kenney (Kenney.nl)',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    originalUrl: 'https://kenney.nl/assets/nature-kit',
    category: 'nature',
    usage: 'Campus trees, palms, bushes, and rock formations across the world and Jungle Runner.',
  },
];
