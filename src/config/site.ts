/**
 * Configuración central del sitio. Todo lo que pueda cambiar sin tocar componentes vive aquí.
 */
export const site = {
  name: 'ONSET ONLINE',
  shortName: 'Onset Online',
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
