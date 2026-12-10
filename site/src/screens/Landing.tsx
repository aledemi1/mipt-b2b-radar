import { useEffect } from "react";
import { months } from "../data";
import "../landing.css";

const links = [
  { id: "product", label: "Возможности" },
  { id: "how", label: "Как устроено" },
  { id: "who", label: "Кому подходит" },
  { id: "faq", label: "Вопросы" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Landing() {
  useEffect(() => {
    document.title = "Пульс — отзывы клиники на фоне рынка";
  }, []);

  return (
    <div className="land">
      <header className="nav">
        <div className="wrap nav-row">
          <a className="brand" href="#/">
            <span className="mark">П</span>
            Пульс
          </a>
          <nav className="nav-links" aria-label="Страница">
            {links.map((item) => (
              <button key={item.id} type="button" onClick={() => scrollTo(item.id)}>
                {item.label}
              </button>
            ))}
          </nav>
          <a className="btn" href="#/overview">
            Открыть кабинет
          </a>
        </div>
        <div className="wrap nav-sub">
          {links.map((item) => (
            <button key={item.id} type="button" onClick={() => scrollTo(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">Для стоматологий</p>
              <h1>Отзывы на картах уже говорят, что исправить</h1>
              <p className="lede">
                Пульс сравнивает клинику с рынком и с клиниками по соседству. Сразу видно, какие жалобы встречаются
                чаще обычного, куда уходят пациенты и у каких врачей претензий стало больше.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#/overview">
                  Смотреть демо-кабинет
                </a>
                <button className="btn ghost" type="button" onClick={() => scrollTo("how")}>
                  Как это устроено →
                </button>
              </div>
              <p className="fine">Демонстрация на клинике «Имплант Сити». Цифры учебные.</p>
            </div>
            <Shot />
          </div>
        </section>

        <section className="sources" aria-label="Откуда цифры">
          <div className="wrap sources-row">
            <span>В демо</span>
            <strong>Яндекс.Карты</strong>
            <strong>22 000 отзывов</strong>
            <strong>720 клиник Москвы</strong>
            <strong>срез на 12 сентября</strong>
          </div>
        </section>

        <section className="band">
          <div className="wrap stats">
            <div>
              <strong>287</strong>
              <span>претензий за 90 дней в демо-клинике</span>
            </div>
            <div>
              <strong>5,5×</strong>
              <span>жалоб на навязчивые звонки по сравнению с рынком</span>
            </div>
            <div>
              <strong>39</strong>
              <span>пациентов прямо написали, что ушли</span>
            </div>
            <div>
              <strong>720</strong>
              <span>стоматологий Москвы в рыночном сравнении</span>
            </div>
          </div>
        </section>

        <div className="chapter">
          <div className="wrap chapter-head">
            <span>01</span>
            <p>Что не показывает оценка</p>
          </div>

        <section className="section" id="gaps">
          <div className="wrap">
            <h2>Чего не видно по рейтингу 5,0</h2>
            <p className="intro">
              На карте у демо-клиники пятёрка. Ниже — четыре вещи, которых в этой цифре нет.
            </p>
            <div className="issues">
              <article className="issue">
                <span>Оценка стоит</span>
                <h3>Претензий внутри больше</h3>
                <p>308 отзывов с одной звездой при рейтинге 5,0. По звёздам не видно, что разбирать на этой неделе.</p>
              </article>
              <article className="issue">
                <span>Уход</span>
                <h3>О нём узнают из текста</h3>
                <p>39 пациентов уже написали, что ушли. Чаще всего называют Зуб.ру и Ami Clinic.</p>
              </article>
              <article className="issue">
                <span>Сосед</span>
                <h3>Его жалобы не с чем сравнить</h3>
                <p>Стоматология № 4 в 200 метрах: неверный диагноз в 18% отзывов, у «Имплант Сити» — в 3%.</p>
              </article>
              <article className="issue">
                <span>Врач</span>
                <h3>Он спрятан в общей оценке</h3>
                <p>У Абрамяна Г. Р. претензий было 3, стало 11 за квартал. В рейтинге клиники этого скачка нет.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="week">
          <div className="wrap dossier">
            <div>
              <h2>Три дела на эту неделю</h2>
              <p className="intro">Не план на год. Три шага, которые уже следуют из цифр демо.</p>
              <ol className="week">
                <li>
                  <b>Убрать повторные звонки</b>
                  <span>11% отзывов против 2% у рынка. Просьбу не звонить записывать в карточку, а не в общую ленту.</span>
                </li>
                <li>
                  <b>Смету присылать до лечения</b>
                  <span>У Абрамяна Г. Р. 13 претензий, что цена вышла выше озвученной.</span>
                </li>
                <li>
                  <b>Ответ соседу поставить на сайт</b>
                  <span>«Диагноз подтверждает второй врач. Бесплатно.» У «Стоматологии № 4» так пишут в 18% отзывов, у вас — в 3%.</span>
                </li>
              </ol>
            </div>
            <article className="file">
              <header>
                <b>Заметка администратору</b>
                <span>По теме «цена выше озвученной»</span>
              </header>
              <ul>
                <li>
                  <span>Текст</span>
                  <p>«Смету пришлём письменно до начала лечения. Если сумма изменится, скажем до того, как начать.»</p>
                </li>
                <li>
                  <span>Откуда</span>
                  <p>Абрамян Г. Р., ортопед. 13 претензий на эту тему. За квартал претензий стало 11 вместо 3.</p>
                </li>
              </ul>
            </article>
          </div>
        </section>

        </div>

        <div className="chapter tint">
          <div className="wrap chapter-head">
            <span>02</span>
            <p>Фразы пациентов</p>
          </div>

        <section className="section" id="voices">
          <div className="wrap">
            <h2>Цифра в кабинете — это фраза пациента</h2>
            <p className="intro">
              Сводка не заменяет отзыв. У каждой темы, из-за которой человек ушёл, в демо есть дословная цитата.
            </p>
            <div className="quotes">
              {voices.map((item) => (
                <figure className="quote" key={item.topic}>
                  <p>«{item.text}»</p>
                  <footer>
                    <b>{item.topic}</b>
                    {item.where}
                  </footer>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="read">
          <div className="wrap dossier">
            <div>
              <h2>Отзыв заканчивается шагом</h2>
              <p className="intro">Фраза не остаётся в ленте. Под ней сразу видно, что проверить.</p>
              <figure className="quote" style={{ marginTop: 24, minHeight: 0 }}>
                <p>«Насчитали восемь пломб, в другой клинике нашли две. Туда и пошла.»</p>
                <footer>
                  <b>Навязывание лечения</b>
                  Ушли в Стоматологию № 4 · 0,2 км
                </footer>
              </figure>
            </div>
            <article className="file">
              <header>
                <b>Что сделать</b>
                <span>По этой фразе</span>
              </header>
              <ul>
                <li>
                  <span>Доля</span>
                  <p>Навязывание лечения — 11% отзывов у вас и 8% у рынка.</p>
                </li>
                <li>
                  <span>Шаг</span>
                  <p>
                    До начала лечения назвать, сколько работ нужно, и сверить это со сметой. Иначе человек проверяет
                    это в клинике через дорогу.
                  </p>
                </li>
              </ul>
            </article>
          </div>
        </section>

        </div>

        <div className="chapter">
          <div className="wrap chapter-head">
            <span>03</span>
            <p>Демо за год</p>
          </div>

        <section className="section">
          <div className="wrap">
            <h2>Четыре ответа без ленты отзывов</h2>
            <p className="intro">Их видно на первом экране кабинета. Каждый опирается на цифру из демо.</p>
            <ul className="outcomes">
              <li>
                <b>Какая жалоба встречается чаще обычного</b>
                <span>Навязчивые звонки: 11% отзывов у вас и 2% у рынка, в 5,5 раза чаще.</span>
              </li>
              <li>
                <b>Куда уходят пациенты</b>
                <span>39 человек прямо написали, что ушли. Чаще всего называют Зуб.ру и Ami Clinic.</span>
              </li>
              <li>
                <b>Чем ответить соседней клинике</b>
                <span>У «Стоматологии № 4» 18% жалоб на диагноз, у вас 3%. Фраза для сайта уже есть.</span>
              </li>
              <li>
                <b>У какого врача стало хуже</b>
                <span>У Абрамяна Г. Р. 11 претензий за квартал. Кварталом раньше было 3.</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="section" id="case">
          <div className="wrap case">
            <div>
              <p className="eyebrow">Демо · Имплант Сити</p>
              <h2>Рейтинг стоит на месте. Претензий стало больше.</h2>
              <p className="intro">
                На карте по-прежнему 5,0. За последние 90 дней претензий 287, за предыдущие — 256.
              </p>
              <ul className="deltas">
                <li>
                  <b>308</b>
                  <span>отзывов с одной звездой при оценке 5,0</span>
                </li>
                <li>
                  <b>5,5×</b>
                  <span>чаще, чем у рынка, пишут про навязчивые звонки</span>
                </li>
                <li>
                  <b>39</b>
                  <span>пациентов назвали клинику, куда ушли</span>
                </li>
              </ul>
            </div>
            <aside className="case-card">
              <header>Обзор · 90 дней · Марксистская ул., 5</header>
              <div className="case-grid">
                <div>
                  <span>Претензии</span>
                  <strong>287</strong>
                  <small>было 256 · +12%</small>
                </div>
                <div>
                  <span>На карте</span>
                  <strong>5,0</strong>
                  <small>308 отзывов на 1★</small>
                </div>
                <div>
                  <span>Звонки</span>
                  <strong>11%</strong>
                  <small>у рынка 2%</small>
                </div>
                <div>
                  <span>Ушли</span>
                  <strong>39</strong>
                  <small>чаще в Зуб.ру и Ami</small>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="trend">
          <div className="wrap">
            <h2>Претензий на отзыв стало больше, чем у рынка</h2>
            <p className="intro">
              Индекс — сколько претензий приходится на один негативный отзыв. У рынка год держится около 2,6. У
              демо-клиники с января вырос с 2,3 до 3,4.
            </p>
            <div className="trend" aria-label="Индекс по месяцам, клиника и рынок">
              {months.map((point) => (
                <div className="col" key={point.label}>
                  <b>{point.you.toFixed(1).replace(".", ",")}</b>
                  <div className="bars">
                    <i style={{ height: `${(point.you / 3.6) * 100}%` }} />
                    <i className="m" style={{ height: `${(point.market / 3.6) * 100}%` }} />
                  </div>
                  <span>{point.label}</span>
                </div>
              ))}
            </div>
            <p className="legend">Число над столбиком — индекс клиники. Серый столбик — рынок. Октябрь прошлого года — сентябрь этого.</p>
          </div>
        </section>

        <section className="section" id="shift">
          <div className="wrap">
            <h2>Кто за квартал просел, а кто держится</h2>
            <p className="intro">
              В демо одна клиника, не сеть филиалов. Сдвиг виден по врачу и по теме.
            </p>
            <div className="move">
              <article>
                <h3>Просело</h3>
                <ul>
                  <li>
                    <b>Абрамян Г. Р., ортопед.</b> За квартал претензий стало 11 вместо 3. Тринадцать из них — цена
                    вышла выше озвученной.
                  </li>
                  <li>
                    <b>Навязчивые звонки.</b> 11% отзывов, у рынка 2%. Это 141 отзыв из 1 246.
                  </li>
                </ul>
              </article>
              <article>
                <h3>Держится</h3>
                <ul>
                  <li>
                    <b>Соколова Е. В.</b> 31 похвала и 6 претензий. Среди врачей демо-клиники её называют чаще всех.
                  </li>
                  <li>
                    <b>Оценка на карте — 5,0</b> при 4 686 оценках. Похвала «Врач хороший» встречается 82 раза.
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="owner">
          <div className="wrap">
            <h2>Что чинить, кто назван и сдвинулась ли доля</h2>
            <p className="intro">
              Кабинет не ставит задачу и не назначает срок. Он показывает тему, человека из отзыва и то, стала доля меньше или больше.
            </p>
            <div className="cards">
              <article className="card">
                <div className="n">Что чинить</div>
                <h3>Навязчивые звонки</h3>
                <p>
                  11% отзывов, у рынка 2%. Это 141 отзыв из 1 246. Просьбу не звонить стоит писать в карточку пациента, а не оставлять в ленте.
                </p>
              </article>
              <article className="card">
                <div className="n">Кто назван</div>
                <h3>Абрамян Г. Р.</h3>
                <p>
                  В 13 отзывах цена вышла выше озвученной, и в них назван он. За квартал претензий стало 11 вместо 3. Смету имеет смысл присылать до лечения.
                </p>
              </article>
              <article className="card">
                <div className="n">Сдвинулась ли доля</div>
                <h3>С января стало хуже</h3>
                <p>
                  В январе на один негативный отзыв приходилось 2,3 претензии, в сентябре — 3,4. У рынка весь год около 2,6. Доля выросла.
                </p>
              </article>
            </div>
          </div>
        </section>

        </div>

        <div className="chapter tint">
          <div className="wrap chapter-head">
            <span>04</span>
            <p>Экраны кабинета</p>
          </div>

        <section className="section" id="product">
          <div className="wrap">
            <h2>Рейтинг 5,0 не показывает, из-за чего не записываются</h2>
            <p className="intro">
              На карте клиника выглядит отлично. В текстах отзывов уже есть цена, которая выросла в кресле, звонки на
              следующее утро и название клиники, куда пациент ушёл.
            </p>
            <div className="cards">
              <article className="card">
                <h3>Жалобы на фоне рынка</h3>
                <p>
                  Каждая тема — это доля всех претензий. Рядом та же доля у сотен клиник. Если у вас 11%, а у рынка 2%,
                  это не «просто негатив», а главная тема недели.
                </p>
                <a href="#/claims">Смотреть претензии →</a>
              </article>
              <article className="card">
                <h3>Клиники в радиусе километра</h3>
                <p>
                  Сравнение не со «всей Москвой», а с теми, кого пациент реально выбирает рядом: рейтинг, отзывы на одну
                  звезду и тема, в которой сосед слабее.
                </p>
                <a href="#/competitors">Смотреть конкурентов →</a>
              </article>
              <article className="card">
                <h3>Кто ушёл и к какому врачу</h3>
                <p>
                  Отдельный список отзывов, где пациент написал, что ушёл. Рядом — врачи, у которых число претензий
                  выросло за квартал.
                </p>
                <a href="#/churn">Смотреть ушедших →</a>
              </article>
            </div>

            <article className="feature">
              <div className="copy">
                <h3>Сначала то, что встречается чаще, чем у других</h3>
                <p>
                  В демо три темы обгоняют рынок: навязчивые звонки, навязывание лечения и цена выше той, что назвали по
                  телефону. У каждой есть цитата пациента и понятное действие: согласие на звонки, письменная смета,
                  вилка «от и до» у администратора.
                </p>
                <a className="btn ghost" href="#/overview">
                  Открыть обзор →
                </a>
              </div>
              <div className="mini">
                <Bar name="Навязчивые звонки" you="11%" market="2%" youW={100} marketW={18} />
                <Bar name="Навязывание лечения" you="11%" market="8%" youW={100} marketW={73} />
                <Bar name="Цена выше названной" you="6%" market="3%" youW={55} marketW={27} />
              </div>
            </article>

            <article className="feature reverse">
              <div className="copy">
                <h3>Готовая фраза против конкретной клиники</h3>
                <p>
                  У «Стоматологии № 4» в 200 метрах 18% претензий — про неверный диагноз, у демо-клиники 3%. Это можно
                  сказать прямо: «Диагноз подтверждает второй врач». Если та же слабость есть у вас, фраза помечается:
                  сначала исправьте у себя.
                </p>
                <a className="btn ghost" href="#/competitors">
                  Открыть офферы →
                </a>
              </div>
              <div className="mini">
                <strong>Стоматология № 4 · 0,2 км</strong>
                <p style={{ margin: "8px 0 0", color: "#3a3d46" }}>Диагноз подтверждает второй врач. Бесплатно.</p>
                <p style={{ margin: "8px 0 0", color: "#15803d", fontWeight: 700, fontSize: 13 }}>
                  Можно использовать: у вас таких жалоб 3%
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="near">
          <div className="wrap">
            <h2>Что пациент видит, когда ищет клинику рядом</h2>
            <p className="intro">
              В выдаче стоят оценка, число отзывов и расстояние. В кабинете к каждой строке добавлена тема, которая чаще всего встречается в текстах.
            </p>
            <ul className="nearby">
              <li className="you">
                <b>Имплант Сити · вы</b>
                <span className="meta">0 км · 5,0 · 4 686 оценок</span>
                <span className="pain">Навязчивые звонки, 11% отзывов</span>
              </li>
              <li>
                <b>Стоматология № 4</b>
                <span className="meta">0,2 км · 4,7 · 612 оценок</span>
                <span className="pain">Неверный диагноз, 18% отзывов</span>
              </li>
              <li>
                <b>Зуб.ру</b>
                <span className="meta">0,3 км · 4,7 · 1 380 оценок</span>
                <span className="pain">ДМС «не страховой случай», 8%</span>
              </li>
              <li>
                <b>Ami Clinic</b>
                <span className="meta">0,4 км · 5,0 · 2 940 оценок</span>
                <span className="pain">Навязчивые звонки, 27% отзывов</span>
              </li>
            </ul>
            <a className="btn ghost" href="#/competitors" style={{ marginTop: 14 }}>
              Открыть конкурентов →
            </a>
          </div>
        </section>

        </div>

        <div className="chapter">
          <div className="wrap chapter-head">
            <span>05</span>
            <p>Порядок просмотра</p>
          </div>

        <section className="section" id="how">
          <div className="wrap">
            <h2>Как это устроено</h2>
            <div className="steps">
              <article className="step">
                <div className="n">01</div>
                <h3>Берём публичные отзывы</h3>
                <p>Оценка, текст, дата и то, названы ли врач или другая клиника. Источник в демо — Яндекс.Карты.</p>
              </article>
              <article className="step">
                <div className="n">02</div>
                <h3>Сравниваем с рынком и соседями</h3>
                <p>Тема становится долей. Рядом — та же доля у 720 клиник и у тех, кто в радиусе километра от адреса.</p>
              </article>
              <article className="step">
                <div className="n">03</div>
                <h3>Показываем, что сделать</h3>
                <p>Не ещё одну ленту, а действие: проверить передачу базы, выдать смету письменно, разобрать врача за квартал.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="open">
          <div className="wrap">
            <h2>С какого экрана открыть кабинет</h2>
            <p className="intro">
              Четыре папки, в том порядке, в каком их стоит смотреть в демо. Цифра справа — сколько там лежит.
            </p>
            <ol className="queue">
              <li>
                <a href="#/claims">
                  <span className="ord">01</span>
                  <span>
                    <b>Претензии</b>
                    <p>Сначала навязчивые звонки: 11% отзывов, у рынка 2%.</p>
                  </span>
                  <span className="num">287</span>
                </a>
              </li>
              <li>
                <a href="#/churn">
                  <span className="ord">02</span>
                  <span>
                    <b>Ушедшие</b>
                    <p>Чаще называют Зуб.ру и Ami Clinic: 9 и 6 из 39.</p>
                  </span>
                  <span className="num">39</span>
                </a>
              </li>
              <li>
                <a href="#/doctors">
                  <span className="ord">03</span>
                  <span>
                    <b>Врачи</b>
                    <p>У Абрамяна Г. Р. претензий стало 11 вместо 3.</p>
                  </span>
                  <span className="num">8</span>
                </a>
              </li>
              <li>
                <a href="#/competitors">
                  <span className="ord">04</span>
                  <span>
                    <b>Соседи ближе километра</b>
                    <p>У «Стоматологии № 4» неверный диагноз — 18%, у демо-клиники 3%.</p>
                  </span>
                  <span className="num">5</span>
                </a>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="file">
          <div className="wrap dossier">
            <div>
              <h2>Факты по клинике на одной карточке</h2>
              <p className="intro">
                Отзыв, уход к соседу и врач, у которого претензий стало больше, стоят рядом, а не в разных отчётах.
              </p>
            </div>
            <article className="file">
              <header>
                <b>Имплант Сити</b>
                <span>Марксистская ул., 5 · срез на 12 сентября</span>
              </header>
              <ul>
                <li>
                  <span>Отзыв</span>
                  <b>Цена после консультации</b>
                  <p>«По телефону сказали 60 тыс., насчитали 119–128.» Врач Абрамян Г. Р.</p>
                </li>
                <li>
                  <span>Уход</span>
                  <b>Назвали другую клинику</b>
                  <p>9 пациентов — Зуб.ру, 6 — Ami Clinic. Всего ушли 39.</p>
                </li>
                <li>
                  <span>Тема</span>
                  <b>Чаще, чем у рынка</b>
                  <p>Навязчивые звонки: 11% отзывов у клиники и 2% у 720 клиник Москвы.</p>
                </li>
                <li>
                  <span>Врач</span>
                  <b>За квартал стало больше</b>
                  <p>У Абрамяна Г. Р. претензий было 3, стало 11.</p>
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="dark">
              <h2>Одна и та же тема: в ленте и в кабинете</h2>
              <p className="intro">Слева то, что видно в отзыве. Справа — что из этого уже можно решить.</p>
              <div className="pair">
                <div className="pair-head">
                  <span />
                  <span>В ленте</span>
                  <span>В кабинете</span>
                </div>
                <div className="pair-row">
                  <b>Оценка</b>
                  <span>На карте стоит 5,0</span>
                  <span>308 отзывов с одной звездой при этой оценке</span>
                </div>
                <div className="pair-row">
                  <b>Уход</b>
                  <span>«Ушёл» смешано с остальным негативом</span>
                  <span>39 назвали клинику: 9 — Зуб.ру, 6 — Ami Clinic</span>
                </div>
                <div className="pair-row">
                  <b>Сосед</b>
                  <span>Клинику через дорогу не с чем сравнить</span>
                  <span>У «Стоматологии № 4» неверный диагноз в 18%, у вас в 3%</span>
                </div>
                <div className="pair-row">
                  <b>Врач</b>
                  <span>Похвалы и жалобы сложены в одну оценку</span>
                  <span>У Абрамяна Г. Р. претензий стало 11 вместо 3</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        </div>

        <div className="chapter tint">
          <div className="wrap chapter-head">
            <span>06</span>
            <p>Кому это открывать</p>
          </div>

        <section className="section" id="praise">
          <div className="wrap">
            <h2>Что в отзывах уже можно ставить в рекламу</h2>
            <p className="intro">
              Кабинет собирает не только жалобы. Похвалы тоже считаются, и по ним видно, кого называть по имени.
            </p>
            <div className="cards">
              <article className="card">
                <h3>Соколова Е. В.</h3>
                <p>31 похвала и 6 претензий. Среди врачей демо-клиники её чаще всего называют по имени.</p>
              </article>
              <article className="card">
                <h3>Врач хороший</h3>
                <p>82 упоминания. Это самая частая похвала в текстах, сильнее сервиса и оборудования.</p>
              </article>
              <article className="card">
                <h3>Сервис и оборудование</h3>
                <p>Сервис — 40 упоминаний, оборудование — 24. Это уже написанные пациентами аргументы, не слоган агентства.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="who">
          <div className="wrap">
            <h2>Кому открывать кабинет</h2>
            <div className="people">
              <article className="person">
                <h3>Владельцу</h3>
                <p>За несколько минут видны три темы, которые встречаются чаще, чем у других клиник, и что с ними сделать на этой неделе.</p>
              </article>
              <article className="person">
                <h3>Управляющему</h3>
                <p>Врачи названы по имени. Если за квартал претензий стало 11 вместо 3, это видно до того, как тема разойдётся по отзывам.</p>
              </article>
              <article className="person">
                <h3>Маркетологу сети</h3>
                <p>Формулировки берутся из разрыва с соседом, а не из общего слогана. Если та же жалоба есть у вас, её сначала закрывают.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="scope">
          <div className="wrap">
            <h2>Что входит в цифру, а что нет</h2>
            <p className="intro">
              Кабинет считает только то, что пациент написал публично. Остальное в демо не появляется.
            </p>
            <div className="cards">
              <article className="card">
                <h3>В цифре</h3>
                <p>Публичные отзывы Яндекс.Карт. В демо — 22 000 отзывов и 720 стоматологий Москвы, срез на 12 сентября.</p>
              </article>
              <article className="card">
                <h3>Вне цифры</h3>
                <p>2ГИС, ПроДокторов, Google и база клиники сюда не входят. Если человек ушёл и не написал об этом, кабинета об уходе нет.</p>
              </article>
              <article className="card">
                <h3>Кабинет не делает сам</h3>
                <p>Не отвечает на отзывы и не звонит пациентам. Он показывает тему, долю и что сделать. Дальше решает клиника.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap faq">
            <h2>Вопросы</h2>
            <div style={{ marginTop: 8 }}>
              {faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        </div>

        <section className="section close">
          <div className="wrap">
            <div className="dark">
              <h2>Откройте демо так, как его видит клиника</h2>
              <p className="intro">
                Обзор, претензии, конкуренты, ушедшие пациенты и врачи. Можно сменить период, открыть отзыв и скопировать формулировку.
              </p>
              <a className="btn light" href="#/overview" style={{ marginTop: 18 }}>
                Перейти в кабинет
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <div className="foot-grid">
            <div>
              <span className="brand">
                <span className="mark">П</span>
                Пульс
              </span>
              <p>Демо на клинике «Имплант Сити». Цифры учебные, это не выгрузка ваших карт.</p>
            </div>
            <div>
              <h3>Кабинет</h3>
              <a href="#/overview">Обзор</a>
              <a href="#/claims">Претензии</a>
              <a href="#/competitors">Конкуренты</a>
              <a href="#/clinics">Все клиники</a>
              <a href="#/churn">Ушедшие</a>
              <a href="#/doctors">Врачи</a>
            </div>
            <div>
              <h3>На странице</h3>
              <button type="button" onClick={() => scrollTo("product")}>Возможности</button>
              <button type="button" onClick={() => scrollTo("how")}>Как устроено</button>
              <button type="button" onClick={() => scrollTo("who")}>Кому подходит</button>
              <button type="button" onClick={() => scrollTo("faq")}>Вопросы</button>
            </div>
          </div>
          <div className="foot-note">Источник демо — Яндекс.Карты. Срез на 12 сентября.</div>
        </div>
      </footer>
    </div>
  );
}

function Shot() {
  return (
    <div className="shot">
      <div className="shot-bar">
        <i />
        <i />
        <i />
        <span>Имплант Сити · обзор · 90 дней</span>
      </div>
      <div className="shot-body">
        <div className="kpis">
          <div className="kpi">
            <span>Претензий</span>
            <strong>287</strong>
            <small>+12% к прошлым 90 дням</small>
          </div>
          <div className="kpi">
            <span>На карте</span>
            <strong>5,0</strong>
            <small>308 отзывов на 1★</small>
          </div>
          <div className="kpi">
            <span>Ушли</span>
            <strong>39</strong>
            <small>чаще в Зуб.ру и Ami</small>
          </div>
          <div className="kpi">
            <span>К рынку</span>
            <strong>1,0×</strong>
            <small>2,6 претензии на отзыв</small>
          </div>
        </div>
        <div className="priority">
          <div className="bars" aria-hidden="true">
            <b style={{ height: "56px" }} />
            <b className="m" style={{ height: "10px" }} />
          </div>
          <div>
            <strong>Навязчивые звонки</strong>
            <p>11% у вас · 2% у рынка · в 5,5 раза чаще</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar({ name, you, market, youW, marketW }: { name: string; you: string; market: string; youW: number; marketW: number }) {
  return (
    <div style={{ marginTop: 10 }}>
      <div className="row">
        <span>{name}</span>
        <span>
          {you} · рынок {market}
        </span>
      </div>
      <div className="track">
        <i style={{ width: `${youW}%` }} />
      </div>
      <div className="track market" style={{ marginTop: 4 }}>
        <i style={{ width: `${marketW}%` }} />
      </div>
    </div>
  );
}

const voices = [
  {
    topic: "Цена выше названной",
    text: "По телефону сказали, имплантат будет стоить 60 тыс. В итоге врач насчитала 119–128 тыс.",
    where: "Ушли в Зуб.ру · врач Абрамян Г. Р.",
  },
  {
    topic: "Навязывание лечения",
    text: "Насчитали восемь пломб, в другой клинике нашли две. Туда и пошла.",
    where: "Ушли в Стоматологию № 4 · 0,2 км",
  },
  {
    topic: "Навязчивые звонки",
    text: "После одной консультации звонят каждую неделю, просьбы не звонить игнорируют.",
    where: "11% отзывов у вас · 2% у рынка",
  },
];

const faq = [
  {
    q: "Пульс заменяет Яндекс.Карты?",
    a: "Нет. Карты остаются витриной, где пациент ставит оценку. Пульс читает уже написанные отзывы и сравнивает клинику с рынком и с клиниками рядом.",
  },
  {
    q: "Откуда цифры в демо?",
    a: "Кабинет открыт на учебной клинике «Имплант Сити». Доли, цитаты и соседи показывают, как устроен продукт. Это не выгрузка отзывов вашей клиники.",
  },
  {
    q: "Подойдёт одной клинике или сети?",
    a: "Одной клинике — чтобы видеть себя на фоне рынка и соседей. Сети — чтобы сравнивать площадки и брать формулировки только там, где разрыв уже виден в отзывах.",
  },
  {
    q: "Цифра 287 — это за какой срок?",
    a: "За 90 дней: было 256, стало на 12% больше. За 30 дней в том же демо 96 претензий, за год — 980. Оценка 5,0 от периода не зависит.",
  },
  {
    q: "Что делать с тем, что показал кабинет?",
    a: "У приоритетной темы есть следующий шаг: проверить, кому уходят номера, выдавать смету письменно, называть вилку цены по телефону, разобрать случаи с врачом. Обзор можно отправить на печать.",
  },
];
