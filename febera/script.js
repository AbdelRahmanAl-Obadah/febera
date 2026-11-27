const templateBack = document.querySelector('[data-template-back]');

if (templateBack && new URLSearchParams(window.location.search).get('lang') === 'ar') {
  templateBack.href = '../febera/index.html#templates';
  templateBack.textContent = 'رجوع';
  templateBack.lang = 'ar';
  templateBack.dir = 'rtl';
}
