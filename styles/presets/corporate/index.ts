import { tagCategory } from '@/styles/presets/_factory';
import type { ThemePreset } from '@/types/theme';
import { adobeSpectrum } from './adobe-spectrum';
import { airbnbDls } from './airbnb-dls';
import { antDesign } from './ant-design';
import { appleHig } from './apple-hig';
import { arcoTdesign } from './arco-tdesign';
import { atlassianDesignSystem } from './atlassian-design-system';
import { bbcGel } from './bbc-gel';
import { gePredix } from './ge-predix';
import { githubPrimer } from './github-primer';
import { govukDesignSystem } from './govuk-design-system';
import { ibmCarbon } from './ibm-carbon';
import { ibmCommonUserAccess } from './ibm-common-user-access';
import { ibmCorporateDesign } from './ibm-corporate-design';
import { lufthansaIdentity } from './lufthansa-identity';
import { nasaGraphicsStandards } from './nasa-graphics-standards';
import { nycTransitGraphics } from './nyc-transit-graphics';
import { olivettiCorporate } from './olivetti-corporate';
import { palantirBlueprint } from './palantir-blueprint';
import { salesforceSlds } from './salesforce-slds';
import { sapFiori } from './sap-fiori';
import { shopifyPolaris } from './shopify-polaris';
import { siemensIx } from './siemens-ix';
import { swissFederalEch } from './swiss-federal-ech';
import { twitterBootstrap } from './twitter-bootstrap';
import { uberBaseWeb } from './uber-base-web';
import { uswds } from './uswds';
import { wcagAccessibility } from './wcag-accessibility';
import { xeroxStar8010 } from './xerox-star-8010';

export const CORPORATE_PRESETS: ThemePreset[] = tagCategory('Corporate & Civic', [
  olivettiCorporate,
  ibmCorporateDesign,
  lufthansaIdentity,
  nycTransitGraphics,
  nasaGraphicsStandards,
  xeroxStar8010,
  ibmCommonUserAccess,
  appleHig,
  twitterBootstrap,
  airbnbDls,
  shopifyPolaris,
  adobeSpectrum,
  uberBaseWeb,
  arcoTdesign,
  sapFiori,
  salesforceSlds,
  atlassianDesignSystem,
  antDesign,
  gePredix,
  ibmCarbon,
  palantirBlueprint,
  githubPrimer,
  siemensIx,
  wcagAccessibility,
  bbcGel,
  govukDesignSystem,
  uswds,
  swissFederalEch,
]);
