// Hero demo: the same idea as the app, in miniature. Two teams of five,
// one pinned player per team, balanced or random. The static HTML is the
// first result, so the page reads fine (and indexes) without JavaScript.
(function () {
  var demo = document.querySelector('[data-demo]');
  if (!demo) return;

  var label = demo.dataset;
  var teamsEl = demo.querySelector('[data-demo-teams]');
  var statusEl = demo.querySelector('[data-demo-status]');
  var modeButtons = demo.querySelectorAll('[data-mode]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PIN_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 9V4h1a1 1 0 0 0 0-2H7a1 1 0 0 0 0 2h1v5a3 3 0 0 1-3 3v2h5.97v7l1 1 1-1v-7H19v-2a3 3 0 0 1-3-3z"/></svg>';

  // Players come from the server-rendered chips.
  var players = Array.prototype.map.call(demo.querySelectorAll('.chip'), function (chip) {
    return { name: chip.dataset.name, skill: Number(chip.dataset.skill), pin: Number(chip.dataset.pin || 0) };
  });
  var mode = 'balanced';

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function sum(team) { return team.reduce(function (s, p) { return s + p.skill; }, 0); }

  // Every split into two teams of equal size that respects the pins;
  // balanced mode keeps the ones with the smallest difference.
  function splits() {
    var free = players.filter(function (p) { return !p.pin; });
    var fixed1 = players.filter(function (p) { return p.pin === 1; });
    var fixed2 = players.filter(function (p) { return p.pin === 2; });
    var need = players.length / 2 - fixed1.length;
    var result = [];
    (function pick(start, chosen) {
      if (chosen.length === need) {
        var rest = free.filter(function (p) { return chosen.indexOf(p) === -1; });
        result.push([fixed1.concat(chosen), fixed2.concat(rest)]);
        return;
      }
      for (var i = start; i < free.length; i++) pick(i + 1, chosen.concat(free[i]));
    })(0, []);
    return result;
  }

  function generate() {
    var options = splits();
    if (mode === 'balanced') {
      var best = Math.min.apply(null, options.map(function (s) { return Math.abs(sum(s[0]) - sum(s[1])); }));
      options = options.filter(function (s) { return Math.abs(sum(s[0]) - sum(s[1])) === best; });
    }
    var teams = options[Math.floor(Math.random() * options.length)];
    return teams.map(shuffle);
  }

  function chipHtml(p) {
    var skill = mode === 'balanced' ? ' <b>' + p.skill + '</b>' : '';
    var pin = p.pin ? PIN_ICON + '<span class="sr-only">' + label.pinned + '</span>' : '';
    return '<li class="chip' + (p.pin ? ' pinned' : '') + '" data-name="' + p.name + '" data-skill="' + p.skill + '" data-pin="' + p.pin + '">' + pin + p.name + skill + '</li>';
  }

  function render(teams) {
    var before = {};
    teamsEl.querySelectorAll('.chip').forEach(function (c) { before[c.dataset.name] = c.getBoundingClientRect(); });

    teamsEl.innerHTML = teams.map(function (team, i) {
      var title = label.team + ' ' + (i + 1) + (mode === 'balanced' ? ' - ' + label.skill + ' ' + sum(team) : '');
      return '<div class="demo-team"><header>' + title + '</header><ul>' + team.map(chipHtml).join('') + '</ul></div>';
    }).join('');

    statusEl.innerHTML = mode === 'balanced'
      ? label.diff + ' <strong>' + Math.abs(sum(teams[0]) - sum(teams[1])) + ' ' + label.points + '</strong>'
      : label.randomNote;

    // FLIP: chips glide from their old spot to the new one.
    if (reduceMotion) return;
    teamsEl.querySelectorAll('.chip').forEach(function (c) {
      var old = before[c.dataset.name];
      if (!old) return;
      var now = c.getBoundingClientRect();
      var dx = old.left - now.left, dy = old.top - now.top;
      if (!dx && !dy) return;
      c.style.transition = 'none';
      c.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          c.style.transition = 'transform 420ms cubic-bezier(.2,.8,.2,1)';
          c.style.transform = '';
        });
      });
    });
  }

  modeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      mode = button.dataset.mode;
      modeButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
      render(generate());
    });
  });
  demo.querySelector('[data-demo-generate]').addEventListener('click', function () { render(generate()); });

  // The controls only make sense with JavaScript.
  demo.querySelectorAll('[hidden]').forEach(function (el) { el.hidden = false; });
})();
