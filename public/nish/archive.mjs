const research = ['Расчёт Primes Academy по протоколам НИШ', 'https://www.primesacademy.kz/prohodnye-bally-nish-2026'];
const protocols2026 = ['Протокол НИШ №20 от 12.05.2026', 'https://res.nis.edu.kz/Overall/Table?contestId=835c572d-f16f-467d-8285-c6e3d9bd22af&lang=ru-Ru&listName=%D0%A1%D0%BF%D0%B8%D1%81%D0%BE%D0%BA+%D0%BE%D0%B1%D0%BB%D0%B0%D0%B4%D0%B0%D1%82%D0%B5%D0%BB%D0%B5%D0%B9+%D0%B3%D1%80%D0%B0%D0%BD%D1%82%D0%B0+%28%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB+%E2%84%9620+%D0%BE%D1%82+12.05.2026%29&onlyPageLangUrl=true&year=2026'];
const initial2023 = 'https://www.nis.edu.kz/storage/media/Files%20on%20top%20Grant%20Orken%20i%20reservny%20spisok/grant%20file%20ru/';

const schools = [
  ['Актау', 'Актау', 'Актау ХБН'],
  ['Актобе', 'Актобе', 'Актобе ФМН'],
  ['Алматы', 'Алматы-Медеу', 'Алматы ФМН'],
  ['Алматы', 'Алматы-Наурызбай', 'Алматы ХБН'],
  ['Астана', 'Астана', 'Астана МБ'],
  ['Астана', 'Астана-Нура', 'Астана ФМН'],
  ['Атырау', 'Атырау', 'Атырау ХБН'],
  ['Караганда', 'Караганда', 'Караганда ХБН'],
  ['Кокшетау', 'Кокшетау', 'Кокшетау ФМН'],
  ['Костанай', 'Костанай', 'Костанай ФМН'],
  ['Кызылорда', 'Кызылорда', 'Кызылорда ХБН'],
  ['Павлодар', 'Павлодар', 'Павлодар ХБН'],
  ['Петропавловск', 'Петропавловск', 'Петропавловск ХБН'],
  ['Семей', 'Семей', 'Семей ФМН'],
  ['Талдыкорган', 'Талдыкорган', 'Талдыкорган ФМН'],
  ['Тараз', 'Тараз', 'Тараз ФМН'],
  ['Туркестан', 'Туркестан', 'Туркестан ХБН'],
  ['Уральск', 'Уральск', 'Уральск ФМН'],
  ['Усть-Каменогорск', 'Усть-Каменогорск', 'Усть-Каменогорск ХБН'],
  ['Шымкент', 'Шымкент-Абай', 'Шымкент ФМН'],
  ['Шымкент', 'Шымкент-Каратау', 'Шымкент ХБН'],
];

// One row per school in the order above. A null means the source has no school value.
const scores = {
  2020: [925, 937, 1129, 1010, 1122, 1106, 946, 877, 816, 848, 876, 878, 779, 858, 855, 907, null, 899, 776, 988, 975],
  2021: [813, 818, 1103, 983, 1067, 1022, 855, 795, 778, 682, 788, 805, 634, 726, 790, 870, null, 862, 740, 919, 901],
  2022: [1048, 989, 1253, 1126, 1225, 1221, 987, 993, 803, 896, 944, 909, 803, 780, 938, 1082, 910, 991, 767, 1115, 1075],
  2023: [null, null, null, null, 1211, 1221, null, null, 856, null, null, null, null, null, null, 1003, null, null, null, null, null],
  2024: [1068, 1089, 1222, 1199, 1234, 1226, 1055, 1051, 945, 897, 998, 987, 855, 933, 1001, 1072, 1062, 1028, 917, 1100, 1092],
  2025: [1094, 1113, 1261, 1207, 1270, 1255, 1084, 1013, 1027, 936, 1016, 1022, 894, 903, 1065, 1048, 1080, 1040, 970, 1126, 1091],
  2026: [1110, 1104, 1255, 1271, 1297, 1281, 1087, 1077, 1049, 897, 1036, 990, 889, 942, 1091, 1103, 1120, 1036, 999, 1070, 1144],
};
const reserves2026 = [1102, 1072, 1239, 1262, 1295, 1267, 1035, 1065, 1020, 875, 1026, 981, 887, 927, 1073, 1080, 1089, 1029, 995, 1048, 1139];

export const years = {
  2020: {
    max: 1300,
    sources: [['Отчёт НИШ за 2020 год, стр. 18', 'https://www.nis.edu.kz/storage/files/01JSKD0X3PZYWMP240DSA7XD6V.pdf#page=18']],
  },
  2021: {
    max: 1300,
    sources: [['Отчёт НИШ за 2021 год, стр. 13–14', 'https://www.nis.edu.kz/storage/files/01JSKD3F8WEY8SQB1BC5N9E8DV.pdf#page=13']],
  },
  2022: {
    max: 1500,
    sources: [['Отчёт НИШ за 2022 год, стр. 18', 'https://www.nis.edu.kz/storage/files/01JSKD8CFT9DXP7TQRGQAFNMXN.pdf#page=18']],
  },
  2023: {
    max: 1500,
    note: 'Минимум в опубликованных списках первой волны. Данные за этот год частичные.',
    sources: [
      ['Астана ФМН', initial2023 + '1.%20%D0%90%D1%81%D1%82%D0%B0%D0%BD%D0%B0%20%D0%A4%D0%9C%D0%9D.pdf#page=6'],
      ['Астана МБ', initial2023 + '2.%20Astana%20IB.pdf#page=6'],
      ['Кокшетау', initial2023 + '11.%20Kokshetau.pdf#page=5'],
      ['Тараз', initial2023 + '18.%20Taraz.pdf#page=6'],
      ['Годовой отчёт НИШ за 2023 год', 'https://www.nis.edu.kz/storage/files/01JMKZEFF0NS4C8MYKF718HHY7.pdf#page=15'],
    ],
  },
  2024: { max: 1500, note: 'Первая волна по протоколу №25 от 14.05.2024.', sources: [research] },
  2025: { max: 1500, note: 'Первая волна по протоколу №21 от 13.05.2025.', sources: [research] },
  2026: {
    max: 1500,
    note: 'Первая волна по протоколу №20 от 12.05.2026. Доборы учтены по опубликованным протоколам до 24.08.2026 включительно.',
    sources: [protocols2026, research],
  },
};

export const cities = [...new Set(schools.map(([city]) => city))];

export function getRows(year, selectedCity = '') {
  return schools.flatMap(([city, modern, legacy], index) => {
    const score = scores[year][index];
    if (score === null || (selectedCity && city !== selectedCity)) return [];
    const school = year < 2024 ? legacy : modern;
    const name = year < 2022 && city === 'Астана' ? school.replace('Астана', 'Нур-Султан') : school;
    return [{ name, score, reserve: year === 2026 ? reserves2026[index] : null }];
  });
}
