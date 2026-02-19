<template>
  <div :class="{ sticky: isSticky }">
    <header :class="['header', { 'nav-open': navOpen }]">
      <a href="#" @click.prevent="scrollTo('#')">
        <img class="logo" alt="Omnifood логотип" src="/img/omnifood-logo.png" />
      </a>

      <nav class="main-nav">
        <ul class="main-nav-list">
          <li><a class="main-nav-link" href="#how" @click.prevent="scrollTo('#how')">Как это работает</a></li>
          <li><a class="main-nav-link" href="#meals" @click.prevent="scrollTo('#meals')">Блюда</a></li>
          <li><a class="main-nav-link" href="#testimonials" @click.prevent="scrollTo('#testimonials')">Отзывы</a></li>
          <li><a class="main-nav-link" href="#pricing" @click.prevent="scrollTo('#pricing')">Цены</a></li>
          <li><a class="main-nav-link nav-cta" href="#cta" @click.prevent="scrollTo('#cta')">Попробовать бесплатно</a></li>
        </ul>
      </nav>

      <button class="btn-mobile-nav" @click="navOpen = !navOpen">
        <ion-icon class="icon-mobile-nav" name="menu-outline"></ion-icon>
        <ion-icon class="icon-mobile-nav" name="close-outline"></ion-icon>
      </button>
    </header>

    <main>
      <!-- HERO SECTION -->
      <section class="section-hero" ref="heroSection">
        <div class="hero">
          <div class="hero-text-box">
            <h1 class="heading-primary">
              Здоровая еда доставляется к вашей двери каждый день
            </h1>
            <p class="hero-description">
              Умная подписка на еду на 365 дней в году, которая снова научит вас питаться здорово. Подобрана под ваши личные вкусы и потребности в питании.
            </p>
            <a href="#cta" class="btn btn--full margin-right-sm" @click.prevent="scrollTo('#cta')">Начать питаться правильно</a>
            <a href="#how" class="btn btn--outline" @click.prevent="scrollTo('#how')">Узнать больше &darr;</a>
            <div class="delivered-meals">
              <div class="delivered-imgs">
                <img src="/img/customers/customer-1.jpg" alt="Фото клиента" />
                <img src="/img/customers/customer-2.jpg" alt="Фото клиента" />
                <img src="/img/customers/customer-3.jpg" alt="Фото клиента" />
                <img src="/img/customers/customer-4.jpg" alt="Фото клиента" />
                <img src="/img/customers/customer-5.jpg" alt="Фото клиента" />
                <img src="/img/customers/customer-6.jpg" alt="Фото клиента" />
              </div>
              <p class="delivered-text">
                <span>250 000+</span> блюд доставлено за прошлый год!
              </p>
            </div>
          </div>
          <div class="hero-img-box">
            <picture>
              <source srcset="/img/hero.webp" type="image/webp" />
              <source srcset="/img/hero-min.png" type="image/png" />
              <img src="/img/hero-min.png" class="hero-img" alt="Женщина наслаждается едой, контейнеры с блюдами и тарелки на столе" />
            </picture>
          </div>
        </div>
      </section>

      <!-- FEATURED IN SECTION -->
      <section class="section-featured">
        <div class="container">
          <h2 class="heading-featured-in">Нас рекомендуют</h2>
          <div class="logos">
            <img src="/img/logos/techcrunch.png" alt="Логотип Techcrunch" />
            <img src="/img/logos/business-insider.png" alt="Логотип Business Insider" />
            <img src="/img/logos/the-new-york-times.png" alt="Логотип The New York Times" />
            <img src="/img/logos/forbes.png" alt="Логотип Forbes" />
            <img src="/img/logos/usa-today.png" alt="Логотип USA Today" />
          </div>
        </div>
      </section>

      <!-- HOW IT WORKS SECTION -->
      <section class="section-how" id="how">
        <div class="container">
          <span class="subheading">Как это работает</span>
          <h2 class="heading-secondary">
            Ваша ежедневная доза здоровья в 3 простых шага
          </h2>
        </div>

        <div class="container grid grid--2-cols grid--center-v">
          <!-- STEP 01 -->
          <div class="step-text-box">
            <p class="step-number">01</p>
            <h3 class="heading-tertiary">Расскажите нам, что вам нравится (а что нет)</h3>
            <p class="step-description">
              Больше не тратьте время на раздумья о том, что поесть! ИИ Omnifood создаст на 100% персонализированный недельный план питания специально для вас. Он позаботится о том, чтобы вы получали все необходимые питательные вещества и витамины, независимо от диеты!
            </p>
          </div>
          <div class="step-img-box">
            <img src="/img/app/app-screen-1.png" class="step-img" alt="Экран выбора предпочтений в приложении" />
          </div>

          <!-- STEP 02 -->
          <div class="step-img-box">
            <img src="/img/app/app-screen-2.png" class="step-img" alt="Экран одобрения плана питания в приложении" />
          </div>
          <div class="step-text-box">
            <p class="step-number">02</p>
            <h3 class="heading-tertiary">Утвердите свой еженедельный план питания</h3>
            <p class="step-description">
              Раз в неделю утвердите план питания, сгенерированный для вас ИИ Omnifood. Вы можете изменять ингредиенты, заменять целые блюда или даже добавлять свои собственные рецепты.
            </p>
          </div>

          <!-- STEP 03 -->
          <div class="step-text-box">
            <p class="step-number">03</p>
            <h3 class="heading-tertiary">Получайте еду в удобное время</h3>
            <p class="step-description">
              Лучшие повара города будут готовить ваше выбранное блюдо каждый день, а мы доставим его к вашей двери в удобное для вас время. Вы можете менять расписание доставки и адрес ежедневно!
            </p>
          </div>
          <div class="step-img-box">
            <img src="/img/app/app-screen-3.png" class="step-img" alt="Экран доставки в приложении" />
          </div>
        </div>
      </section>

      <!-- MEALS SECTION -->
      <section class="section-meals" id="meals">
        <div class="container center-text">
          <span class="subheading">Блюда</span>
          <h2 class="heading-secondary">
            Система OmniFood AI выбирает из более чем 5000 рецептов
          </h2>
        </div>

        <div class="container grid grid--3-cols margin-bottom-md">
          <div class="meal">
            <img src="/img/meals/meal-1.jpg" class="meal-img" alt="Японские гёдза" />
            <div class="meal-content">
              <div class="meal-tags">
                <span class="tag tag--vegetarian">Вегетарианское</span>
              </div>
              <p class="meal-title">Японские гёдза</p>
              <ul class="meal-attributes">
                <li class="meal-attribute">
                  <ion-icon class="meal-icon" name="flame-outline"></ion-icon>
                  <span><strong>650</strong> калорий</span>
                </li>
                <li class="meal-attribute">
                  <ion-icon class="meal-icon" name="restaurant-outline"></ion-icon>
                  <span>NutriScore &reg; <strong>74</strong></span>
                </li>
                <li class="meal-attribute">
                  <ion-icon class="meal-icon" name="star-outline"></ion-icon>
                  <span><strong>4.9</strong> рейтинг (537)</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="meal">
            <img src="/img/meals/meal-2.jpg" class="meal-img" alt="Салат с авокадо" />
            <div class="meal-content">
              <div class="meal-tags">
                <span class="tag tag--vegan">Веганское</span>
                <span class="tag tag--paleo">Палео</span>
              </div>
              <p class="meal-title">Салат с авокадо</p>
              <ul class="meal-attributes">
                <li class="meal-attribute">
                  <ion-icon class="meal-icon" name="flame-outline"></ion-icon>
                  <span><strong>400</strong> калорий</span>
                </li>
                <li class="meal-attribute">
                  <ion-icon class="meal-icon" name="restaurant-outline"></ion-icon>
                  <span>NutriScore &reg; <strong>92</strong></span>
                </li>
                <li class="meal-attribute">
                  <ion-icon class="meal-icon" name="star-outline"></ion-icon>
                  <span><strong>4.8</strong> рейтинг (441)</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="diets">
            <h3 class="heading-tertiary">Подходит для любой диеты:</h3>
            <ul class="list">
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Вегетарианская</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Веганская</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Пескетарианская</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Безглютеновая</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Безлактозная</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Кето</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Палео</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Низкий FODMAP</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Детское меню</span></li>
            </ul>
          </div>
        </div>

        <div class="container all-recipes">
          <a href="#" class="link">Посмотреть все рецепты &rarr;</a>
        </div>
      </section>

      <!-- TESTIMONIALS SECTION -->
      <section class="section-testimonials" id="testimonials">
        <div class="testimonials-container">
          <span class="subheading">Отзывы</span>
          <h2 class="heading-secondary">Попробовав однажды, вы уже не сможете вернуться к прежнему</h2>

          <div class="testimonials">
            <figure class="testimonial">
              <img class="testimonial-img" alt="Фото клиента Дейва Брайсона" src="/img/customers/dave.jpg" />
              <blockquote class="testimonial-text">
                Недорого, полезно и вкусно — и даже не нужно заказывать вручную! Это действительно волшебно.
              </blockquote>
              <p class="testimonial-name">&mdash; Дейв Брайсон</p>
            </figure>

            <figure class="testimonial">
              <img class="testimonial-img" alt="Фото клиента Бена Хэдли" src="/img/customers/ben.jpg" />
              <blockquote class="testimonial-text">
                Алгоритм ИИ невероятно хорош, он каждый раз подбирает правильные блюда для меня. Замечательно, что больше не нужно думать о еде!
              </blockquote>
              <p class="testimonial-name">&mdash; Бен Хэдли</p>
            </figure>

            <figure class="testimonial">
              <img class="testimonial-img" alt="Фото клиента Стива Миллера" src="/img/customers/steve.jpg" />
              <blockquote class="testimonial-text">
                Omnifood — это спасение! Я только что открыл компанию, и на готовку времени нет. Теперь я не представляю жизни без ежедневных блюд!
              </blockquote>
              <p class="testimonial-name">&mdash; Стив Миллер</p>
            </figure>

            <figure class="testimonial">
              <img class="testimonial-img" alt="Фото клиента Ханны Смит" src="/img/customers/hannah.jpg" />
              <blockquote class="testimonial-text">
                Я подключила Omnifood для всей семьи, и это освобождает столько времени! К тому же всё органическое, веганское и без пластика.
              </blockquote>
              <p class="testimonial-name">&mdash; Ханна Смит</p>
            </figure>
          </div>
        </div>

        <div class="gallery">
          <figure class="gallery-item" v-for="n in 12" :key="n">
            <img :src="`/img/gallery/gallery-${n}.jpg`" alt="Фото красиво оформленной еды" />
          </figure>
        </div>
      </section>

      <!-- PRICING SECTION -->
      <section class="section-pricing" id="pricing">
        <div class="container">
          <span class="subheading">Цены</span>
          <h2 class="heading-secondary">
            Питаться хорошо, не разоряясь
          </h2>
        </div>

        <div class="container grid grid--2-cols margin-bottom-md">
          <div class="pricing-plan pricing-plan--starter">
            <header class="plan-header">
              <p class="plan-name">Стартовый</p>
              <p class="plan-price"><span>₽</span>3990</p>
              <p class="plan-text">в месяц. Это всего 133₽ за блюдо!</p>
            </header>
            <ul class="list">
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>1 блюдо в день</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Заказ с 11:00 до 21:00</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Доставка бесплатно</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="close-outline"></ion-icon></li>
            </ul>
            <div class="plan-sing-up">
              <a href="#" class="btn btn--full">Начать питаться правильно</a>
            </div>
          </div>

          <div class="pricing-plan pricing-plan--complete">
            <header class="plan-header">
              <p class="plan-name">Полный</p>
              <p class="plan-price"><span>₽</span>6490</p>
              <p class="plan-text">в месяц. Это всего 108₽ за блюдо!</p>
            </header>
            <ul class="list">
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span><strong>2 блюда</strong> в день</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Заказ <strong>24/7</strong></span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Доставка бесплатно</span></li>
              <li class="list-item"><ion-icon class="list-icon" name="checkmark-outline"></ion-icon><span>Доступ к новейшим рецептам</span></li>
            </ul>
            <div class="plan-sing-up">
              <a href="#" class="btn btn--full">Начать питаться правильно</a>
            </div>
          </div>
        </div>

        <div class="container grid">
          <aside class="plan-details">
            Цены включают все применимые налоги. Вы можете отменить подписку в любое время. Оба плана включают следующее:
          </aside>
        </div>

        <div class="container grid grid--4-cols">
          <div class="feature">
            <ion-icon class="feature-icon" name="infinite-outline"></ion-icon>
            <p class="feature-title">Больше никакой готовки!</p>
            <p class="feature-text">Наша подписка действует 365 дней в году, включая все праздники.</p>
          </div>
          <div class="feature">
            <ion-icon class="feature-icon" name="nutrition-outline"></ion-icon>
            <p class="feature-title">Местное и органическое</p>
            <p class="feature-text">Наши повара используют только местные, свежие и органические продукты для приготовления ваших блюд.</p>
          </div>
          <div class="feature">
            <ion-icon class="feature-icon" name="leaf-outline"></ion-icon>
            <p class="feature-title">Без отходов</p>
            <p class="feature-text">Все наши партнёры используют только многоразовую тару для упаковки ваших блюд.</p>
          </div>
          <div class="feature">
            <ion-icon class="feature-icon" name="pause-outline"></ion-icon>
            <p class="feature-title">Пауза в любое время</p>
            <p class="feature-text">Уезжаете в отпуск? Просто приостановите подписку, и мы вернём деньги за неиспользованные дни.</p>
          </div>
        </div>
      </section>

      <!-- CTA SECTION -->
      <section class="section-cta" id="cta">
        <div class="container">
          <div class="cta">
            <div class="cta-text-box">
              <h2 class="heading-secondary">Получите первый обед бесплатно!</h2>
              <p class="cta-text">
                Здоровые, вкусные и удобные блюда ждут вас. Начните питаться правильно уже сегодня. Вы можете отменить или приостановить подписку в любое время. А первый обед — за наш счёт!
              </p>

              <form class="cta-form" name="sign-up" @submit.prevent>
                <div>
                  <label for="full-name">Полное имя</label>
                  <input id="full-name" type="text" placeholder="Иван Иванов" name="full-name" required />
                </div>
                <div>
                  <label for="email">Электронная почта</label>
                  <input id="email" type="email" placeholder="me@example.com" name="email" required />
                </div>
                <div>
                  <label for="select-where">Откуда вы о нас узнали?</label>
                  <select id="select-where" name="select-where" required>
                    <option value="">Пожалуйста, выберите вариант:</option>
                    <option value="friends">Друзья и семья</option>
                    <option value="youtube">Видео на YouTube</option>
                    <option value="podcast">Подкаст</option>
                    <option value="ad">Реклама в Facebook</option>
                    <option value="others">Другое</option>
                  </select>
                </div>
                <button class="btn btn--form">Зарегистрироваться</button>
              </form>
            </div>
            <div class="cta-img-box" role="img" aria-label="Женщина наслаждается едой"></div>
          </div>
        </div>
      </section>
    </main>

    <!-- FOOTER -->
    <footer class="footer">
      <div class="container grid grid--footer">
        <div class="logo-col">
          <a href="#" class="footer-logo" @click.prevent="scrollTo('#')">
            <img class="logo" alt="Omnifood логотип" src="/img/omnifood-logo.png" />
          </a>
          <ul class="social-links">
            <li><a class="footer-link" href="#"><ion-icon class="social-icon" name="logo-instagram"></ion-icon></a></li>
            <li><a class="footer-link" href="#"><ion-icon class="social-icon" name="logo-facebook"></ion-icon></a></li>
            <li><a class="footer-link" href="#"><ion-icon class="social-icon" name="logo-twitter"></ion-icon></a></li>
          </ul>
          <p class="copyright">
            Copyright &copy; {{ currentYear }} Omnifood, Inc. Все права защищены.
          </p>
        </div>

        <div class="address-col">
          <p class="footer-heading">Контакты</p>
          <address class="contacts">
            <p class="address">ул. Харрисон 623, 2-й этаж, Сан-Франциско, CA 94107</p>
            <p>
              <a class="footer-link" href="tel:415-201-6370">415-201-6370</a><br />
              <a class="footer-link" href="mailto:hello@omnifood.com">hello@omnifood.com</a>
            </p>
          </address>
        </div>

        <nav class="nav-col">
          <p class="footer-heading">Аккаунт</p>
          <ul class="footer-nav">
            <li><a class="footer-link" href="#">Создать аккаунт</a></li>
            <li><a class="footer-link" href="#">Войти</a></li>
            <li><a class="footer-link" href="#">Приложение iOS</a></li>
            <li><a class="footer-link" href="#">Приложение Android</a></li>
          </ul>
        </nav>

        <nav class="nav-col">
          <p class="footer-heading">Компания</p>
          <ul class="footer-nav">
            <li><a class="footer-link" href="#">О Omnifood</a></li>
            <li><a class="footer-link" href="#">Для бизнеса</a></li>
            <li><a class="footer-link" href="#">Партнёры-повара</a></li>
            <li><a class="footer-link" href="#">Карьера</a></li>
          </ul>
        </nav>

        <nav class="nav-col">
          <p class="footer-heading">Ресурсы</p>
          <ul class="footer-nav">
            <li><a class="footer-link" href="#">Каталог рецептов</a></li>
            <li><a class="footer-link" href="#">Центр помощи</a></li>
            <li><a class="footer-link" href="#">Конфиденциальность и условия</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import './css/general.css'
import './css/style.css'
import './css/queries.css'

const navOpen = ref(false)
const isSticky = ref(false)
const heroSection = ref(null)

const currentYear = computed(() => new Date().getFullYear())

function scrollTo(href) {
  navOpen.value = false
  if (href === '#') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else if (href.startsWith('#')) {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  // Sticky navigation
  const obs = new IntersectionObserver(
    (entries) => {
      const ent = entries[0]
      isSticky.value = !ent.isIntersecting
    },
    { root: null, threshold: 0, rootMargin: '-80px' }
  )
  if (heroSection.value) {
    obs.observe(heroSection.value)
  }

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
})
</script>
