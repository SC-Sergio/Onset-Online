/** Configuración central del sitio. */
export const site = {
  name: 'Retro Online Hub',
  origin: 'https://sc-sergio.github.io',
  repo: 'SC-Sergio/RetroOnlineHub',
  issuesUrl: 'https://github.com/SC-Sergio/RetroOnlineHub/issues/new/choose',
  alias: 'Onset',
  themeColor: '#120c0b',
} as const;

/**
 * El código del launcher es privado; solo se enlazan los instaladores firmados de su repositorio
 * público de distribución. `npm run sync` guarda su última versión en src/data/releases.json.
 */
export const launcher = {
  releasesRepo: 'SC-Sergio/Retro-Online-Hub-Releases',
  releasesUrl: 'https://github.com/SC-Sergio/Retro-Online-Hub-Releases/releases',
  installerPattern: '^Retro-Online-Hub_.*_x64-setup\\.exe$',
  excludeAssetPattern: '\\.sig$|^latest\\.json$',
} as const;
