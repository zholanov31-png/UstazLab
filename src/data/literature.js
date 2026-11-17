// status: 'verified' — еңбек бар екені анық;
//         'check'    — авторы, атауы немесе жылы тексерілуі керек.
// 'check' белгісі тек зерттеушіге көрінеді. Әр жазбаны Google Scholar
// немесе кітапхана каталогы арқылы тексеріп, статусын жаңартыңыз.

export const literatureList = [
  { id: 1, status: 'verified', author: 'Kapp, K. M. (2012)', title: 'The Gamification of Learning and Instruction', desc: 'Геймификация негіздері және оқушының ішкі мотивациясын арттыру стратегиялары.' },
  { id: 2, status: 'verified', author: 'Караваев Н.Л., Соболева Е.В. (2019)', title: 'Совершенствование методологии геймификации в цифровой среде', desc: 'Цифрлық ортадағы геймификация және білім беру бейдждері.' },
  { id: 3, status: 'verified', author: 'Глизбург В.И., Самойлова Е.С. (2016)', title: 'Образовательный квест как средство формирования информационной культуры', desc: 'Веб-квест технологияларын сабақта қолдану.' },
  { id: 4, status: 'verified', author: 'Жумажанова С.К. және т.б. / Ы. Алтынсарин атындағы ҰБА (2024)', title: 'Формативті бағалауды жүзеге асыру бойынша нұсқаулық', desc: 'Қазақстандық стандартқа сай формативті бағалау.' },
  { id: 5, status: 'verified', author: 'Shavab, O. A. K., et al. (2023)', title: 'Fostering Creative Thinking Through Gamification in History Learning', desc: 'Тарих сабағында креативті ойлауды ойын арқылы дамыту.' },
  { id: 6, status: 'verified', author: 'Villena-Taranilla, R., Diago, P. D. (2025)', title: 'Challenges and Implications of Virtual Reality in History Education', desc: 'Тарихи кеңістікті VR арқылы қабылдаудың ерекшеліктері.' },
  { id: 7, status: 'verified', author: 'Алексеева А.З. және т.б. (2021)', title: 'Геймификация в образовании', desc: 'Мұғалімнің фасилитаторлық рөлі.' },
  { id: 8, status: 'verified', author: 'Mishra, P., & Koehler, M. J. (2006)', title: 'Technological Pedagogical Content Knowledge: A Framework for Teacher Knowledge', desc: 'Технология, педагогика және пәндік мазмұнды біріктіру моделі (TPACK).' },
  { id: 9, status: 'verified', author: 'Wineburg, S. (2001)', title: 'Historical Thinking and Other Unnatural Acts', desc: 'Тарихи деректермен сыни жұмыс істеуге үйрету.' },
  { id: 10, status: 'verified', author: 'Vygotsky, L. S. (1978)', title: 'Mind in Society: The Development of Higher Psychological Processes', desc: 'Жақын даму аймағы және әлеуметтік-конструктивті оқыту.' },
  { id: 11, status: 'verified', author: 'Deterding, S., et al. (2011)', title: 'From Game Design Elements to Gamefulness: Defining "Gamification"', desc: 'Геймификация ұғымының анықтамасы.' },
  { id: 12, status: 'verified', author: 'Hamari, J., Koivisto, J., & Sarsa, H. (2014)', title: 'Does Gamification Work? A Literature Review of Empirical Studies on Gamification', desc: 'Геймификация тиімділігі туралы эмпирикалық зерттеулерге шолу.' },
  { id: 13, status: 'check', author: 'Шоган В.В. (2007)', title: 'Методика преподавания истории в школе: новая технология', desc: 'Тұлғаға бағдарланған тарихи білім беру.' },
  { id: 14, status: 'check', author: 'Қойгелдиев М.Қ. (2015)', title: 'Тарих тағылымы және қазіргі заман', desc: 'Отандық тарихнамадағы ұлттық таным мен құндылықтар.' },
  { id: 15, status: 'verified', author: 'Lee, E. A. L., & Wong, K. W. (2014)', title: 'Learning with Desktop Virtual Reality: Low Spatial Ability Learners Are More Positively Affected', desc: 'Кеңістіктік қабілеті төмен оқушыларға desktop VR-дың әсері.' },
  { id: 16, status: 'verified', author: 'Hwang, G.-J., & Chien, S.-Y. (2022)', title: 'Definition, Roles, and Potential Research Issues of the Metaverse in Education: An AI Perspective', desc: 'Метаәлем мүмкіндіктерін білім беруде қолдану.' },
  { id: 17, status: 'check', author: 'ҚР Оқу-ағарту министрлігі (2022)', title: 'Тарих пәнін оқытудың заманауи әдістемелері (нұсқаулық)', desc: 'Жаңартылған білім беру мазмұны аясындағы тәсілдер.' },
  { id: 18, status: 'verified', author: 'Hattie, J. (2008)', title: 'Visible Learning: A Synthesis of Over 800 Meta-Analyses Relating to Achievement', desc: 'Кері байланыс пен мұғалімнің оқу жетістігіне әсері.' },
  { id: 19, status: 'verified', author: 'Koster, R. (2013)', title: 'A Theory of Fun for Game Design (2nd ed.)', desc: 'Ойынның меңгеру процесі ретіндегі тартымдылығы.' },
  { id: 20, status: 'verified', author: 'McGonigal, J. (2011)', title: 'Reality Is Broken: Why Games Make Us Better and How They Can Change the World', desc: 'Мағыналы мақсаттар арқылы табандылықты арттыру.' },
  { id: 21, status: 'check', author: 'Жоланов Ө.К., Сугирбаева Г.Д.', title: 'Тарих пәнін оқыту процесінде геймификация элементтерін қолданудың педагогикалық тиімділігі', desc: 'Тарихты оқытудағы геймификацияның теориялық негіздері, квест-сабақ, баламалы тарих, педагогикалық дизайн қағидалары. (Журнал атауы мен жылын қосыңыз.)' },
  { id: 22, status: 'verified', author: 'Herreid, C. F. (2007)', title: 'Start with a Story: The Case Study Method of Teaching College Science', desc: 'Кейс әдісінің түрлері, топтық және бүкіл сыныптық талқылауды ұйымдастыру. NSTA Press.' },
  { id: 23, status: 'verified', author: 'Merseth, K. K. (1991)', title: 'The Early History of Case-Based Instruction: Insights for Teacher Education Today', desc: 'Кейс әдісінің тарихы және оның мұғалім даярлаудағы мүмкіндіктері. Journal of Teacher Education, 42(4), 243–249.' },
  { id: 24, status: 'verified', author: 'Garvin, D. A. (2003)', title: 'Making the Case: Professional Education for the World of Practice', desc: 'Гарвардтың заң, бизнес және медицина мектептеріндегі кейс әдісінің дамуы. Harvard Magazine.' },
  { id: 25, status: 'verified', author: 'Seixas, P., & Morton, T. (2013)', title: 'The Big Six Historical Thinking Concepts', desc: 'Тарихи ойлаудың алты ұғымы, соның ішінде тарихи перспектива мен этикалық өлшем. Toronto: Nelson Education.' },
  { id: 26, status: 'verified', author: 'Кузьмин А.А. (2025)', title: 'Опыт применения проблемных заданий в формировании практических навыков студентов в процессе изучения дисциплины «История России»', desc: 'Тарихи деректерге негізделген кейспен жұмыс алгоритмі. Вестник СибИБИТ, 14(2), 23–28.' },
];
