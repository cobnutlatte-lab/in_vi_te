// 서전트 인더스트리 2기수 · 혁명군 사이트
(function () {
  // 메뉴: 지금 읽고 있는 글 표시 (aria-current)
  // 같은 페이지 안 링크(#...)만 위치 표시. 지도(map.html) 같은 다른 페이지 링크는 건드리지 않음
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a')).filter(function (a) { return a.getAttribute('href').charAt(0) === '#'; });
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function mark(id) {
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) mark(e.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { navObserver.observe(s); });
    var top = document.getElementById('top');
    if (top) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) mark('');
      }, { rootMargin: '-40% 0px -55% 0px' }).observe(top);
    }
  }

  // 합류 양식 복사
  var btn = document.getElementById('copy-btn');
  var status = document.getElementById('copy-status');
  if (btn && status) {
    btn.addEventListener('click', function () {
      var rows = document.querySelectorAll('#form-fields > div');
      var text = Array.prototype.map.call(rows, function (row) {
        var dt = row.querySelector('dt');
        var dd = row.querySelector('dd');
        return dt.textContent.trim() + ' : ' + (dd ? dd.textContent.trim() : '');
      }).join('\n');

      function done(ok) {
        status.classList.toggle('fail', !ok);
        status.textContent = ok ? '양식을 복사했습니다.' : '복사가 안 됐습니다. 양식을 직접 드래그해서 복사해 주세요.';
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }
})();
