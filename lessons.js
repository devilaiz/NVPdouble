async function renderLessons() {
  try {
    const resp = await fetch('./manifest.json');
    if (!resp.ok) throw new Error('Не найден manifest.json');
    const manifest = await resp.json();

    const valuesDiv = document.querySelector('.values');
    valuesDiv.innerHTML = '';

    manifest.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'lesson-card';
      card.onclick = function () {
        openLesson(item.file, item.heading);
      };

      const img = document.createElement('img');
      img.className = 'lesson-img';
      img.src = item.image || './imgs/placeholder.png'; 
      img.alt = item.heading;

      img.onerror = function () {
        this.src = './imgs/placeholder.png';
      };

      const info = document.createElement('div');
      info.className = 'lesson-info';
      info.innerHTML = '<h3>' + item.heading + '</h3>';

      card.appendChild(img);
      card.appendChild(info);
      valuesDiv.appendChild(card);
    });
  } catch (e) {
    console.error(e);
    const valuesDiv = document.querySelector('.values');
    if (valuesDiv) {
      valuesDiv.innerHTML = '<p style="color:#fff;">Ошибка загрузки списка уроков.</p>';
    }
  }
}


async function openLesson(file, heading){
  try{
    const response = await fetch(`./lessons/${file}`);
    if(!response.ok) throw new Error('Занятие не найдено');
    const content = await response.text();
    document.getElementById('values-page').style.display='none';
    document.getElementById('literature-content').style.display='none';
    document.getElementById('lesson-content').style.display='block';
    const titleEl = document.getElementById('lesson-title');
titleEl.innerText = heading;
titleEl.classList.add('lesson-heading-colored');

    document.getElementById('lesson-text').innerHTML = content;
    ['theory','practice','desc','appendix'].forEach(function(s){
      const el = document.getElementById(s);
      if(!el) return;
      if(s==='theory'){ el.style.display='block'; el.classList.remove('hidden'); }
      else { el.style.display='none'; el.classList.add('hidden'); }
    });
    window.scrollTo({top:0, behavior:'auto'});
  }catch(err){
    console.error(err);
    document.getElementById('values-page').style.display='none';
    document.getElementById('lesson-content').style.display='block';
    document.getElementById('lesson-title').innerText = heading || 'Занятие';
    document.getElementById('lesson-text').innerHTML = '<p>Контент занятия не найден. Помести файл в папку <code>lessons/</code>.</p>';
  }
}

function goBack(){
  document.getElementById('lesson-content').style.display='none';
  document.getElementById('literature-content').style.display='none';
  document.getElementById('values-page').style.display='block';
}

function showSection(id){
  ['theory','practice','desc','appendix'].forEach(function(s){
    const el = document.getElementById(s);
    if(!el) return;
    el.style.display = (s===id)?'block':'none';
    if(s===id) el.classList.remove('hidden'); else el.classList.add('hidden');
  });
  window.scrollTo({top:0, behavior:'smooth'});
}

document.addEventListener('DOMContentLoaded', renderLessons);

function openTitlePage() {
  document.getElementById('values-page').style.display = 'none';
  document.getElementById('lesson-content').style.display = 'block';
  document.getElementById('literature-content').style.display = 'none';
  document.getElementById('lesson-title').innerHTML = `
  <h2 style="text-align:center; font-size:26px; font-weight:800; color:#7CFC00; margin-bottom:20px;">
    Титульный лист
  </h2>
`;

  document.getElementById('lesson-text').innerHTML = `
    <div style="text-align:center; line-height:1.8; font-size:16px;">

      <p>КГКП «Костанайский политехнический высший колледж»</p>
      <p>Управления образования акимата Костанайской области</p>

      <br><br>

      <!-- Фото / логотип -->
      <div style="margin:30px 0;">
        <img src="./imgs/тит.jpg" alt="Эмблема курса" style="max-width:600px; ">
      </div>

      <br>

      <h2 style="font-weight:600; text-transform:uppercase; margin:10px 0;">
        Факультативный курс
      </h2>

      <h1 style="font-weight:700; text-transform:uppercase; margin:20px 0; font-size:26px;">
        «Психологическая устойчивость военнослужащих»
      </h1>

      <h3 style="margin-bottom:40px; font-weight:500; border:none;">
  для студентов 1 курса колледжей
</h3>

      <br><br><br><br><br>

      <p style="text-align:right; margin-right:40px; font-size:18px; font-weight:700; line-height:1.6;">
        Авторы:<br>
        Преподаватели-организаторы<br>
        НВиТП Нурканов М.К., Фатхудинов Р.Р.
      </p>

      <br><br><br><br><br>

      <p style="font-size:18px; font-weight:700; text-align:center;">
        г. Костанай<br>2025 г.
      </p>
    </div>
  `;
}



function openAnnotation() {
  document.getElementById('values-page').style.display='none';
  document.getElementById('lesson-content').style.display='block';
  document.getElementById('literature-content').style.display='none';
  document.getElementById('lesson-title').innerHTML = `
    <h2 style="text-align:center; font-size:26px; font-weight:800; color:#7CFC00; margin-bottom:20px;">
      Аннотация
    </h2>
  `;
  document.getElementById('lesson-text').innerHTML = `
    <h3>Аннотация</h3>\n<p>Курс разработан для студентов колледжа в рамках дополнительной военно-психологической подготовки и направлен на формирование психологической готовности к военной службе. В условиях современных вызовов - информационного давления, экстремальных ситуаций, стрессовых нагрузок - особое значение приобретает развитие у будущих военнослужащих устойчивости, самоконтроля и умения эффективно действовать в нестандартных обстоятельствах.</p>\n<p>В ходе курса студенты изучат природу стресса, механизмы тревожности и страха, освоят техники саморегуляции, дыхательные и телесно-ориентированные практики, научатся взаимодействовать в команде и поддерживать боевой дух. Особое внимание уделено практическим занятиям (65% учебного времени): психотренингам, ролевым играм, кейсам и адаптационным упражнениям. Программа опирается на современные научные подходы, нормативные документы и лучшие практики подготовки силовых структур. По завершении курса студенты будут обладать необходимыми знаниями, навыками и личной уверенностью для успешного прохождения службы и адаптации к экстремальным условиям.</p>
  `;
}

function openContents() {
  document.getElementById('values-page').style.display = 'none';
  document.getElementById('lesson-content').style.display = 'block';
  document.getElementById('literature-content').style.display = 'none';
  document.getElementById('lesson-title').innerHTML = `
    <h2 style="text-align:center; font-size:26px; font-weight:800; color:#7CFC00; margin-bottom:20px;">
      Содержание
    </h2>
  `;
  document.getElementById('lesson-text').innerHTML = `
    <h3 style="text-align:center;">Содержание</h3>
    <table style="width:100%; border-collapse:collapse; font-size:15px; line-height:1.6;">
      <tr>
        <td>1. Пояснительная записка</td>
        <td style="text-align:right;">4–6</td>
      </tr>
      <tr>
        <td>2. Методическое сопровождение</td>
        <td style="text-align:right;">7–13</td>
      </tr>
      <tr>
        <td>3. Календарно-тематическое планирование</td>
        <td style="text-align:right;">14–15</td>
      </tr>
      <tr>
        <td>4. Краткосрочные планы занятий</td>
        <td style="text-align:right;">16–58</td>
      </tr>
      <tr>
        <td>5. Заключение</td>
        <td style="text-align:right;">59–60</td>
      </tr>
      <tr>
        <td>6. Список литературы</td>
        <td style="text-align:right;">61</td>
      </tr>
      <tr>
        <td>7. Приложения</td>
        <td style="text-align:right;">62–96</td>
      </tr>
      <tr>
        <td>8. Глоссарий</td>
        <td style="text-align:right;">97–98</td>
      </tr>
    </table>
  `;
}



function openExplanatoryNote() {
  document.getElementById('values-page').style.display = 'none';
  document.getElementById('lesson-content').style.display = 'block';
  document.getElementById('literature-content').style.display = 'none';
  document.getElementById('lesson-title').innerHTML = `
    <h2 style="text-align:center; font-size:26px; font-weight:800; color:#7CFC00; margin-bottom:20px;">
      Пояснительная записка
    </h2>
  `;
  document.getElementById('lesson-text').innerHTML = `
    <h3>Пояснительная записка</h3>

    <p>Курс «Психологическая устойчивость военнослужащих» разработан для студентов колледжа и предназначен для реализации в рамках дополнительной военно-психологической подготовки.</p>

    <p>Современные условия прохождения военной службы, участие в миротворческих операциях, обучение в условиях повышенной физической и моральной нагрузки требуют от военнослужащего не только физической выносливости, но и высокой степени психологической устойчивости, способности сохранять спокойствие, самообладание, ясность мышления и эффективность действий в экстремальных, стрессовых и нестандартных ситуациях.</p>

    <p>Особую актуальность курс приобретает в условиях современных вызовов — обострения международной обстановки, повышения уровня информационного давления, угроз террористического характера, а также стихийных бедствий, в которых военнослужащие и представители других силовых структур привлекаются для оказания помощи населению.</p>

    <h4>Цель курса</h4>
    <p>Формирование у студентов комплекса знаний, умений и навыков, обеспечивающих их психологическую готовность к военной службе, в том числе умение:</p>
    <ul>
      <li>управлять своим психоэмоциональным состоянием;</li>
      <li>взаимодействовать с коллективом;</li>
      <li>поддерживать высокий уровень стрессоустойчивости;</li>
      <li>адаптироваться к изменяющимся и экстремальным условиям.</li>
    </ul>

    <h4>Задачи курса</h4>
    <ul>
      <li>Ознакомить с понятием и структурой психологической устойчивости;</li>
      <li>Изучить механизмы влияния стресса на психику;</li>
      <li>Развить навыки саморегуляции, адаптации, командного взаимодействия;</li>
      <li>Научить управлять тревожностью, страхом и эмоциональным напряжением;</li>
      <li>Провести тренинги для развития устойчивости в условиях моделируемого стресса.</li>
    </ul>

    <p>В рамках курса рассматриваются ключевые аспекты психологии военной службы, природа и фазы стресса, поведение человека в условиях угрозы, методы и техники саморегуляции, командное взаимодействие, а также способы профилактики психологических срывов и выгорания.</p>

    <h4>Структура курса</h4>
    <p>Курс реализуется в течение одного семестра и включает в себя 36 часов учебной нагрузки, из которых:</p>
    <ul>
      <li>14 часов — теоретические занятия (лекции);</li>
      <li>22 часа — практические занятия (тренинги, упражнения, разбор кейсов, групповые задания).</li>
    </ul>

    <p>Курс ориентирован на практическую направленность: около 65% учебного времени отводится на развитие практических навыков и моделирование реальных ситуаций, с которыми может столкнуться будущий военнослужащий или специалист в силовой структуре.</p>

    <p>Курс может быть использован как самостоятельный, так и в дополнение к дисциплинам:</p>
    <ul>
      <li>«Начальная военная и технологическая подготовка»;</li>
      <li>«Психология»;</li>
      <li>«Основы безопасности жизнедеятельности»;</li>
      <li>«Социально-психологическая адаптация».</li>
    </ul>

    <p>В процессе реализации курса возможно привлечение специалистов-психологов, сотрудников силовых структур, военных инструкторов, а также использование психодиагностических методик, современных тренинговых и мультимедийных средств.</p>

    <h4>Научность курса</h4>
    <p>Курс опирается на:</p>
    <ul>
      <li>современные исследования в области военной и общей психологии;</li>
      <li>труды отечественных и зарубежных учёных (В.А. Бодров, А.Н. Гусев, Р. Лазарус, Г. Селье);</li>
      <li>нормативные документы МО РК и стандарты психологической подготовки военнослужащих;</li>
      <li>актуальные подходы к развитию soft skills (эмоциональный интеллект, стресс-менеджмент, командное взаимодействие).</li>
    </ul>

    <p>Темы курса соответствуют международным стандартам психологической подготовки персонала для армейской, спасательной и волонтёрской деятельности в условиях риска.</p>

    <h4>Новизна курса</h4>
    <ul>
      <li>Введение психотренингов и ролевых методик для развития устойчивости в рамках образовательного процесса колледжа;</li>
      <li>Практическая направленность: студенты не только получают знания, но и отрабатывают навыки через тренинги, моделирование кризисных ситуаций, стресс-тесты и упражнения на адаптацию;</li>
      <li>Интеграция приёмов саморегуляции, дыхательных и телесно-ориентированных методик, применяемых в спецподготовке;</li>
      <li>Формирование у студентов психологической грамотности в отношении собственного ментального состояния.</li>
    </ul>

    <h4>Ожидаемые результаты</h4>
    <p>В результате прохождения курса студент:</p>
    <ul>
      <li>Осознаёт роль психологической устойчивости в профессиональной и военной деятельности;</li>
      <li>Имеет представление о природе и механизмах стресса, тревоги и страха;</li>
      <li>Знает основные техники и стратегии психической саморегуляции;</li>
      <li>Умеет применять методы управления тревожностью, стабилизации эмоционального состояния, повышения личной стрессоустойчивости;</li>
      <li>Формирует уверенность в своих силах и готовность к действию в нештатных и стрессовых условиях;</li>
      <li>Развивает навыки работы в группе и поддержания морального климата в команде;</li>
      <li>Повышает уровень самосознания, самоконтроля и ответственности;</li>
      <li>Получает практический опыт прохождения психотренинга и анализа своего психоэмоционального состояния.</li>
    </ul>
  `;
}


function openMethodical() {
  document.getElementById('values-page').style.display = 'none';
  document.getElementById('lesson-content').style.display = 'block';
  document.getElementById('literature-content').style.display = 'none';
  document.getElementById('lesson-title').innerHTML = `
    <h2 style="text-align:center; font-size:26px; font-weight:800; color:#7CFC00; margin-bottom:20px;">
      Методическое сопровождение
    </h2>
  `;
  document.getElementById('lesson-text').innerHTML = `
    <h3>Методическое сопровождение</h3>

    <h4>Методы и формы обучения</h4>
    <ul>
      <li>Лекции с презентациями</li>
      <li>Психотренинги и ролевые игры</li>
      <li>Групповая работа</li>
      <li>Метод кейсов (анализ реальных ситуаций)</li>
      <li>Самодиагностика и самоанализ</li>
      <li>Видеотренинг и обратная связь</li>
    </ul>

    <h4>1. Лекции с презентациями</h4>
    <p><b>Цель:</b> дать теоретическую базу по ключевым понятиям курса (стресс, саморегуляция, страх, групповая динамика и др.).</p>
    <p>Используются мультимедийные презентации, схемы, инфографика, короткие видеоролики. Лекции построены в формате диалога, с активным вовлечением студентов (вопросы, обсуждения).</p>

    <h4>2. Психотренинги и ролевые игры</h4>
    <p><b>Цель:</b> развить у студентов навыки саморегуляции, адаптации и стрессоустойчивости.</p>
    <p>Используются упражнения на дыхание, визуализацию, управление эмоциями, а также ролевые игры, моделирующие поведение в военной обстановке, при ЧС, командной работе. Метод способствует закреплению навыков через личный опыт.</p>

    <h4>3. Групповая работа</h4>
    <p><b>Цель:</b> формирование умений командного взаимодействия, поддержки и лидерства.</p>
    <p>Работа в малых группах по 3–5 человек над общими заданиями: анализ кейсов, совместное принятие решений, подготовка мини-проектов. Развивает ответственность, доверие, взаимопомощь.</p>

    <h4>4. Метод кейсов (анализ реальных ситуаций)</h4>
    <p><b>Цель:</b> развитие критического мышления и способности находить решения в стрессовых ситуациях.</p>
    <p>Студенты анализируют реальные или смоделированные случаи из военной практики (например, поведение бойца под огнём, действия при панике в группе). Обсуждаются стратегии реагирования, делаются выводы и предлагаются альтернативные действия.</p>

    <h4>5. Самодиагностика и самоанализ</h4>
    <p><b>Цель:</b> формирование у студентов навыков самонаблюдения, осознания своих эмоций и состояний.</p>
    <p>Используются психодиагностические методики:</p>
    <ul>
      <li>Тест Спилбергера на тревожность</li>
      <li>Шкала стрессоустойчивости</li>
      <li>Опросники на самооценку и уровень адаптации</li>
    </ul>
    <p>После тестов студенты анализируют свои результаты и получают рекомендации по развитию устойчивости.</p>

    <h4>6. Видеотренинг и обратная связь</h4>
    <p><b>Цель:</b> визуальное моделирование поведения в различных ситуациях и рефлексия.</p>
    <p>Используются видеозаписи стрессовых ситуаций (военные тренировки, интервью с участниками боевых действий), съёмка собственных тренировок с последующим обсуждением. Это помогает обучающимся увидеть свои реакции со стороны и корректировать поведение.</p>

    <h4>Преимущества методов</h4>
    <ul>
      <li>повышают уровень вовлеченности студентов;</li>
      <li>делают обучение осмысленным и ориентированным на результат;</li>
      <li>способствуют формированию личного опыта;</li>
      <li>обеспечивают перенос полученных навыков в реальную жизнь и будущую службу.</li>
    </ul>

    <h4>Оценивание</h4>
    <p><b>Виды деятельности:</b></p>
    <ul>
      <li>Участие в практических занятиях — 30%</li>
      <li>Выполнение заданий и кейсов — 30%</li>
      <li>Итоговое задание/проект или тест — 40%</li>
    </ul>
    <p>Форма итогового контроля: зачет по результатам теста и демонстрации практических навыков.</p>

    <h4>Критерии оценки</h4>
    <ul>
      <li>Вовлеченность и инициативность</li>
      <li>Умение работать в команде</li>
      <li>Применение техник саморегуляции</li>
      <li>Соблюдение дисциплины и этики поведения</li>
    </ul>

    <h4>Форма итогового контроля</h4>
    <p>Итоговый контроль проводится в конце семестра и включает письменный тест и/или практическое задание. Результат фиксируется в форме «зачет» или «незачет».</p>

    <h4>Методическое обеспечение курса</h4>
    <ul>
      <li>Раздаточные материалы по каждой теме</li>
      <li>Тесты (уровень тревожности, стрессоустойчивость)</li>
      <li>Методики саморегуляции (аутотренинг, дыхательные упражнения)</li>
      <li>Мультимедийные презентации</li>
      <li>Видеоинструкции и ролевые тренажёры</li>
      <li>Журналы самонаблюдения (по желанию)</li>
      <li>Электронный банк материалов</li>
    </ul>
  `;
}


function openCalendarPlan() {
  document.getElementById('values-page').style.display = 'none';
  document.getElementById('lesson-content').style.display = 'block';
  document.getElementById('literature-content').style.display = 'none';
  document.getElementById('lesson-title').innerHTML = `
    <h2 style="text-align:center; font-size:26px; font-weight:800; color:#7CFC00; margin-bottom:20px;">
      Календарно-тематическое планирование
    </h2>
  `;
  document.getElementById('lesson-text').innerHTML = `
    <h3 style="text-align:center;">Календарно-тематическое планирование курса</h3>
    <p style="text-align:center;"><b>«Психологическая устойчивость военнослужащих» (36 часов)</b></p>
    <p><b>Семестр:</b> 1<br>
       <b>Общая трудоёмкость:</b> 36 часов<br>
       <b>Форма реализации:</b> очная<br>
       <b>Количество недель:</b> 9 (по 4 часа в неделю)</p>

    <table style="width:100%; border-collapse:collapse; font-size:14px; margin-top:20px;">
      <thead>
        <tr style="background:#d4e4fa;">
          <th style="border:1px solid #ccc; padding:6px; text-align:center;">№</th>
          <th style="border:1px solid #ccc; padding:6px;">Тема занятия</th>
          <th style="border:1px solid #ccc; padding:6px; text-align:center;">Часы</th>
          <th style="border:1px solid #ccc; padding:6px;">Вид занятия</th>
          <th style="border:1px solid #ccc; padding:6px;">Краткое содержание</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="border:1px solid #ccc; text-align:center;">1</td>
          <td style="border:1px solid #ccc;">Введение. Роль психики в военной службе</td>
          <td style="border:1px solid #ccc; text-align:center;">4 (2+2)</td>
          <td style="border:1px solid #ccc;">Лекция + Практика</td>
          <td style="border:1px solid #ccc;">Цели и задачи курса. Значение психики и моральной подготовки для военнослужащего. Особенности военной среды.</td>
        </tr>
        <tr>
          <td style="border:1px solid #ccc; text-align:center;">2</td>
          <td style="border:1px solid #ccc;">Психологическая устойчивость: определение, структура</td>
          <td style="border:1px solid #ccc; text-align:center;">4 (2+2)</td>
          <td style="border:1px solid #ccc;">Лекция + Тренинг</td>
          <td style="border:1px solid #ccc;">Основные компоненты устойчивости: мотивация, самоконтроль, устойчивость к фрустрации. Работа с примерами.</td>
        </tr>
        <tr>
          <td style="border:1px solid #ccc; text-align:center;">3</td>
          <td style="border:1px solid #ccc;">Стресс: фазы, виды, влияние на бойца</td>
          <td style="border:1px solid #ccc; text-align:center;">4 (2+2)</td>
          <td style="border:1px solid #ccc;">Лекция + Практика</td>
          <td style="border:1px solid #ccc;">Теория стресса (Селье, Лазарус). Симптоматика. Поведение в состоянии стресса. Анализ военных кейсов.</td>
        </tr>
        <tr>
          <td style="border:1px solid #ccc; text-align:center;">4</td>
          <td style="border:1px solid #ccc;">Методы саморегуляции (дыхание, визуализация и др.)</td>
          <td style="border:1px solid #ccc; text-align:center;">4 (1+3)</td>
          <td style="border:1px solid #ccc;">Лекция + Тренинг</td>
          <td style="border:1px solid #ccc;">Осознанное дыхание, мышечная релаксация, визуализация, аутотренинг. Практика по снижению тревожности.</td>
        </tr>
        <tr>
          <td style="border:1px solid #ccc; text-align:center;">5</td>
          <td style="border:1px solid #ccc;">Физическая устойчивость и психика</td>
          <td style="border:1px solid #ccc; text-align:center;">4 (1+3)</td>
          <td style="border:1px solid #ccc;">Лекция + Упражнения</td>
          <td style="border:1px solid #ccc;">Влияние физического состояния на психику. Упражнения на устойчивость и выносливость. Телесно-ориентированные методики.</td>
        </tr>
        <tr>
          <td style="border:1px solid #ccc; text-align:center;">6</td>
          <td style="border:1px solid #ccc;">Психология группы. Командная поддержка</td>
          <td style="border:1px solid #ccc; text-align:center;">4 (2+2)</td>
          <td style="border:1px solid #ccc;">Лекция + Игровые методы</td>
          <td style="border:1px solid #ccc;">Формирование коллектива. Роли в группе. Эффект плеча. Командные задания на доверие и координацию.</td>
        </tr>
        <tr>
          <td style="border:1px solid #ccc; text-align:center;">7</td>
          <td style="border:1px solid #ccc;">Страх и тревога. Механизмы преодоления</td>
          <td style="border:1px solid #ccc; text-align:center;">4 (1+3)</td>
          <td style="border:1px solid #ccc;">Лекция + Тренинг</td>
          <td style="border:1px solid #ccc;">Природа страха. Когнитивные и поведенческие стратегии преодоления тревоги. Работа с моделированием.</td>
        </tr>
        <tr>
          <td style="border:1px solid #ccc; text-align:center;">8</td>
          <td style="border:1px solid #ccc;">Адаптация к экстремальным условиям</td>
          <td style="border:1px solid #ccc; text-align:center;">4 (2+2)</td>
          <td style="border:1px solid #ccc;">Лекция + Практика</td>
          <td style="border:1px solid #ccc;">Фазы адаптации, шоковые реакции. Тестовые задания в имитационных условиях. Анализ поведения.</td>
        </tr>
        <tr>
          <td style="border:1px solid #ccc; text-align:center;">9</td>
          <td style="border:1px solid #ccc;">Итоговый тренинг стрессоустойчивости</td>
          <td style="border:1px solid #ccc; text-align:center;">4 (1+3)</td>
          <td style="border:1px solid #ccc;">Тест + Тренинг</td>
          <td style="border:1px solid #ccc;">Обобщение. Итоговый психотренинг. Оценка личных результатов. Рефлексия. Индивидуальные планы развития.</td>
        </tr>
      </tbody>
    </table>

    <br>
    <p><b>Примечания:</b></p>
    <ul>
      <li>Каждую неделю проводится одно занятие продолжительностью 4 академических часа.</li>
      <li>Практические занятия включают тренинги, ролевые игры, моделирование стрессовых ситуаций, групповой анализ.</li>
      <li>В итоговом тренинге (занятие 9) рекомендуется включить письменное самоанализирующее задание и групповую рефлексию.</li>
      <li>Ведение журналов самонаблюдения и психологических дневников возможно как форма дополнительной активности.</li>
    </ul>
  `;
}


