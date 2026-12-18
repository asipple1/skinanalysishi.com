// Before/after cases for the homepage results slider.
// Images live in src/assets/results/<id>-before.jpg and <id>-after.jpg
// (split from the original side-by-side photos in src/assets/treaments/).
//
// `source: 'client'` = a Skin Analysis client (signed media consent on file).
// `source: 'manufacturer'` = a product maker's marketing photo. These MUST keep
// a visible `credit` line saying so; never present them as our own clients.

export interface ResultCase {
  id: string;
  title: string;
  description: string;
  timing: string;
  source: 'client' | 'manufacturer';
  credit?: string;
}

export interface ResultService {
  id: string;
  label: string;
  href: string;
  cases: ResultCase[];
}

const crown =
  'Manufacturer photo from Crown Aesthetics, makers of SkinPen®. Treated by another provider, not a Skin Analysis client.';
const zo =
  'Manufacturer photo from ZO® Skin Health (© 2016 Zein Obagi, MD). Not a Skin Analysis client.';

export const resultServices: ResultService[] = [
  {
    id: 'dysport',
    label: 'Dysport®',
    href: '/treatments/dysport/',
    cases: [
      {
        id: 'dysport-crows-feet',
        title: "Crow's feet",
        description: 'Lines at the outer corner of the eye when smiling, before and two weeks after one Dysport® treatment.',
        timing: '2 weeks after',
        source: 'client',
      },
      {
        id: 'dysport-frown-lines',
        title: 'Frown lines',
        description: 'The "11s" between the brows while frowning, before and two weeks after one Dysport® treatment.',
        timing: '2 weeks after',
        source: 'client',
      },
      {
        id: 'dysport-crows-feet-2',
        title: "Crow's feet, side view",
        description: 'Smile lines around the eye from the side, before and two weeks after one Dysport® treatment.',
        timing: '2 weeks after',
        source: 'client',
      },
    ],
  },
  {
    id: 'skinpen',
    label: 'SkinPen® Microneedling',
    href: '/treatments/skinpen-microneedling/',
    cases: [
      {
        id: 'skinpen-acne-scars',
        title: 'Acne scarring',
        description: 'Pitted texture on the cheek after two SkinPen® microneedling sessions.',
        timing: '2 sessions',
        source: 'manufacturer',
        credit: crown,
      },
      {
        id: 'skinpen-neck',
        title: 'Neck lines',
        description: 'Crepey texture and lines along the neck after four SkinPen® microneedling sessions.',
        timing: '4 sessions',
        source: 'manufacturer',
        credit: crown,
      },
    ],
  },
  {
    id: 'peels',
    label: 'Chemical Peels',
    href: '/treatments/chemical-peels/',
    cases: [
      {
        id: 'peel-sun-damage',
        title: 'Sun damage + freckles',
        description: 'Five months of medical-grade home care, plus an in-office ZO 3-Step Peel® once a month for three months.',
        timing: '8 months',
        source: 'manufacturer',
        credit: zo,
      },
      {
        id: 'peel-acne',
        title: 'Acne + post-acne marks',
        description: 'Three months of medical-grade home care, plus an in-office ZO 3-Step Peel® once a month for three months.',
        timing: '6 months',
        source: 'manufacturer',
        credit: zo,
      },
      {
        id: 'peel-melasma-1',
        title: 'Melasma',
        description: 'Six months of pigment-control home care, plus an in-office ZO 3-Step Peel® once a month for three months, then ongoing maintenance.',
        timing: '8 months',
        source: 'manufacturer',
        credit: zo,
      },
      {
        id: 'peel-melasma-2',
        title: 'Melasma, side view',
        description: 'Six months of pigment-control home care, plus an in-office ZO 3-Step Peel® once a month for three months, then ongoing maintenance.',
        timing: '8 months',
        source: 'manufacturer',
        credit: zo,
      },
    ],
  },
];
