// =====================================================================
// КУРС МОДУЛЬДЕРІ — диссертацияның 1.2-тарауындағы 5 инновациялық әдіс
// ---------------------------------------------------------------------
// Курс — ОҚЫТУ бөлігі (қалыптастырушы эксперимент). Құзырет деңгейі тек
// кіріс/шығыс диагностика (assessment.js) арқылы өлшенеді.
//
// Әр модульдің құрылымы:
//   intro      — мақсат, дамитын құзыреттер, ұзақтығы
//   theory     — теориялық бөлімдер (дереккөздерімен)
//   example    — сабақтағы қолдану мысалы
//   scenarios  — педагогикалық жағдаяттар (best = ұсынылатын нұсқа индексі)
//   task       — практикалық тапсырма (жауабы базаға сақталады)
//   reflection — академиялық рефлексия сұрағы
//
// ready: false — модуль әлі жазылмаған («Дайындалуда» болып көрінеді).
// ⚠ Эксперимент басталғаннан кейін модуль мазмұнын өзгертпеңіз.
//
// МАЗМҰН мен ПЛАТФОРМА бөлек (content/README.md):
//   content/stations/*.json — педагогикалық мазмұн (кейін бизнес нұсқасына көшіріледі);
//   осы файл — тек диссертация платформасының баптаулары: id, ready, competencies, badge.
// =====================================================================

import caseStudy from '../../content/stations/02-case-study.json';
import gamification from '../../content/stations/04-gamification.json';

export const courseModules = [
  {
    id: 1,
    ready: false,
    method: 'Жобалық оқыту',
    title: 'Модуль 1: Жобалық оқыту',
    desc: 'Тарихи зерттеу жобасын жоспарлау, жүргізу және бағалау',
    competencies: ['method', 'management'],
    badge: { key: 'm1', name: 'Жоба жетекшісі' },
  },
  {
    // Мазмұны: content/stations/02-case-study.json
    ...caseStudy,
    id: 2,
    ready: true,
    competencies: ['critical', 'comm'],
    badge: { key: 'm2', name: 'Кейс шешуші' },
  },
  {
    id: 3,
    ready: false,
    method: 'Төңкерілген сынып',
    title: 'Модуль 3: Төңкерілген сынып',
    desc: 'Сабаққа дейінгі цифрлық материал және сыныптағы белсенді талқылау',
    competencies: ['digital', 'management'],
    badge: { key: 'm3', name: 'Төңкеріс шебері' },
  },
  {
    // Мазмұны: content/stations/04-gamification.json
    ...gamification,
    id: 4,
    ready: true,
    competencies: ['method', 'digital'],
    badge: { key: 'm4', name: 'Ойын шебері' },
  },
  {
    id: 5,
    ready: false,
    method: 'Цифрлық сторителлинг',
    title: 'Модуль 5: Цифрлық сторителлинг және VR/AR',
    desc: 'Тарихи нарратив, виртуалды және толықтырылған шындық',
    competencies: ['digital', 'critical'],
    badge: { key: 'm5', name: 'Тарих баяншысы' },
  },
];

export const readyModules = courseModules.filter((m) => m.ready);
