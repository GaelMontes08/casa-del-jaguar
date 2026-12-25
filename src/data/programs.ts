export type ProgramId = '2d1n' | '5d4n' | '7d6n';

export interface RetreatProgram {
  id: ProgramId;
  days: number;
  nights: number;
  priceUsd: number;
  depositUsd: number;
  balanceUsd: number;
  recommended?: boolean;
  counts: {
    ceremonies: number;
    nights: number;
    meals: number;
    healthReview: number;
    massage: number;
    floralBath: number;
    yoga: number;
    excursions: number;
  };
  es: {
    duration: string;
    shortDuration: string;
    name: string;
    badge?: string;
    summary: string;
    schedule: string;
    integrationNote: string;
    highlights: string[];
  };
  en: {
    duration: string;
    shortDuration: string;
    name: string;
    badge?: string;
    summary: string;
    schedule: string;
    integrationNote: string;
    highlights: string[];
  };
}

export const DEPOSIT_USD = 100;

export const RETREAT_PROGRAMS: RetreatProgram[] = [
  {
    id: '2d1n',
    days: 2,
    nights: 1,
    priceUsd: 550,
    depositUsd: DEPOSIT_USD,
    balanceUsd: 450,
    counts: {
      ceremonies: 1,
      nights: 1,
      meals: 4,
      healthReview: 1,
      massage: 0,
      floralBath: 0,
      yoga: 0,
      excursions: 0,
    },
    es: {
      duration: '2 días y 1 noche',
      shortDuration: '2 días / 1 noche',
      name: 'Primer Encuentro',
      summary:
        'Una inmersión cuidada de una noche para quienes desean dar su primer paso con guía seria y privacidad total.',
      schedule: 'Fechas flexibles según noches de ceremonia y disponibilidad',
      integrationNote: 'Orientación previa y conversación de integración 1 a 1 al día siguiente',
      highlights: [
        '1 ceremonia tradicional shipibo con Sara, Richard y Denis',
        '1 noche en habitación privada con A/C, baño y WiFi Starlink',
        '4 comidas orgánicas alineadas a la dieta ceremonial',
        'Revisión confidencial de salud + orientación e integración 1 a 1',
        'Recojo y traslado al Aeropuerto de Iquitos (IQT)',
      ],
    },
    en: {
      duration: '2 days and 1 night',
      shortDuration: '2 days / 1 night',
      name: 'First Encounter',
      summary:
        'A focused one-night introduction for guests seeking a genuine first ceremony with experienced guidance and full privacy.',
      schedule: 'Flexible arrival dates based on ceremony schedule & availability',
      integrationNote: 'Pre-ceremony orientation + next-morning 1-on-1 integration',
      highlights: [
        '1 traditional Shipibo ceremony with Sara, Richard & Denis',
        '1 night in a private A/C room with ensuite bath & Starlink WiFi',
        '4 dieta-aligned organic meals & herbal infusions',
        'Confidential health review + orientation & 1-on-1 integration',
        'Included Iquitos Airport (IQT) pickup & drop-off',
      ],
    },
  },
  {
    id: '5d4n',
    days: 5,
    nights: 4,
    priceUsd: 1450,
    depositUsd: DEPOSIT_USD,
    balanceUsd: 1350,
    counts: {
      ceremonies: 3,
      nights: 4,
      meals: 13,
      healthReview: 1,
      massage: 1,
      floralBath: 1,
      yoga: 2,
      excursions: 1,
    },
    es: {
      duration: '5 días y 4 noches',
      shortDuration: '5 días / 4 noches',
      name: 'Reinicio Profundo',
      summary:
        'Pensado para quienes disponen de una semana laboral y buscan tres ceremonias con integración, descanso y río Amazonas.',
      schedule: 'Se une a los primeros 5 días del calendario o inicio flexible',
      integrationNote: 'Hemi-Sync, 2 sesiones de yoga e integración diaria entre ceremonias',
      highlights: [
        '3 ceremonias shipibo tradicionales con apoyo sobrio 2:1',
        '4 noches en habitación privada con A/C y 13 comidas orgánicas',
        '1 masaje terapéutico, 1 baño floral y 2 sesiones de yoga',
        'Hemi-Sync, círculos de integración y 1 excursión amazónica',
        'Traslados del Aeropuerto de Iquitos (IQT) incluidos',
      ],
    },
    en: {
      duration: '5 days and 4 nights',
      shortDuration: '5 days / 4 nights',
      name: 'Deep Reset',
      summary:
        'Designed for travelers with one week away from work who want three ceremonies, structured integration, and Amazon river time.',
      schedule: 'Joins the first 5 days of a scheduled retreat week or flexible start',
      integrationNote: 'Hemi-Sync, 2 restorative yoga sessions & daily integration',
      highlights: [
        '3 traditional Shipibo ceremonies with 2:1 sober night support',
        '4 nights in a private A/C room & 13 organic dieta meals',
        '1 therapeutic massage, 1 floral bath & 2 yoga sessions',
        'Hemi-Sync, integration circles & 1 guided Amazon excursion',
        'Included Iquitos Airport (IQT) transfers',
      ],
    },
  },
  {
    id: '7d6n',
    days: 7,
    nights: 6,
    priceUsd: 2000,
    depositUsd: DEPOSIT_USD,
    balanceUsd: 1900,
    recommended: true,
    counts: {
      ceremonies: 4,
      nights: 6,
      meals: 21,
      healthReview: 1,
      massage: 1,
      floralBath: 1,
      yoga: 3,
      excursions: 2,
    },
    es: {
      duration: '7 días y 6 noches',
      shortDuration: '7 días / 6 noches',
      name: 'Inmersión Completa',
      badge: 'Más elegido',
      summary:
        'Nuestro programa principal desde 2008: tiempo real entre cuatro ceremonias para soltar carga emocional e integrar con claridad.',
      schedule: 'Fechas semanales del calendario · Máximo 8 personas',
      integrationNote: 'Programa completo de Hemi-Sync, 3 sesiones de yoga e integración diaria',
      highlights: [
        '4 ceremonias shipibo tradicionales con Sara, Richard y Denis',
        '6 noches en habitación privada con A/C y 21 comidas orgánicas',
        '1 masaje terapéutico, 1 baño floral y 3 sesiones de yoga',
        'Hemi-Sync, integración diaria y 2 excursiones amazónicas',
        'Traslados del Aeropuerto de Iquitos (IQT) y seguimiento posterior',
      ],
    },
    en: {
      duration: '7 days and 6 nights',
      shortDuration: '7 days / 6 nights',
      name: 'Complete Immersion',
      badge: 'Most chosen',
      summary:
        'Our flagship program since 2008: unhurried space across four ceremonies to work through deep emotional weight and integrate clearly.',
      schedule: 'Scheduled weekly retreat dates · Maximum 8 guests',
      integrationNote: 'Full Hemi-Sync program, 3 yoga sessions & daily integration',
      highlights: [
        '4 traditional Shipibo ceremonies with Sara, Richard & Denis',
        '6 nights in a private A/C room & 21 organic dieta meals',
        '1 therapeutic massage, 1 floral bath & 3 yoga sessions',
        'Hemi-Sync, structured integration & 2 guided Amazon excursions',
        'Included Iquitos Airport (IQT) transfers & post-retreat support',
      ],
    },
  },
];

export const DEFAULT_PROGRAM_ID: ProgramId = '7d6n';

export function getProgramById(id: string | null | undefined): RetreatProgram {
  const found = RETREAT_PROGRAMS.find((program) => program.id === id);
  return found ?? RETREAT_PROGRAMS[RETREAT_PROGRAMS.length - 1];
}

export function isProgramId(value: string | null | undefined): value is ProgramId {
  return value === '2d1n' || value === '5d4n' || value === '7d6n';
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')} USD`;
}
