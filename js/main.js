/* 江苏安能环保科技有限公司 官网脚本
   Jiangsu Anneng Environmental Protection Technology Co., Ltd. */

(function () {
  'use strict';

  // ---------- 移动端导航 ----------
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
    });
  }

  // ---------- 滚动淡入 ----------
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // ---------- 页脚年份 ----------
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  // ---------- 联系表单提交（静态站演示，仅提示；可替换为真实后端接口） ----------
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var tip = document.getElementById('form-tip');
      if (tip) { tip.textContent = '感谢您的留言，我们会尽快与您联系！'; }
      form.reset();
    });
  }
})();
