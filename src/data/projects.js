// Նախագծերի ցանկ։ Նոր նախագիծ ավելացնելու համար պատճենիր մեկ բլոկ և փոխիր տվյալները։
// scope՝ BASE-ի կատարած աշխատանքների ցանկ, people՝ [{slug, role}] (slug-երը՝ team.js-ից)
// category: 'architecture' կամ 'engineering'
// Նկարները դիր public/img/ թղթապանակում։
// ՈՒՇԱԴՐՈՒԹՅՈՒՆ. ստորև տվյալները ժամանակավոր են (դիզայնից), պետք է փոխարինել իրականով։
export const projects = [
  {
    slug: 'komitas-56',
    category: 'architecture',
    title: 'Պանորամա բազմաֆունկցիոնալ բնակելի համալիր',
    cover: '/img/arch-2.jpg',
    gallery: ['/img/arch-2.jpg', '/img/arch-3.jpg', '/img/arch-4.jpg', '/img/arch-5.jpg', '/img/arch-6.jpg'],
    description:
      'Այս նախագիծը բազմաֆունկցիոնալ բնակելի համալիր է, որը ներդաշնակորեն միավորում է բնակելի, հասարակական և կանաչ տարածքները։ Աստիճանաձև ծավալային լուծումը յուրաքանչյուր բնակարանի համար ապահովում է բաց տեռաս և տեսարան դեպի քաղաք։',
    specs: [
      ['Հասցե', 'Երևան, Կոմիտաս 56'],
      ['Տարի', '2023'],
      ['Կարգավիճակ', 'Ավարտված'],
      ['Մակերես', '1500 քմ'],
    ],
    // BASE-ի կատարած աշխատանքները (ընկերության մակարդակով)
    scope: ['Ճարտարապետական նախագծում', 'Կոնստրուկտիվ նախագծում և հաշվարկ'],
    // Մասնագետները և դերը այս նախագծում (slug -> դեր). ՏՎՅԱԼՆԵՐԸ ԺԱՄԱՆԱԿԱՎՈՐ ԵՆ։
    people: [
      { slug: 'lusine-javadyan', role: 'Ճարտարապետական նախագծի ղեկավար' },
      { slug: 'tigran-mamikonyan', role: 'Կոնստրուկցիաների հաշվարկ և նախագծում' },
    ],
    address: 'Հայաստան, Երևան, Կոմիտաս 56',
    mapQuery: 'Komitas Ave 56, Yerevan',
  },
  {
    slug: 'adonts',
    category: 'architecture',
    title: 'Բնակելի շենք Ադոնց փողոցում',
    cover: '/img/arch-3.jpg',
    gallery: ['/img/arch-3.jpg', '/img/arch-5.jpg'],
    description: 'Ժամանակակից բնակելի շենք՝ ապակեպատ ճակատներով և կանաչ տանիքով։',
    specs: [
      ['Հասցե', 'Երևան, Ադոնցի փող.'],
      ['Կարգավիճակ', 'Ընթացքում'],
    ],
    address: 'Հայաստան, Երևան, Ադոնցի փողոց',
    mapQuery: 'Adonts St, Yerevan',
  },
  {
    slug: 'residential-tower',
    category: 'architecture',
    title: 'Բազմաբնակարան բնակելի համալիր',
    cover: '/img/arch-4.jpg',
    gallery: ['/img/arch-4.jpg'],
    description: 'Բազմահարկ բնակելի համալիր՝ ներքին բակով և խաղահրապարակով։',
    specs: [['Կարգավիճակ', 'Ավարտված']],
  },
  {
    slug: 'business-center',
    category: 'architecture',
    title: 'Բիզնես կենտրոն',
    cover: '/img/arch-5.jpg',
    gallery: ['/img/arch-5.jpg'],
    description: 'Գրասենյակային և առևտրային բազմաֆունկցիոնալ կառույց։',
    specs: [['Կարգավիճակ', 'Նախագծում']],
  },
  {
    slug: 'winter-tower',
    category: 'architecture',
    title: 'Բնակելի աշտարակ',
    cover: '/img/arch-6.jpg',
    gallery: ['/img/arch-6.jpg'],
    description: 'Բարձրահարկ բնակելի շենք՝ ստորին հարկերում առևտրային տարածքներով։',
    specs: [['Կարգավիճակ', 'Ավարտված']],
  },
  {
    slug: 'abovyan-commercial',
    category: 'engineering',
    title: 'Կոմերցիոն տարածք Աբովյան փողոցում',
    cover: '/img/eng-2.jpg',
    gallery: ['/img/eng-2.jpg', '/img/eng-3.jpg', '/img/eng-4.jpg'],
    description: 'Կոմերցիոն տարածքի կոնստրուկտիվ նախագծում և սեյսմակայունության հաշվարկ։',
    specs: [
      ['Հասցե', 'Երևան, Աբովյան փող.'],
      ['Կարգավիճակ', 'Ավարտված'],
    ],
    address: 'Հայաստան, Երևան, Աբովյան փողոց',
    mapQuery: 'Abovyan St, Yerevan',
  },
  {
    slug: 'interior-structure',
    category: 'engineering',
    title: 'Ներքին պարուրաձև աստիճանի կոնստրուկցիա',
    cover: '/img/eng-3.jpg',
    gallery: ['/img/eng-3.jpg'],
    description: 'Մետաղական պարուրաձև աստիճանի և միջհարկային ծածկերի նախագծում։',
    specs: [['Կարգավիճակ', 'Ավարտված']],
  },
  {
    slug: 'two-storey-building',
    category: 'engineering',
    title: 'Երկհարկանի հասարակական շենք',
    cover: '/img/eng-4.jpg',
    gallery: ['/img/eng-4.jpg'],
    description: 'Երկաթբետոնե կարկասով հասարակական շենքի կոնստրուկտիվ նախագիծ։',
    specs: [['Կարգավիճակ', 'Ավարտված']],
  },
];
