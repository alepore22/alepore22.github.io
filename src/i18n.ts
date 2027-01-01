// The site's two languages: Italian at "/", English under "/en/".
// Every interface text that is not part of a project lives here, side by side.
// Project texts are in src/content/work/ (Italian) and src/content/work-en/ (English).
import { site } from './site';

export type Lang = 'it' | 'en';

/** Home page of a language: "/" or "/en/". */
export const home = (lang: Lang) => (lang === 'en' ? '/en/' : '/');

/** For getStaticPaths: one route per language, Italian without a prefix. */
export const langRoutes = [
  { param: undefined, lang: 'it' },
  { param: 'en', lang: 'en' },
] as const satisfies readonly { param: string | undefined; lang: Lang }[];

const it = {
  locale: 'it_IT',
  // Who and where: "UI/UX designer e illustratore a Napoli".
  whoWhere: `${site.role.it} a ${site.city.it}`,
  nav: { work: 'Progetti', about: 'Chi sono', contact: 'Contatti' },
  navLabel: 'Principale',
  skip: 'Vai al contenuto',
  toTop: 'Torna su',
  defaultDescription: 'App, UI/UX, grafica e illustrazione.',
  portrait: 'Autoritratto di Angelo Lepore, disegnato con il suo tratto',
  numbers: ['zero', 'un', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici'],
  homeDescription: (count: string) => `App iOS e macOS, grafica e illustrazione: ${count} progetti raccontati dall’idea al risultato.`,
  iAm: 'Sono',
  lead: 'Disegno per rendere le cose più chiare, più umane e, quando va bene, un po’ più felici.',
  seeWork: 'Guarda i progetti',
  write: 'Scrivimi',
  ticker: ['UI/UX design', 'Illustrazione', 'Grafica', 'App iOS', 'Napoli'],
  workTitle: ['Ecco', 'progetti che raccontano come lavoro'],
  workNote: ['Spoiler: nessuno è perfetto,', 'ma tutti mi hanno lasciato qualcosa.'],
  filtersLabel: 'Filtra i progetti',
  filters: { tutti: 'Tutti', uiux: 'UI/UX', grafica: 'Grafica e illustrazione', app: 'App con Claude Code' },
  aboutTitle: 'Io sono Angelo',
  about: [
    'Per molti anche Lepo o Angolo, sono cresciuto tra matite e maratone di Star Wars. Mi muovo tra UI/UX, grafica e illustrazione, cercando sempre quell’equilibrio magico tra funzionalità e sorriso: perché se un design non ti fa dire “Uà”, allora non hai ancora finito il tuo lavoro.',
    'Sono fermamente convinto che anche i progetti più seri abbiano bisogno di leggerezza. Mi piace far ridere e raccontare attraverso forme e colori, senza troppe pose da “guru del design”.',
  ],
  facts: { base: 'Base', with: 'Lavoro con', do: 'Faccio', doText: 'UI/UX, grafica, illustrazione e app' },
  mailSubject: 'Ciao Angelo',
  contact: { mail: 'Scrivimi qui', linkedin: 'Qui per collegarti con me', behance: 'Qui altre cose molto carine' },
  copy: 'Copia l’indirizzo',
  copied: 'Copiato!',
  project: {
    when: 'Quando', what: 'Cosa', role: 'Ruolo', with: 'Con', tools: 'Strumenti',
    behance: 'Vedi il progetto su Behance', more: 'Altri progetti', next: 'Prossimo progetto',
  },
};

const en: typeof it = {
  locale: 'en_GB',
  whoWhere: `${site.role.en} in ${site.city.en}`,
  nav: { work: 'Work', about: 'About', contact: 'Contact' },
  navLabel: 'Main',
  skip: 'Skip to content',
  toTop: 'Back to top',
  defaultDescription: 'Apps, UI/UX, graphic design and illustration.',
  portrait: 'Self-portrait of Angelo Lepore, in his own drawing style',
  numbers: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'],
  homeDescription: (count) => `iOS and macOS apps, graphic design and illustration: ${count} projects, from idea to result.`,
  iAm: 'I’m',
  lead: 'I design to make things clearer, more human and, on a good day, a little happier.',
  seeWork: 'See the work',
  write: 'Write to me',
  ticker: ['UI/UX design', 'Illustration', 'Graphic design', 'iOS apps', 'Naples'],
  workTitle: ['Here are', 'projects that show how I work'],
  workNote: ['Spoiler: none of them is perfect,', 'but they all left me something.'],
  filtersLabel: 'Filter the projects',
  filters: { tutti: 'All', uiux: 'UI/UX', grafica: 'Graphics and illustration', app: 'Apps with Claude Code' },
  aboutTitle: 'I am Angelo',
  about: [
    'Also known as Lepo or Angolo, I grew up on pencils and Star Wars marathons. I move between UI/UX, graphic design and illustration, always looking for that magic balance between function and a smile: because if a design doesn’t make you say “Uà” (Neapolitan for “wow”), your work isn’t done yet.',
    'I firmly believe that even the most serious projects need some lightness. I like to make people laugh and to tell stories through shapes and colours, without posing as a “design guru”.',
  ],
  facts: { base: 'Based in', with: 'I work with', do: 'I do', doText: 'UI/UX, graphics, illustration and apps' },
  mailSubject: 'Hi Angelo',
  contact: { mail: 'Write to me here', linkedin: 'Connect with me here', behance: 'More very nice things here' },
  copy: 'Copy the address',
  copied: 'Copied!',
  project: {
    when: 'When', what: 'What', role: 'Role', with: 'With', tools: 'Tools',
    behance: 'See the project on Behance', more: 'More projects', next: 'Next project',
  },
};

export const texts = { it, en };
