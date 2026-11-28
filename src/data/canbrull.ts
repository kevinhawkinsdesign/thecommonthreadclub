// Upcoming workshops at Can Brull, from mkpotterystudio.com/workshops
// (checked 28 November 2026). Tickets and full programmes are on their
// site; a workshop drops off here once its end date has passed.
type Text = { en: string; es: string; ca: string };

export interface Workshop {
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
  title: Text;
  note: Text;
}

export const workshops: Workshop[] = [
  {
    start: '2026-12-05',
    end: '2026-12-06',
    title: { en: 'Raku technique', es: 'Técnica raku', ca: 'Tècnica raku' },
    note: { en: 'Smoke, fire and quick transformation.', es: 'Humo, fuego y transformación rápida.', ca: 'Fum, foc i transformació ràpida.' },
  },
  {
    start: '2027-02-19',
    end: '2027-02-21',
    title: { en: 'Large-format pieces', es: 'Piezas de gran formato', ca: 'Peces de gran format' },
    note: { en: 'Building scale with control.', es: 'Construir a gran escala con control.', ca: 'Construir a gran escala amb control.' },
  },
  {
    start: '2027-03-15',
    end: '2027-03-20',
    title: { en: 'Kujiragama firing week', es: 'Semana de cocción en Kujiragama', ca: 'Setmana de cocció a Kujiragama' },
    note: { en: 'A week around the fire.', es: 'Una semana alrededor del fuego.', ca: 'Una setmana al voltant del foc.' },
  },
  {
    start: '2027-04-08',
    end: '2027-04-11',
    title: { en: 'Fast firing', es: 'Cocción rápida', ca: 'Cocció ràpida' },
    note: { en: 'Shorter firings, faster learning.', es: 'Cocciones más cortas, aprendizaje más rápido.', ca: 'Coccions més curtes, aprenentatge més ràpid.' },
  },
  {
    start: '2027-05-14',
    end: '2027-05-16',
    title: { en: 'Natural glazes intensive', es: 'Intensivo de esmaltes naturales', ca: 'Intensiu d’esmalts naturals' },
    note: {
      en: 'Three days of raw materials, ash and glaze testing with Adele Williams.',
      es: 'Tres días de materias primas, ceniza y pruebas de esmaltes con Adele Williams.',
      ca: 'Tres dies de matèries primeres, cendra i proves d’esmalts amb Adele Williams.',
    },
  },
];

export const upcomingWorkshops = () => {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Madrid' });
  return workshops.filter((w) => w.end >= today);
};

export const links = {
  canbrull: 'https://canbrull.com/',
  canbrullAgenda: 'https://canbrull.com/agenda/',
  mkWorkshops: 'https://mkpotterystudio.com/workshops/',
  mk: 'https://mkpotterystudio.com/',
};
