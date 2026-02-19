import { useEffect, useRef, useState } from 'react'
import './css/general.css'
import './css/style.css'
import './css/queries.css'

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [sticky, setSticky] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const sectionHeroEl = heroRef.current
    if (!sectionHeroEl) return

    const obs = new IntersectionObserver(
      (entries) => {
        const ent = entries[0]
        setSticky(!ent.isIntersecting)
      },
      { root: null, threshold: 0, rootMargin: '-80px' }
    )
    obs.observe(sectionHeroEl)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    // Safari flexbox gap check
    const flex = document.createElement('div')
    flex.style.display = 'flex'
    flex.style.flexDirection = 'column'
    flex.style.rowGap = '1px'
    flex.appendChild(document.createElement('div'))
    flex.appendChild(document.createElement('div'))
    document.body.appendChild(flex)
    const isSupported = flex.scrollHeight === 1
    flex.parentNode.removeChild(flex)
    if (!isSupported) document.body.classList.add('no-flexbox-gap')
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setNavOpen(false)
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <div className={sticky ? 'sticky' : ''}>
      <header className={`header ${navOpen ? 'nav-open' : ''}`}>
        <a href="#" onClick={(e) => handleNavClick(e, '#')}>
          <img className="logo" alt="Omnifood логотип" src="/img/omnifood-logo.png" />
        </a>

        <nav className="main-nav">
          <ul className="main-nav-list">
            <li><a className="main-nav-link" href="#how" onClick={(e) => handleNavClick(e, '#how')}>Как это работает</a></li>
            <li><a className="main-nav-link" href="#meals" onClick={(e) => handleNavClick(e, '#meals')}>Блюда</a></li>
            <li><a className="main-nav-link" href="#testimonials" onClick={(e) => handleNavClick(e, '#testimonials')}>Отзывы</a></li>
            <li><a className="main-nav-link" href="#pricing" onClick={(e) => handleNavClick(e, '#pricing')}>Цены</a></li>
            <li><a className="main-nav-link nav-cta" href="#cta" onClick={(e) => handleNavClick(e, '#cta')}>Попробовать бесплатно</a></li>
          </ul>
        </nav>

        <button className="btn-mobile-nav" onClick={() => setNavOpen(!navOpen)}>
          <ion-icon className="icon-mobile-nav" name="menu-outline"></ion-icon>
          <ion-icon className="icon-mobile-nav" name="close-outline"></ion-icon>
        </button>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="section-hero" ref={heroRef}>
          <div className="hero">
            <div className="hero-text-box">
              <h1 className="heading-primary">
                Здоровая еда доставляется к вашей двери каждый день
              </h1>
              <p className="hero-description">
                Умная подписка на еду на 365 дней в году, которая снова научит вас питаться здорово. Подобрана под ваши личные вкусы и потребности в питании.
              </p>
              <a href="#cta" className="btn btn--full margin-right-sm" onClick={(e) => handleNavClick(e, '#cta')}>Начать питаться правильно</a>
              <a href="#how" className="btn btn--outline" onClick={(e) => handleNavClick(e, '#how')}>Узнать больше &darr;</a>
              <div className="delivered-meals">
                <div className="delivered-imgs">
                  <img src="/img/customers/customer-1.jpg" alt="Фото клиента" />
                  <img src="/img/customers/customer-2.jpg" alt="Фото клиента" />
                  <img src="/img/customers/customer-3.jpg" alt="Фото клиента" />
                  <img src="/img/customers/customer-4.jpg" alt="Фото клиента" />
                  <img src="/img/customers/customer-5.jpg" alt="Фото клиента" />
                  <img src="/img/customers/customer-6.jpg" alt="Фото клиента" />
                </div>
                <p className="delivered-text">
                  <span>250 000+</span> блюд доставлено за прошлый год!
                </p>
              </div>
            </div>
            <div className="hero-img-box">
              <picture>
                <source srcSet="/img/hero.webp" type="image/webp" />
                <source srcSet="/img/hero-min.png" type="image/png" />
                <img src="/img/hero-min.png" className="hero-img" alt="Женщина наслаждается едой, контейнеры с блюдами и тарелки на столе" />
              </picture>
            </div>
          </div>
        </section>

        {/* FEATURED IN SECTION */}
        <section className="section-featured">
          <div className="container">
            <h2 className="heading-featured-in">Нас рекомендуют</h2>
            <div className="logos">
              <img src="/img/logos/techcrunch.png" alt="Логотип Techcrunch" />
              <img src="/img/logos/business-insider.png" alt="Логотип Business Insider" />
              <img src="/img/logos/the-new-york-times.png" alt="Логотип The New York Times" />
              <img src="/img/logos/forbes.png" alt="Логотип Forbes" />
              <img src="/img/logos/usa-today.png" alt="Логотип USA Today" />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="section-how" id="how">
          <div className="container">
            <span className="subheading">Как это работает</span>
            <h2 className="heading-secondary">
              Ваша ежедневная доза здоровья в 3 простых шага
            </h2>
          </div>

          <div className="container grid grid--2-cols grid--center-v">
            {/* STEP 01 */}
            <div className="step-text-box">
              <p className="step-number">01</p>
              <h3 className="heading-tertiary">Расскажите нам, что вам нравится (а что нет)</h3>
              <p className="step-description">
                Больше не тратьте время на раздумья о том, что поесть! ИИ Omnifood создаст на 100% персонализированный недельный план питания специально для вас. Он позаботится о том, чтобы вы получали все необходимые питательные вещества и витамины, независимо от диеты!
              </p>
            </div>
            <div className="step-img-box">
              <img src="/img/app/app-screen-1.png" className="step-img" alt="Экран выбора предпочтений в приложении" />
            </div>

            {/* STEP 02 */}
            <div className="step-img-box">
              <img src="/img/app/app-screen-2.png" className="step-img" alt="Экран одобрения плана питания в приложении" />
            </div>
            <div className="step-text-box">
              <p className="step-number">02</p>
              <h3 className="heading-tertiary">Утвердите свой еженедельный план питания</h3>
              <p className="step-description">
                Раз в неделю утвердите план питания, сгенерированный для вас ИИ Omnifood. Вы можете изменять ингредиенты, заменять целые блюда или даже добавлять свои собственные рецепты.
              </p>
            </div>

            {/* STEP 03 */}
            <div className="step-text-box">
              <p className="step-number">03</p>
              <h3 className="heading-tertiary">Получайте еду в удобное время</h3>
              <p className="step-description">
                Лучшие повара города будут готовить ваше выбранное блюдо каждый день, а мы доставим его к вашей двери в удобное для вас время. Вы можете менять расписание доставки и адрес ежедневно!
              </p>
            </div>
            <div className="step-img-box">
              <img src="/img/app/app-screen-3.png" className="step-img" alt="Экран доставки в приложении" />
            </div>
          </div>
        </section>

        {/* MEALS SECTION */}
        <section className="section-meals" id="meals">
          <div className="container center-text">
            <span className="subheading">Блюда</span>
            <h2 className="heading-secondary">
              Система OmniFood AI выбирает из более чем 5000 рецептов
            </h2>
          </div>

          <div className="container grid grid--3-cols margin-bottom-md">
            <div className="meal">
              <img src="/img/meals/meal-1.jpg" className="meal-img" alt="Японские гёдза" />
              <div className="meal-content">
                <div className="meal-tags">
                  <span className="tag tag--vegetarian">Вегетарианское</span>
                </div>
                <p className="meal-title">Японские гёдза</p>
                <ul className="meal-attributes">
                  <li className="meal-attribute">
                    <ion-icon className="meal-icon" name="flame-outline"></ion-icon>
                    <span><strong>650</strong> калорий</span>
                  </li>
                  <li className="meal-attribute">
                    <ion-icon className="meal-icon" name="restaurant-outline"></ion-icon>
                    <span>NutriScore &reg; <strong>74</strong></span>
                  </li>
                  <li className="meal-attribute">
                    <ion-icon className="meal-icon" name="star-outline"></ion-icon>
                    <span><strong>4.9</strong> рейтинг (537)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="meal">
              <img src="/img/meals/meal-2.jpg" className="meal-img" alt="Салат с авокадо" />
              <div className="meal-content">
                <div className="meal-tags">
                  <span className="tag tag--vegan">Веганское</span>
                  <span className="tag tag--paleo">Палео</span>
                </div>
                <p className="meal-title">Салат с авокадо</p>
                <ul className="meal-attributes">
                  <li className="meal-attribute">
                    <ion-icon className="meal-icon" name="flame-outline"></ion-icon>
                    <span><strong>400</strong> калорий</span>
                  </li>
                  <li className="meal-attribute">
                    <ion-icon className="meal-icon" name="restaurant-outline"></ion-icon>
                    <span>NutriScore &reg; <strong>92</strong></span>
                  </li>
                  <li className="meal-attribute">
                    <ion-icon className="meal-icon" name="star-outline"></ion-icon>
                    <span><strong>4.8</strong> рейтинг (441)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="diets">
              <h3 className="heading-tertiary">Подходит для любой диеты:</h3>
              <ul className="list">
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Вегетарианская</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Веганская</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Пескетарианская</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Безглютеновая</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Безлактозная</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Кето</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Палео</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Низкий FODMAP</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Детское меню</span></li>
              </ul>
            </div>
          </div>

          <div className="container all-recipes">
            <a href="#" className="link">Посмотреть все рецепты &rarr;</a>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="section-testimonials" id="testimonials">
          <div className="testimonials-container">
            <span className="subheading">Отзывы</span>
            <h2 className="heading-secondary">Попробовав однажды, вы уже не сможете вернуться к прежнему</h2>

            <div className="testimonials">
              <figure className="testimonial">
                <img className="testimonial-img" alt="Фото клиента Дейва Брайсона" src="/img/customers/dave.jpg" />
                <blockquote className="testimonial-text">
                  Недорого, полезно и вкусно — и даже не нужно заказывать вручную! Это действительно волшебно.
                </blockquote>
                <p className="testimonial-name">&mdash; Дейв Брайсон</p>
              </figure>

              <figure className="testimonial">
                <img className="testimonial-img" alt="Фото клиента Бена Хэдли" src="/img/customers/ben.jpg" />
                <blockquote className="testimonial-text">
                  Алгоритм ИИ невероятно хорош, он каждый раз подбирает правильные блюда для меня. Замечательно, что больше не нужно думать о еде!
                </blockquote>
                <p className="testimonial-name">&mdash; Бен Хэдли</p>
              </figure>

              <figure className="testimonial">
                <img className="testimonial-img" alt="Фото клиента Стива Миллера" src="/img/customers/steve.jpg" />
                <blockquote className="testimonial-text">
                  Omnifood — это спасение! Я только что открыл компанию, и на готовку времени нет. Теперь я не представляю жизни без ежедневных блюд!
                </blockquote>
                <p className="testimonial-name">&mdash; Стив Миллер</p>
              </figure>

              <figure className="testimonial">
                <img className="testimonial-img" alt="Фото клиента Ханны Смит" src="/img/customers/hannah.jpg" />
                <blockquote className="testimonial-text">
                  Я подключила Omnifood для всей семьи, и это освобождает столько времени! К тому же всё органическое, веганское и без пластика.
                </blockquote>
                <p className="testimonial-name">&mdash; Ханна Смит</p>
              </figure>
            </div>
          </div>

          <div className="gallery">
            {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => (
              <figure className="gallery-item" key={n}>
                <img src={`/img/gallery/gallery-${n}.jpg`} alt="Фото красиво оформленной еды" />
              </figure>
            ))}
          </div>
        </section>

        {/* PRICING SECTION */}
        <section className="section-pricing" id="pricing">
          <div className="container">
            <span className="subheading">Цены</span>
            <h2 className="heading-secondary">
              Питаться хорошо, не разоряясь
            </h2>
          </div>

          <div className="container grid grid--2-cols margin-bottom-md">
            <div className="pricing-plan pricing-plan--starter">
              <header className="plan-header">
                <p className="plan-name">Стартовый</p>
                <p className="plan-price"><span>₽</span>3990</p>
                <p className="plan-text">в месяц. Это всего 133₽ за блюдо!</p>
              </header>
              <ul className="list">
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>1 блюдо в день</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Заказ с 11:00 до 21:00</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Доставка бесплатно</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="close-outline"></ion-icon></li>
              </ul>
              <div className="plan-sing-up">
                <a href="#" className="btn btn--full">Начать питаться правильно</a>
              </div>
            </div>

            <div className="pricing-plan pricing-plan--complete">
              <header className="plan-header">
                <p className="plan-name">Полный</p>
                <p className="plan-price"><span>₽</span>6490</p>
                <p className="plan-text">в месяц. Это всего 108₽ за блюдо!</p>
              </header>
              <ul className="list">
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span><strong>2 блюда</strong> в день</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Заказ <strong>24/7</strong></span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Доставка бесплатно</span></li>
                <li className="list-item"><ion-icon className="list-icon" name="checkmark-outline"></ion-icon><span>Доступ к новейшим рецептам</span></li>
              </ul>
              <div className="plan-sing-up">
                <a href="#" className="btn btn--full">Начать питаться правильно</a>
              </div>
            </div>
          </div>

          <div className="container grid">
            <aside className="plan-details">
              Цены включают все применимые налоги. Вы можете отменить подписку в любое время. Оба плана включают следующее:
            </aside>
          </div>

          <div className="container grid grid--4-cols">
            <div className="feature">
              <ion-icon className="feature-icon" name="infinite-outline"></ion-icon>
              <p className="feature-title">Больше никакой готовки!</p>
              <p className="feature-text">Наша подписка действует 365 дней в году, включая все праздники.</p>
            </div>
            <div className="feature">
              <ion-icon className="feature-icon" name="nutrition-outline"></ion-icon>
              <p className="feature-title">Местное и органическое</p>
              <p className="feature-text">Наши повара используют только местные, свежие и органические продукты для приготовления ваших блюд.</p>
            </div>
            <div className="feature">
              <ion-icon className="feature-icon" name="leaf-outline"></ion-icon>
              <p className="feature-title">Без отходов</p>
              <p className="feature-text">Все наши партнёры используют только многоразовую тару для упаковки ваших блюд.</p>
            </div>
            <div className="feature">
              <ion-icon className="feature-icon" name="pause-outline"></ion-icon>
              <p className="feature-title">Пауза в любое время</p>
              <p className="feature-text">Уезжаете в отпуск? Просто приостановите подписку, и мы вернём деньги за неиспользованные дни.</p>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="section-cta" id="cta">
          <div className="container">
            <div className="cta">
              <div className="cta-text-box">
                <h2 className="heading-secondary">Получите первый обед бесплатно!</h2>
                <p className="cta-text">
                  Здоровые, вкусные и удобные блюда ждут вас. Начните питаться правильно уже сегодня. Вы можете отменить или приостановить подписку в любое время. А первый обед — за наш счёт!
                </p>

                <form className="cta-form" name="sign-up" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="full-name">Полное имя</label>
                    <input id="full-name" type="text" placeholder="Иван Иванов" name="full-name" required />
                  </div>
                  <div>
                    <label htmlFor="email">Электронная почта</label>
                    <input id="email" type="email" placeholder="me@example.com" name="email" required />
                  </div>
                  <div>
                    <label htmlFor="select-where">Откуда вы о нас узнали?</label>
                    <select id="select-where" name="select-where" required>
                      <option value="">Пожалуйста, выберите вариант:</option>
                      <option value="friends">Друзья и семья</option>
                      <option value="youtube">Видео на YouTube</option>
                      <option value="podcast">Подкаст</option>
                      <option value="ad">Реклама в Facebook</option>
                      <option value="others">Другое</option>
                    </select>
                  </div>
                  <button className="btn btn--form">Зарегистрироваться</button>
                </form>
              </div>
              <div className="cta-img-box" role="img" aria-label="Женщина наслаждается едой"></div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container grid grid--footer">
          <div className="logo-col">
            <a href="#" className="footer-logo" onClick={(e) => handleNavClick(e, '#')}>
              <img className="logo" alt="Omnifood логотип" src="/img/omnifood-logo.png" />
            </a>
            <ul className="social-links">
              <li><a className="footer-link" href="#"><ion-icon className="social-icon" name="logo-instagram"></ion-icon></a></li>
              <li><a className="footer-link" href="#"><ion-icon className="social-icon" name="logo-facebook"></ion-icon></a></li>
              <li><a className="footer-link" href="#"><ion-icon className="social-icon" name="logo-twitter"></ion-icon></a></li>
            </ul>
            <p className="copyright">
              Copyright &copy; {currentYear} Omnifood, Inc. Все права защищены.
            </p>
          </div>

          <div className="address-col">
            <p className="footer-heading">Контакты</p>
            <address className="contacts">
              <p className="address">ул. Харрисон 623, 2-й этаж, Сан-Франциско, CA 94107</p>
              <p>
                <a className="footer-link" href="tel:415-201-6370">415-201-6370</a><br />
                <a className="footer-link" href="mailto:hello@omnifood.com">hello@omnifood.com</a>
              </p>
            </address>
          </div>

          <nav className="nav-col">
            <p className="footer-heading">Аккаунт</p>
            <ul className="footer-nav">
              <li><a className="footer-link" href="#">Создать аккаунт</a></li>
              <li><a className="footer-link" href="#">Войти</a></li>
              <li><a className="footer-link" href="#">Приложение iOS</a></li>
              <li><a className="footer-link" href="#">Приложение Android</a></li>
            </ul>
          </nav>

          <nav className="nav-col">
            <p className="footer-heading">Компания</p>
            <ul className="footer-nav">
              <li><a className="footer-link" href="#">О Omnifood</a></li>
              <li><a className="footer-link" href="#">Для бизнеса</a></li>
              <li><a className="footer-link" href="#">Партнёры-повара</a></li>
              <li><a className="footer-link" href="#">Карьера</a></li>
            </ul>
          </nav>

          <nav className="nav-col">
            <p className="footer-heading">Ресурсы</p>
            <ul className="footer-nav">
              <li><a className="footer-link" href="#">Каталог рецептов</a></li>
              <li><a className="footer-link" href="#">Центр помощи</a></li>
              <li><a className="footer-link" href="#">Конфиденциальность и условия</a></li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  )
}

export default App
