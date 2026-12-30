(function () {
  var isSpanish = /^es(?:-|$)/i.test(document.documentElement.lang || '');
  var labels = isSpanish
    ? { book: 'Reservar en línea', call: 'Llamar', text: 'Texto' }
    : { book: 'Book online', call: 'Call', text: 'Text' };
  var style = document.createElement('style');
  style.id = 'ls-appt-extra-css';
  style.textContent = [
    '.ls-appt-extra{position:relative;display:inline-grid;vertical-align:top}',
    '.ls-appt-extra>.header-cta,.ls-appt-extra>.ls-req-btn{width:100%;box-sizing:border-box;cursor:pointer}',
    '.ls-appt-extra-menu{position:absolute;top:calc(100% + 8px);right:0;z-index:100;width:100%;min-width:290px;box-sizing:border-box;padding:12px;background:#fff;border-radius:16px;box-shadow:0 16px 40px rgba(22,36,77,.28);display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:center}',
    '.ls-appt-extra-bottom .ls-appt-extra-menu{top:auto;bottom:calc(100% + 8px);left:0;right:auto;width:min(290px,calc(100vw - 32px));min-width:0}',
    '.ls-appt-extra-menu[hidden]{display:none}',
    '.ls-appt-extra-menu a{display:flex;align-items:center;justify-content:center;min-height:48px;margin:0;padding:8px 10px;border:0;border-radius:10px;background:#eef3fb;color:#16244d;font:700 16px/1.25 Arial,sans-serif;text-decoration:none;white-space:normal}',
    '.ls-appt-extra-menu a.ls-appt-book{grid-column:1/-1;background:#16244d;color:#f0c95f}',
    '.ls-appt-extra-menu a:hover,.ls-appt-extra-menu a:focus-visible{text-decoration:underline}',
    '@media(max-width:767px){.ls-appt-extra-menu{min-width:0}}'
  ].join('');
  document.head.appendChild(style);

  var nextId = 1;
  function addMenu(trigger, isBottom) {
    var oldWrapper = trigger.closest('.ls-appt');
    if (oldWrapper && oldWrapper.querySelector('.ls-appt-menu')) return;

    var wrapper = document.createElement('div');
    wrapper.className = 'ls-appt-extra' + (isBottom ? ' ls-appt-extra-bottom' : '');
    trigger.parentNode.insertBefore(wrapper, trigger);
    wrapper.appendChild(trigger);

    var menu = document.createElement('div');
    menu.className = 'ls-appt-menu ls-appt-extra-menu';
    menu.id = 'ls-appt-menu-extra-' + nextId++;
    menu.hidden = true;

    var book = document.createElement('a');
    book.className = 'ls-appt-book';
    book.href = trigger.getAttribute('href');
    book.textContent = labels.book;
    menu.appendChild(book);

    var call = document.createElement('a');
    call.href = 'tel:+13058107333';
    call.textContent = labels.call;
    menu.appendChild(call);

    var text = document.createElement('a');
    text.href = 'sms:+13058107333';
    text.textContent = labels.text;
    menu.appendChild(text);
    wrapper.appendChild(menu);

    trigger.setAttribute('role', 'button');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', menu.id);

    function setOpen(open) {
      menu.hidden = !open;
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      setOpen(menu.hidden);
    });
    trigger.addEventListener('keydown', function (event) {
      if (event.key === ' ') {
        event.preventDefault();
        setOpen(menu.hidden);
      }
    });
    wrapper.addEventListener('click', function (event) {
      if (event.target.closest('.ls-appt-extra-menu a')) setOpen(false);
    });
    document.addEventListener('click', function (event) {
      if (!wrapper.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        trigger.focus();
      }
    });
  }

  document.querySelectorAll('header a.header-cta').forEach(function (trigger) {
    addMenu(trigger, false);
  });
  document.querySelectorAll('.request-contact a.ls-req-btn').forEach(function (trigger) {
    addMenu(trigger, true);
  });
})();
