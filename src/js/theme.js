import { docReady } from './utils';
import detectorInit from './detector';
import swiperInit from './swiper';
import navbarInit from "./navbar-darken-on-scroll";

/* -------------------------------------------------------------------------- */
/*                            Theme Initialization                            */
/* -------------------------------------------------------------------------- */
docReady(detectorInit);
docReady(swiperInit);
docReady(navbarInit)

docReady(() => {
  document.querySelectorAll('[data-cat-club-form]').forEach(form => {
    const status = form.querySelector('[data-cat-club-status]');

    form.addEventListener('submit', event => {
      event.preventDefault();
      status.hidden = false;
      form.reset();
    });
  });
});

docReady(() => {
  const errors = [
    { code: 400, title: 'Bad Request', message: "The cat's request had a few too many whiskers." },
    { code: 401, title: 'Unauthorized', message: 'Only a registered cat can enter this cat tree.' },
    { code: 403, title: 'Forbidden', message: 'The cat has denied access to this sunbeam.' },
    { code: 404, title: 'Not Found', message: 'The page wandered off after a laser dot.' },
    { code: 418, title: "I'm a teapot", message: 'The server is a teapot. The cat is unimpressed.' },
    { code: 429, title: 'Too Many Requests', message: 'Too many paws at once. Give the server a moment.' },
    { code: 500, title: 'Internal Server Error', message: 'The server knocked over its water bowl.' },
    { code: 502, title: 'Bad Gateway', message: 'The gateway got distracted by a bird.' },
    { code: 503, title: 'Service Unavailable', message: 'The server is taking a catnap.' },
    { code: 504, title: 'Gateway Timeout', message: "The server's nap went longer than expected." }
  ];
  const modal = document.querySelector('#footer-error-modal');
  const code = modal.querySelector('[data-footer-error-code]');
  const title = modal.querySelector('[data-footer-error-title]');
  const message = modal.querySelector('[data-footer-error-message]');

  document.querySelectorAll('[data-footer-error]').forEach(link => {
    link.addEventListener('click', () => {
      const error = errors[Math.floor(Math.random() * errors.length)];
      code.textContent = `HTTP ${error.code}`;
      title.textContent = error.title;
      message.textContent = error.message;
    });
  });

  docReady(() => {
    const onionArticles = [
      'https://theonion.com/taylor-swift-trademarks-female-friendship/',
      'https://theonion.com/irs-releases-bigfoots-tax-records/',
      'https://theonion.com/warren-buffett-leaves-each-of-his-children-healthy-milk-producing-goat/',
      'https://theonion.com/if-you-all-could-stop-screaming-for-a-moment-we-have-a-fun-little-song-where-we-each-introduce-ourselves/',
      'https://theonion.com/everybody-huang-chung-tonight/',
      'https://theonion.com/tis-short-shrift-to-be-simple/',
      'https://theonion.com/no-ifs-ands-or-butts/',
      'https://theonion.com/pressing-the-flesh/',
      'https://theonion.com/spurning-point-usa/',
      'https://theonion.com/hhs-tightens-restrictions-on-amount-of-love-that-can-go-into-food/'
    ];

    document.querySelectorAll('[data-random-onion-article]').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        window.location.assign(onionArticles[Math.floor(Math.random() * onionArticles.length)]);
      });
    });
  });
});
