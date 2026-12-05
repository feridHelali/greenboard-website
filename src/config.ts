// ─────────────────────────────────────────────────────────────────────────────
// Tout ce qui change d'une version à l'autre est ici : version, liens de téléchargement, empreinte, contact.
// Une valeur vide masque l'élément qui en dépend.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  url: 'https://greenboard-app.onrender.com',
  name: 'GreenBoard',
  tagline: "Le tableau infini de l'enseignant",
  publisher: 'Alfa Computers Apps',
  author: 'Ferid HELALI + Claude Code',
  repo: 'https://github.com/feridHelali/GreenBoard',
};

// Les binaires ne sont jamais dans le dépôt : ce sont les fichiers de la « release » GitHub de CE dépôt (public),
// renommés sans numéro de version pour que releases/latest/download/… vise toujours la dernière.
const releases = 'https://github.com/feridHelali/greenboard-website/releases/latest/download';

export const release = {
  version: '1.2.0',
  date: '2026-12',
  requirements: 'Windows 10 (1809 ou plus récent) ou Windows 11, 64 bits',
  setup: {
    url: `${releases}/GreenBoard-Setup.exe`,
    file: 'GreenBoard-Setup.exe',
    sizeLabel: '87 Mo',
    sha256: '4f87a6c907cddedc102297d3e65862b4f6777d60d4fdd23362eb48eb995a9d33',
  },
  sums: `${releases}/SHA256SUMS.txt`,
  trialDays: 30,
};

// Prix de la licence (un numéro de série). Tunisie en dinars, ailleurs en euros. Achat par WhatsApp / e-mail.
export const pricing = {
  tunisia: { amount: 60, currency: 'TND', label: '60 DT', region: 'Tunisie' },
  international: { amount: 20, currency: 'EUR', label: '20 €', region: 'International' },
};

// Identité légale de l'éditeur : uniquement des données d'entreprise publiques.
export const company = {
  brand: 'Alfa Computers Apps',
  legalName: 'ALFA COMPUTERS ET CONSULTINGS',
  form: 'Entreprise individuelle (personne physique)',
  owner: 'Ferid ben Ali HELALI',
  rne: '1100616S',
  taxId: '1100616/S/A/P/000',
  address: '4 rue du Port, avenue Farhat Hached, 5100 Mahdia, Tunisie',
};

export const contact = {
  person: 'Ferid HELALI',
  whatsapp: '21622457916',
  phoneDisplay: '+216 22 45 79 16',
  phoneHref: '+21622457916',
  email: '', // vide = masqué ; à renseigner seulement sur décision du propriétaire
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject: string, body = ''): string {
  if (!contact.email) return '';
  const q = `subject=${encodeURIComponent(subject)}` + (body ? `&body=${encodeURIComponent(body)}` : '');
  return `mailto:${contact.email}?${q}`;
}

export const messages = {
  general: "Bonjour, j'aimerais en savoir plus sur GreenBoard.",
  serial: "Bonjour, je souhaite obtenir un numéro de série GreenBoard. Établissement / matière : ",
  buyTunisia: "Bonjour, je souhaite acheter une licence GreenBoard (60 DT, Tunisie). Établissement / matière : ",
  buyInternational: "Bonjour, je souhaite acheter une licence GreenBoard (20 €). Pays / établissement : ",
  install: "Bonjour, j'ai besoin d'aide pour installer ou activer GreenBoard.",
  ai: "Bonjour, j'aimerais de l'aide pour connecter un assistant IA (MCP) à GreenBoard.",
  feedback: "Bonjour, j'ai une remarque sur GreenBoard : ",
};
