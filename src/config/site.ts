/**
 * Configuración central del sitio. Todo lo que pueda cambiar sin tocar componentes vive aquí.
 */
export const site = {
  name: 'Retro Online Hub',
  shortName: 'Retro Online Hub',
  url: 'https://sc-sergio.github.io/Onset-Online/',
  repo: 'SC-Sergio/Onset-Online',
  repoUrl: 'https://github.com/SC-Sergio/Onset-Online',
  developer: {
    alias: 'Onset',
    country: { es: 'Chile', en: 'Chile' },
    github: 'https://github.com/SC-Sergio',
  },
  themeColor: '#070a12',
} as const;

/**
 * Launcher Retro Online Hub. El código es privado; solo se enlazan los instaladores firmados
 * del repositorio público de distribución. `npm run sync` guarda su última versión en
 * src/data/releases.json (`launcher`). Sin datos sincronizados se enlaza la página de releases.
 */
export const launcher = {
  name: 'Retro Online Hub',
  releasesRepo: 'SC-Sergio/Retro-Online-Hub-Releases',
  releasesUrl: 'https://github.com/SC-Sergio/Retro-Online-Hub-Releases/releases',
  latestUrl: 'https://github.com/SC-Sergio/Retro-Online-Hub-Releases/releases/latest',
  installerPattern: '^Retro-Online-Hub_.*_x64-setup\\.exe$',
  excludeAssetPattern: '\\.sig$|^latest\\.json$',
  os: 'Windows 10/11 (64 bits)',
} as const;

/**
 * Comunidad. Por ahora todo funciona con GitHub Issues (gratis y ya habilitado).
 * Para activar GitHub Discussions + Giscus ver docs/DEPLOYMENT.md → "Comunidad".
 */
export const community = {
  issuesNew: 'https://github.com/SC-Sergio/Onset-Online/issues/new/choose',
  issuesList: 'https://github.com/SC-Sergio/Onset-Online/issues',
  templates: {
    bug: 'https://github.com/SC-Sergio/Onset-Online/issues/new?template=bug_report.yml',
    feature: 'https://github.com/SC-Sergio/Onset-Online/issues/new?template=feature_request.yml',
    game: 'https://github.com/SC-Sergio/Onset-Online/issues/new?template=game_proposal.yml',
    feedback: 'https://github.com/SC-Sergio/Onset-Online/issues/new?template=feedback.yml',
  },
  discussions: {
    enabled: false,
    url: 'https://github.com/SC-Sergio/Onset-Online/discussions',
  },
  giscus: {
    enabled: false,
    repo: 'SC-Sergio/Onset-Online',
    repoId: '',
    category: 'General',
    categoryId: '',
  },
} as const;

/**
 * Apoyo voluntario al desarrollo. Desactivado hasta que el propietario entregue
 * y autorice enlaces reales. Ver docs/HANDOFF.md → "Activar donaciones".
 * Ejemplo: { id: 'kofi', label: 'Ko-fi', url: 'https://ko-fi.com/<usuario>' }
 */
export const support: {
  enabled: boolean;
  methods: { id: string; label: string; url: string }[];
} = {
  enabled: false,
  methods: [],
};
