// Թիմ։ Նկարները՝ public/team/<slug>.jpg։ show:false՝ չցուցադրել հանրային կայքում։
export const team = [
  { slug: 'tigran-mamikonyan', name: 'Տիգրան Մամիկոնյան', role: 'Գլխավոր ճարտարագետ կոնստրուկտոր', photo: '', bio: '', show: true },
  { slug: 'lusine-javadyan', name: 'Լուսինե Ջավադյան', role: 'Գլխավոր ճարտարապետ', photo: '', bio: '', show: true },
  { slug: 'gayane-gedelyan', name: 'Գայանե Գեդելյան', role: 'Ճարտարագետ կոնստրուկտոր', photo: '', bio: '', show: true },
  { slug: 'armen-nikoghosyan', name: 'Արմեն Նիկողոսյան', role: 'Ճարտարագետ կոնստրուկտոր', photo: '', bio: '', show: true },
  // Հաշվապահին ցույց տալը սպասում է Տիգրանի պատասխանին
  { slug: 'anahit-vanesyan', name: 'Անահիտ Վանեսյան', role: 'Գլխավոր հաշվապահ', photo: '', bio: '', show: false },
];
export const shownTeam = team.filter((m) => m.show);
