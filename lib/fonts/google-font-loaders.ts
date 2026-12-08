import {
  Abril_Fatface,
  Anton,
  Archivo,
  Archivo_Black,
  Atkinson_Hyperlegible,
  Bangers,
  Barlow_Condensed,
  Bungee,
  Cascadia_Code,
  Cascadia_Mono,
  Cinzel,
  Cormorant_Garamond,
  Cormorant_Unicase,
  Courier_Prime,
  DM_Mono,
  DM_Sans,
  EB_Garamond,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  IBM_Plex_Serif,
  IM_Fell_English,
  Inter,
  JetBrains_Mono,
  Libre_Baskerville,
  Marcellus,
  Merriweather,
  Modak,
  Noto_Sans,
  Noto_Sans_JP,
  Nunito_Sans,
  Orbitron,
  Oswald,
  Permanent_Marker,
  Playfair_Display,
  Poiret_One,
  Poppins,
  Press_Start_2P,
  Public_Sans,
  Rajdhani,
  Roboto,
  Roboto_Flex,
  Roboto_Mono,
  Share_Tech_Mono,
  Shippori_Mincho,
  Silkscreen,
  Source_Code_Pro,
  Source_Sans_3,
  Source_Serif_4,
  Space_Grotesk,
  Space_Mono,
  Special_Elite,
  Spectral,
  Syne,
  UnifrakturMaguntia,
  VT323,
} from 'next/font/google';

const abril_fatface = Abril_Fatface({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-abril-fatface',
  display: 'swap',
  preload: false,
});

const anton = Anton({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
  preload: false,
});

const archivo = Archivo({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
  preload: false,
});

const archivo_black = Archivo_Black({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-archivo-black',
  display: 'swap',
  preload: false,
});

const atkinson_hyperlegible = Atkinson_Hyperlegible({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-atkinson-hyperlegible',
  display: 'swap',
  preload: false,
});

const bangers = Bangers({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-bangers',
  display: 'swap',
  preload: false,
});

const barlow_condensed = Barlow_Condensed({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-barlow-condensed',
  display: 'swap',
  preload: false,
});

const bungee = Bungee({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-bungee',
  display: 'swap',
  preload: false,
});

const cascadia_code = Cascadia_Code({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cascadia-code',
  display: 'swap',
  preload: false,
  // No metric-override table exists for Cascadia, so skip synthetic fallback
  // generation instead of emitting a build warning on every compile.
  adjustFontFallback: false,
});

const cascadia_mono = Cascadia_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cascadia-mono',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

const cinzel = Cinzel({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
  preload: false,
});

const cormorant_garamond = Cormorant_Garamond({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant-garamond',
  display: 'swap',
  preload: false,
});

const cormorant_unicase = Cormorant_Unicase({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant-unicase',
  display: 'swap',
  preload: false,
});

const courier_prime = Courier_Prime({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-courier-prime',
  display: 'swap',
  preload: false,
});

const dm_mono = DM_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
  preload: false,
});

const dm_sans = DM_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  preload: false,
});

const eb_garamond = EB_Garamond({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-eb-garamond',
  display: 'swap',
  preload: false,
});

const ibm_plex_mono = IBM_Plex_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  preload: false,
});

const ibm_plex_sans = IBM_Plex_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
  preload: false,
});

const ibm_plex_serif = IBM_Plex_Serif({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-serif',
  display: 'swap',
  preload: false,
});

const im_fell_english = IM_Fell_English({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-im-fell-english',
  display: 'swap',
  preload: false,
});

const inter = Inter({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: false,
});

const jetbrains_mono = JetBrains_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: false,
});

const libre_baskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-libre-baskerville',
  display: 'swap',
  preload: false,
});

const marcellus = Marcellus({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-marcellus',
  display: 'swap',
  preload: false,
});

const merriweather = Merriweather({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-merriweather',
  display: 'swap',
  preload: false,
});

const modak = Modak({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-modak',
  display: 'swap',
  preload: false,
});

const noto_sans = Noto_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-noto-sans',
  display: 'swap',
  preload: false,
});

const noto_sans_jp = Noto_Sans_JP({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
  preload: false,
});

const nunito_sans = Nunito_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-nunito-sans',
  display: 'swap',
  preload: false,
});

const orbitron = Orbitron({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
  preload: false,
});

const oswald = Oswald({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
  preload: false,
});

const permanent_marker = Permanent_Marker({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-permanent-marker',
  display: 'swap',
  preload: false,
});

const playfair_display = Playfair_Display({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
  preload: false,
});

const poiret_one = Poiret_One({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-poiret-one',
  display: 'swap',
  preload: false,
});

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  preload: false,
});

const press_start_2p = Press_Start_2P({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-press-start-2p',
  display: 'swap',
  preload: false,
});

const public_sans = Public_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-public-sans',
  display: 'swap',
  preload: false,
});

const rajdhani = Rajdhani({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-rajdhani',
  display: 'swap',
  preload: false,
});

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
  preload: false,
});

const roboto_flex = Roboto_Flex({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-roboto-flex',
  display: 'swap',
  preload: false,
});

const roboto_mono = Roboto_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
  preload: false,
});

const share_tech_mono = Share_Tech_Mono({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-share-tech-mono',
  display: 'swap',
  preload: false,
});

const shippori_mincho = Shippori_Mincho({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-shippori-mincho',
  display: 'swap',
  preload: false,
});

const silkscreen = Silkscreen({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-silkscreen',
  display: 'swap',
  preload: false,
});

const source_code_pro = Source_Code_Pro({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-source-code-pro',
  display: 'swap',
  preload: false,
});

const source_sans_3 = Source_Sans_3({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-source-sans-3',
  display: 'swap',
  preload: false,
});

const source_serif_4 = Source_Serif_4({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-source-serif-4',
  display: 'swap',
  preload: false,
});

const space_grotesk = Space_Grotesk({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  preload: false,
});

const space_mono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
  preload: false,
});

const special_elite = Special_Elite({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-special-elite',
  display: 'swap',
  preload: false,
});

const spectral = Spectral({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-spectral',
  display: 'swap',
  preload: false,
});

const syne = Syne({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  preload: false,
});

const unifrakturmaguntia = UnifrakturMaguntia({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-unifrakturmaguntia',
  display: 'swap',
  preload: false,
});

const vt323 = VT323({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-vt323',
  display: 'swap',
  preload: false,
});

const LOADED = [
  abril_fatface,
  anton,
  archivo,
  archivo_black,
  atkinson_hyperlegible,
  bangers,
  barlow_condensed,
  bungee,
  cascadia_code,
  cascadia_mono,
  cinzel,
  cormorant_garamond,
  cormorant_unicase,
  courier_prime,
  dm_mono,
  dm_sans,
  eb_garamond,
  ibm_plex_mono,
  ibm_plex_sans,
  ibm_plex_serif,
  im_fell_english,
  inter,
  jetbrains_mono,
  libre_baskerville,
  marcellus,
  merriweather,
  modak,
  noto_sans,
  noto_sans_jp,
  nunito_sans,
  orbitron,
  oswald,
  permanent_marker,
  playfair_display,
  poiret_one,
  poppins,
  press_start_2p,
  public_sans,
  rajdhani,
  roboto,
  roboto_flex,
  roboto_mono,
  share_tech_mono,
  shippori_mincho,
  silkscreen,
  source_code_pro,
  source_sans_3,
  source_serif_4,
  space_grotesk,
  space_mono,
  special_elite,
  spectral,
  syne,
  unifrakturmaguntia,
  vt323,
] as const;

export const GOOGLE_FONT_VARIABLE_CLASSES: string = LOADED.map((f) => f.variable).join(' ');
export { GOOGLE_FONT_DEFS } from './google-fonts';
