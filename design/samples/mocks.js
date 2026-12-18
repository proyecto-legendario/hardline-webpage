// Fills [data-mock] placeholders in the brand-style samples. Sample-only:
// the production site renders these mocks as static HTML.
(function () {
  // Day 23 of an attempt: 22 closed days, one partial (Soft-like) day, today.
  function gridCells(today) {
    var out = '';
    for (var i = 1; i <= 75; i++) {
      var cls = i < today ? (i === 9 ? 'p' : 'c') : i === today ? 't' : '';
      out += '<span' + (cls ? ' class="' + cls + '"' : '') + '></span>';
    }
    return out;
  }

  var today =
    '<div class="phone__island"></div>' +
    '<div class="phone__status"><span>9:41</span><span>●●●</span></div>' +
    '<p class="today__eyebrow">75 Hard · Intento 2</p>' +
    '<div class="today__head"><p class="today__day">Día 23<small>de 75</small></p>' +
    '<div class="ring" style="--p:60" data-label="3/5"></div></div>' +
    '<div class="today__stats">' +
    '<div class="today__stat">Racha<b>22</b></div>' +
    '<div class="today__stat">Hecho hoy<b>3/5</b></div>' +
    '<div class="today__stat">Termina<b>01:00</b></div></div>' +
    '<ul class="tasks">' +
    '<li class="task task--done"><span class="task__box"></span><span class="task__name">Dieta sin excepciones</span></li>' +
    '<li class="task task--done"><span class="task__box"></span><span class="task__name">Entreno 45 min</span><span class="task__meta">Health</span></li>' +
    '<li class="task task--done"><span class="task__box"></span><span class="task__name">Entreno al aire libre</span><span class="task__meta">45 min</span></li>' +
    '<li class="task"><span class="task__box"></span><span class="task__body">Agua<span class="task__bar" style="--w:63%"><i></i></span></span><span class="task__meta">2,4 / 3,8 L</span></li>' +
    '<li class="task"><span class="task__box"></span><span class="task__body">Lectura<span class="task__bar" style="--w:60%"><i></i></span></span><span class="task__meta">6 / 10 pág.</span></li>' +
    '<li class="task"><span class="task__box"></span><span class="task__name">Foto de progreso</span></li>' +
    '</ul>';

  document.querySelectorAll('[data-mock="today"]').forEach(function (el) {
    el.innerHTML = today;
  });
  document.querySelectorAll('[data-mock="grid"]').forEach(function (el) {
    el.innerHTML = gridCells(Number(el.dataset.day || 23));
  });
})();
