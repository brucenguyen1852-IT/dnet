document.addEventListener('DOMContentLoaded', function () {

  // Doi giao dien sang / toi
  const themeToggle = document.getElementById('themeToggle');
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
  }
  themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  });

  // Dropdown ngon ngu
  const langSelect = document.querySelector('.lang-select');
  langSelect.querySelector('.lang-btn').addEventListener('click', function (e) {
    e.stopPropagation();
    langSelect.classList.toggle('open');
  });
  document.addEventListener('click', function () {
    langSelect.classList.remove('open');
  });

  // Bo chon filter tag
  document.querySelectorAll('.tag-remove').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.parentElement.remove();
    });
  });

  // Dong quang cao
  const closeAd = document.getElementById('closeAd');
  if (closeAd) {
    closeAd.addEventListener('click', function () {
      document.getElementById('adBox').style.display = 'none';
    });
  }

  // Anh loi thi hien anh mac dinh
  function useDefaultImage(img) {
    if (!img.src.includes('no-image.svg')) {
      img.src = 'images/no-image.svg';
    }
  }
  document.querySelectorAll('img').forEach(function (img) {
    // anh co the da loi truoc khi script chay
    if (img.complete && img.naturalWidth === 0) {
      useDefaultImage(img);
    }
    img.addEventListener('error', function () {
      useDefaultImage(img);
    });
  });

  // Select da chon thi doi mau chu
  document.querySelectorAll('.filter-select').forEach(function (select) {
    select.addEventListener('change', function () {
      select.classList.toggle('has-value', select.value !== '');
    });
  });

  // Menu sticky + nut len dau trang
  const menu = document.getElementById('mainMenu');
  const backToTop = document.getElementById('backToTop');
  const menuTop = menu.offsetTop;

  window.addEventListener('scroll', function () {
    const y = window.scrollY;
    menu.classList.toggle('scrolled', y > menuTop);
    backToTop.classList.toggle('show', y > 500);
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
