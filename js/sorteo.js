/* =========================================================================
   SORTEOS QUE SE VEN
   Los bombos a un lado, los grupos (o los cruces) al otro, y las bolas van
   saliendo de una en una, como el sorteo del Mundial. Lo usan todas las
   competiciones sueltas: continentales, copas nacionales, selecciones y
   torneos creados por el usuario.

     Sorteo.grupos(caja, { campo, nGrupos, ultimoBombo, paisLibre, titulo,
                           sub, onListo })
     Sorteo.cruces(caja, { bombos, nombres, esperan, sorteaEsperan, titulo,
                           sub, onListo })
       con sorteaEsperan los que esperan entran en un segundo sorteo contra
       los ganadores por conocer, y onListo recibe un tercer argumento con
       esos cruces: Runner los usa para armar la ronda siguiente
     Sorteo.reparteBye(equipos)   -> { esperan, juegan }
   ========================================================================= */
(function (global) {
  'use strict';

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  function crest(t, s) {
    return '<span class="cw" style="width:' + s + 'px;height:' + s + 'px">' +
      (global.Crest ? Crest.html(t, s) : '') + '</span>';
  }
  function baraja(a) { return global.Comp ? Comp.shuffle(a) : a.slice(); }
  /* de dónde es cada uno: el país para los clubes, la confederación para las
     selecciones. Es lo que no se puede repetir dentro de un grupo. */
  function origen(t, zona) {
    if (!t) return '';
    if (zona) return zona(t) || '';
    if (t.isNation) return t.conf || '';
    if (global.Draw && Draw.countryOf) return Draw.countryOf(t) || '';
    return t.leagueId || '';
  }
  function ident(t) { return t ? (t.leagueId || '') + '|' + t.n : ''; }

  function linea(t, clase, cola) {
    if (!t) return '<div class="drawline"><span class="hint">—</span></div>';
    return '<div class="drawline' + (clase ? ' ' + clase : '') + '" title="' + esc(t.n) + '">' +
      crest(t, 18) + '<span>' + esc(t.n) + '</span>' +
      (cola ? '<small>' + esc(cola) + '</small>' : '') + '</div>';
  }
  /* ---------------------------------------------------------------
     LA SEGUNDA RONDA TAMBIÉN SE SORTEA
     Los que esperan no se colocan a dedo: entran en un segundo sorteo
     junto a los ganadores que todavía no se conocen. Esas bolas salen
     como «GP 3», el ganador del tercer partido de la ronda anterior.
     --------------------------------------------------------------- */
  function fichaGP(i) { return { gp: i, n: 'Ganador partido ' + (i + 1) }; }
  function esGP(t) { return !!(t && t.gp != null); }
  function bolaGP(t) { return '<span class="gpbola">GP' + (t.gp + 1) + '</span>'; }
  function lineaX(t, clase) {
    if (!esGP(t)) return linea(t, clase, String(t.ovr || ''));
    return '<div class="drawline gpline' + (clase ? ' ' + clase : '') + '">' +
      bolaGP(t) + '<span>' + esc(t.n) + '</span></div>';
  }
  function ladoX(t, der) {
    var cuerpo = esGP(t)
      ? (der ? '<b>' + esc(t.n) + '</b>' + bolaGP(t) : bolaGP(t) + '<b>' + esc(t.n) + '</b>')
      : (der ? '<b>' + esc(t.n) + '</b>' + crest(t, 22) : crest(t, 22) + '<b>' + esc(t.n) + '</b>');
    return '<span class="so-eq' + (der ? ' der' : '') + '">' + cuerpo + '</span>';
  }
  function filaCruce(par, i, mp) {
    return '<div class="socruce"' + (mp ? ' data-mp="' + mp + '"' : '') + '>' +
      '<span class="so-num">' + (i + 1) + '</span>' +
      ladoX(par[0], false) + '<em>vs</em>' + ladoX(par[1], true) +
      (mp ? '<em>✕</em>' : '') + '</div>';
  }
  /* Dos de los que esperaban no se cruzan entre sí: son los cabezas de
     serie de la ronda. Y tampoco valen dos ganadores juntos si eso deja
     luego a dos de los que esperaban sin más rival que ellos mismos, que
     es lo que pasaba con ocho y ocho. */
  function malPar2(a, b, resto) {
    if (!esGP(a) && !esGP(b)) return true;
    var nb = 0, ng = 0;
    (resto || []).forEach(function (x) {
      if (x === b) return;
      if (esGP(x)) ng++; else nb++;
    });
    return nb > ng;
  }
  /* el que esperaba cierra la eliminatoria en casa, así que va el segundo */
  function ordenaPar2(a, b) { return (!esGP(a) && esGP(b)) ? [b, a] : [a, b]; }

  /* el mando de arriba: sacar una bola, terminar el sorteo o empezar a jugar */
  function barra(hecho, quedan, aviso, boton, nombres) {
    return '<div class="toolbar so-bar">' +
      '<button class="primary" data-so="bola"' + (hecho ? ' disabled' : '') + '>' +
      esc(nombres[0]) + '</button>' +
      '<button class="mini" data-so="todo"' + (hecho ? ' disabled' : '') + '>Completar sorteo</button>' +
      '<button class="mini' + (hecho ? ' primary' : '') + '" data-so="ok"' +
      (hecho ? '' : ' disabled') + '>' + esc(boton || 'Empezar a jugar') + '</button>' +
      '<span class="hint">' + (aviso
        ? esc(aviso) + (hecho ? ' · sorteo completo' : '')
        : (hecho ? 'Sorteo completo. Ya se puede jugar.' : 'Quedan ' + quedan + ' ' + nombres[1] + '.')) +
      '</span></div>';
  }
  /* engancha los tres botones */
  function manda(caja, saca, todo, listo) {
    var card = caja.querySelector('.so-card');
    if (!card) return;
    card.onclick = function (e) {
      var n = e.target;
      while (n && n !== card && !n.getAttribute('data-so')) n = n.parentNode;
      if (!n || n === card) return;
      var a = n.getAttribute('data-so');
      if (a === 'bola') return saca();
      if (a === 'todo') return todo();
      if (a === 'ok') return listo();
    };
  }


  /* =====================================================================
     SORTEO A MANO
     Nada de bolas: se toca un equipo y se toca el sitio al que va. Para
     quien quiere armar los grupos o los cruces a su gusto.
     ===================================================================== */
  function barraManual(listo, falta, boton, extra) {
    return '<div class="toolbar so-bar">' +
      '<button class="mini" data-so="azar"' + (falta ? '' : ' disabled') + '>Completar al azar</button>' +
      '<button class="mini" data-so="vaciar">Vaciar</button>' +
      '<button class="mini' + (listo ? ' primary' : '') + '" data-so="ok"' + (listo ? '' : ' disabled') + '>' +
      esc(boton || 'Empezar a jugar') + '</button>' +
      '<span class="hint">' + (listo ? 'Todo colocado. Ya se puede jugar.' : extra) + '</span></div>';
  }
  function enlazaManual(caja, alToque) {
    var card = caja.querySelector('.so-card');
    if (!card) return;
    card.onclick = function (e) {
      var n = e.target;
      while (n && n !== card && !(n.getAttribute && (n.getAttribute('data-so') || n.getAttribute('data-mp')))) n = n.parentNode;
      if (!n || n === card) return;
      alToque(n.getAttribute('data-so'), n.getAttribute('data-mp'));
    };
  }

  function gruposManual(caja, opts) {
    var campo = opts.campo.slice().sort(function (a, b) { return (b.ovr || 0) - (a.ovr || 0); });
    var n = opts.nGrupos, cupo = Math.ceil(campo.length / n);
    var pool = campo.slice(), sel = null, ultima = '';
    var gs = [];
    for (var g = 0; g < n; g++) gs.push({ name: 'Grupo ' + String.fromCharCode(65 + g), teams: [] });

    function azar() {
      var libres = opts.paisLibre || [];
      baraja(pool.slice()).forEach(function (t) {
        var o = origen(t, opts.zonaDe);
        var sitio = gs.filter(function (gr) { return gr.teams.length < cupo; });
        var limpios = libres.indexOf(t) >= 0 ? [] : sitio.filter(function (gr) {
          return !gr.teams.some(function (x) {
            return libres.indexOf(x) < 0 && origen(x, opts.zonaDe) === o;
          });
        });
        if (limpios.length) sitio = limpios;
        sitio.sort(function (x, y) { return x.teams.length - y.teams.length; });
        if (!sitio.length) return;
        sitio[0].teams.push(t);
        pool.splice(pool.indexOf(t), 1);
      });
      sel = null;
    }
    function pinta() {
      var listo = !pool.length;
      caja.innerHTML = '<div class="card so-card wcdraw"><h3>' +
        esc((opts.titulo || 'Grupos') + ' · a mano') + ' <small>' +
        esc(opts.sub || (campo.length + ' equipos · ' + n + ' grupos')) + '</small></h3>' +
        barraManual(listo, !listo, opts.boton,
          sel ? 'Ahora toca el grupo donde va ' + sel.n + '.' : 'Toca un equipo y luego su grupo. ' + pool.length + ' sin colocar.') +
        '<div class="drawsplit"><div class="drawcol pots-col"><h4 class="drawhd">Sin colocar</h4><div class="pots">' +
        '<div class="potbox now"><h4>Equipos<small>' + pool.length + ' por colocar</small></h4>' +
        (pool.length ? pool.map(function (t, i) {
          return '<div class="sw-eq" data-mp="p|' + i + '">' + linea(t, sel === t ? 'sw-sel' : '', String(t.ovr || '')) + '</div>';
        }).join('') : '<p class="hint">Todos colocados</p>') + '</div></div></div>' +
        '<div class="drawcol groups-col"><h4 class="drawhd">Grupos</h4><div class="groups">' +
        gs.map(function (gr, gi) {
          return '<div class="gbox' + (sel && gr.teams.length < cupo ? ' wait' : '') + '" data-mp="g|' + gi + '"><h4>' +
            esc(gr.name) + '<small>' + gr.teams.length + '/' + cupo + '</small></h4>' +
            (gr.teams.length ? gr.teams.map(function (t, ti) {
              return '<div class="sw-eq" data-mp="q|' + gi + '|' + ti + '">' + linea(t, '', '✕') + '</div>';
            }).join('') : '<p class="hint">vacío</p>') + '</div>';
        }).join('') + '</div></div></div></div>';
      enlazaManual(caja, function (so, mp) {
        if (so === 'azar') { azar(); return pinta(); }
        if (so === 'vaciar') {
          gs.forEach(function (gr) { pool = pool.concat(gr.teams); gr.teams = []; });
          pool.sort(function (a, b) { return (b.ovr || 0) - (a.ovr || 0); });
          sel = null; return pinta();
        }
        if (so === 'ok') {
          caja.innerHTML = '';
          return opts.onListo(gs.map(function (gr) { return { name: gr.name, teams: gr.teams }; }));
        }
        var par = mp.split('|');
        if (par[0] === 'p') { var t = pool[+par[1]]; sel = sel === t ? null : t; }
        else if (par[0] === 'q') {
          var gr2 = gs[+par[1]], quita = gr2.teams.splice(+par[2], 1)[0];
          if (quita) { pool.push(quita); pool.sort(function (a, b) { return (b.ovr || 0) - (a.ovr || 0); }); }
          sel = null;
        } else if (par[0] === 'g' && sel) {
          var dest = gs[+par[1]];
          if (dest.teams.length < cupo) {
            dest.teams.push(sel); pool.splice(pool.indexOf(sel), 1); sel = null;
          }
        }
        pinta();
      });
    }
    pinta();
    caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function crucesManual(caja, opts) {
    var esperan = (opts.esperan || []).slice();
    var sorteaEsperan = !!opts.sorteaEsperan && esperan.length > 0;
    var campo = opts.bombos[0].concat(opts.bombos[1]).sort(function (a, b) { return (b.ovr || 0) - (a.ovr || 0); });
    var pool = campo.slice(), hechos = [], sel = null;
    var etapa = 1, pool2 = [], hechos2 = [], sel2 = null;

    function arranca2() {
      pool2 = hechos.map(function (_, i) { return fichaGP(i); }).concat(esperan);
      hechos2 = []; sel2 = null; etapa = 2;
    }
    function azar() {
      var m = baraja(pool.slice());
      while (m.length > 1) hechos.push([m.shift(), m.shift()]);
      pool = m; sel = null;
    }
    function azar2() {
      var m = baraja(pool2.slice());
      while (m.length > 1) {
        var a = m.shift(), j = 0;
        while (j < m.length - 1 && malPar2(a, m[j], m)) j++;
        if (malPar2(a, m[j], m)) j = 0;
        var b = m.splice(j, 1)[0];
        hechos2.push(ordenaPar2(a, b));
      }
      pool2 = m; sel2 = null;
    }
    function pinta() {
      if (etapa === 1 && sorteaEsperan && pool.length < 2 && hechos.length) arranca2();
      var dos = etapa === 2;
      var listo = dos ? pool2.length < 2 : pool.length < 2;
      var urnaPool = dos ? pool2 : pool, elegido = dos ? sel2 : sel;
      caja.innerHTML = '<div class="card so-card wcdraw"><h3>' +
        esc((opts.titulo || 'Cuadro') + ' · a mano') + ' <small>' +
        esc(dos ? 'Segunda ronda · los que esperaban entran en el sorteo' : (opts.sub || (campo.length + ' equipos'))) + '</small></h3>' +
        barraManual(listo, !listo, opts.boton,
          elegido ? 'Ahora toca su rival: ' + elegido.n + ' será el local de la ida.' :
            'Toca un equipo y luego su rival. ' + urnaPool.length + ' sin cruzar.') +
        '<div class="drawsplit"><div class="drawcol pots-col"><h4 class="drawhd">Sin cruzar</h4><div class="pots">' +
        '<div class="potbox now"><h4>' + (dos ? 'Segunda ronda' : 'Equipos') + '<small>' + urnaPool.length + ' por colocar</small></h4>' +
        (urnaPool.length ? urnaPool.map(function (t, i) {
          return '<div class="sw-eq" data-mp="' + (dos ? 'r|' : 'p|') + i + '">' + lineaX(t, elegido === t ? 'sw-sel' : '') + '</div>';
        }).join('') : '<p class="hint">Todos cruzados</p>') + '</div>' +
        (esperan.length && !dos ? '<div class="potbox"><h4>Ya esperan<small>' + esperan.length + '</small></h4>' +
          esperan.map(function (t) { return linea(t, 'done'); }).join('') + '</div>' : '') +
        '</div></div>' +
        '<div class="drawcol groups-col"><h4 class="drawhd">Eliminatorias</h4><div class="socruces">' +
        (hechos.length ? hechos.map(function (p, i) { return filaCruce(p, i, dos ? '' : 'q|' + i); }).join('')
          : '<p class="hint">Todavía no has armado ningún cruce.</p>') +
        '</div>' +
        (dos ? '<h4 class="drawhd">Segunda ronda</h4><div class="socruces">' +
          (hechos2.length ? hechos2.map(function (p, i) { return filaCruce(p, i, 's|' + i); }).join('')
            : '<p class="hint">Todavía no has armado ningún cruce.</p>') + '</div>' : '') +
        '</div></div></div>';
      enlazaManual(caja, function (so, mp) {
        if (so === 'azar') { if (dos) azar2(); else azar(); return pinta(); }
        if (so === 'vaciar') {
          if (dos) {
            hechos2.forEach(function (p) { pool2.push(p[0], p[1]); });
            hechos2 = []; sel2 = null;
            return pinta();
          }
          hechos.forEach(function (p) { pool.push(p[0], p[1]); });
          hechos = []; sel = null;
          pool.sort(function (a, b) { return (b.ovr || 0) - (a.ovr || 0); });
          return pinta();
        }
        if (so === 'ok') {
          caja.innerHTML = '';
          var lista = [];
          hechos.forEach(function (p) { lista.push(p[0], p[1]); });
          /* si queda uno suelto (cuadro impar) pasa de oficio con los que esperan */
          return opts.onListo(lista, esperan.concat(dos ? [] : pool), dos ? hechos2 : null);
        }
        var par = mp.split('|');
        if (par[0] === 'p') {
          var t = pool[+par[1]];
          if (!sel) sel = t;
          else if (sel === t) sel = null;
          else {
            hechos.push([sel, t]);
            pool.splice(pool.indexOf(sel), 1); pool.splice(pool.indexOf(t), 1);
            sel = null;
          }
        } else if (par[0] === 'q') {
          var quita = hechos.splice(+par[1], 1)[0];
          pool.push(quita[0], quita[1]);
          pool.sort(function (a, b) { return (b.ovr || 0) - (a.ovr || 0); });
          sel = null;
        } else if (par[0] === 'r') {
          var t2 = pool2[+par[1]];
          if (!sel2) sel2 = t2;
          else if (sel2 === t2) sel2 = null;
          else {
            hechos2.push([sel2, t2]);
            pool2.splice(pool2.indexOf(sel2), 1); pool2.splice(pool2.indexOf(t2), 1);
            sel2 = null;
          }
        } else if (par[0] === 's') {
          var q2 = hechos2.splice(+par[1], 1)[0];
          pool2.push(q2[0], q2[1]);
          sel2 = null;
        }
        pinta();
      });
    }
    pinta();
    caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* =====================================================================
     SORTEO DE GRUPOS
     ===================================================================== */
  function grupos(caja, opts) {
    if (opts.manual && !opts.reparto) return gruposManual(caja, opts);
    var campo = opts.campo.slice();
    var n = opts.nGrupos;
    /* Los que llegan de la fase previa van al último bombo, valgan lo que
       valgan, y pueden coincidir con un equipo de su mismo país: es lo que
       hacen la Libertadores y la Sudamericana. */
    var alUltimo = (opts.ultimoBombo || []).filter(function (t) { return campo.indexOf(t) >= 0; });
    var libres = opts.paisLibre || [];
    function sinPais(t) { return libres.indexOf(t) >= 0; }
    /* con siembra los bombos van por nivel; sin ella, todos al mismo saco */
    var orden = opts.azar ? baraja(campo)
      : campo.slice().sort(function (a, b) { return (b.ovr || 0) - (a.ovr || 0); });
    var bombos = [], nBombos = Math.ceil(orden.length / n), b;
    if (alUltimo.length && nBombos > 1) {
      var dePrevia = orden.filter(function (t) { return alUltimo.indexOf(t) >= 0; });
      /* si llegan más de los que caben, los mejores suben de bombo */
      var ult = dePrevia.slice(Math.max(0, dePrevia.length - n));
      var resto = orden.filter(function (t) { return ult.indexOf(t) < 0; });
      while (ult.length < n && resto.length) ult.unshift(resto.pop());
      for (b = 0; b < nBombos - 1; b++) bombos.push(resto.slice(b * n, (b + 1) * n));
      bombos.push(ult);
    } else {
      for (b = 0; b < nBombos; b++) bombos.push(orden.slice(b * n, (b + 1) * n));
    }
    /* bombos y reparto ya dados (el Mundial de Clubes): las bolas salen de
       su bombo y cada una va al grupo que le tocó */
    var plan = null;
    if (opts.bombos && opts.reparto) {
      bombos = opts.bombos.map(function (p) { return p.slice(); });
      plan = {};
      opts.reparto.forEach(function (g, gi) { g.teams.forEach(function (t) { plan[ident(t)] = gi; }); });
    }
    var pendientes = bombos.map(function (p) { return baraja(p); });

    var gs = [], puestos = {};
    for (var g = 0; g < n; g++) {
      gs.push({ name: 'Grupo ' + String.fromCharCode(65 + g), teams: [], de: {} });
    }
    var bi = 0, ultima = '', elegido = null;

    function quedan() {
      var q = 0;
      pendientes.forEach(function (p) { q += p.length; });
      return q;
    }
    /* saca una bola y la mete donde quepa */
    function bola() {
      while (bi < pendientes.length && !pendientes[bi].length) bi++;
      if (bi >= pendientes.length) return;
      var t = pendientes[bi].shift();
      var o = origen(t, opts.zonaDe);
      var libre = sinPais(t);
      if (plan && plan[ident(t)] != null) {
        var dest = gs[plan[ident(t)]];
        dest.teams.push(t); dest.de[o] = 1;
        puestos[ident(t)] = dest.name;
        ultima = t.n + ' → ' + dest.name;
        return;
      }
      var sitio = gs.filter(function (gr) { return gr.teams.length <= bi; });
      if (!libre) {
        var limpios = sitio.filter(function (gr) { return !gr.de[o]; });
        if (limpios.length) sitio = limpios;
      }
      sitio.sort(function (x, y) { return x.teams.length - y.teams.length; });
      var gr = sitio[0] || gs[0];
      gr.teams.push(t);
      if (!libre) gr.de[o] = 1;
      puestos[ident(t)] = gr.name;
      ultima = t.n + ' → ' + gr.name;
    }

    function pinta() {
      var hecho = !quedan();
      caja.innerHTML = '<div class="card so-card wcdraw"><h3>' +
        esc(opts.titulo || 'Sorteo de la fase de grupos') + ' <small>' +
        esc(opts.sub || (campo.length + ' equipos · ' + n + ' grupos')) + '</small></h3>' +
        barra(hecho, quedan(), ultima, opts.boton, ['Sacar bola', 'bolas']) +
        '<div class="drawsplit"><div class="drawcol pots-col"><h4 class="drawhd">Bombos</h4><div class="pots">' +
        bombos.map(function (p, i) {
          return '<div class="potbox' + (i === bi && !hecho ? ' now' : '') + '">' +
            '<h4>Bombo ' + (i + 1) + '<small>' + pendientes[i].length + ' por salir</small></h4>' +
            p.map(function (t) {
              var d = puestos[ident(t)];
              return linea(t, d ? 'done' : '', d ? d.replace('Grupo ', '') : String(t.ovr || ''));
            }).join('') + '</div>';
        }).join('') + '</div></div>' +
        '<div class="drawcol groups-col"><h4 class="drawhd">Grupos</h4><div class="groups">' +
        gs.map(function (gr, gi) {
          return '<div class="gbox"><h4>' + esc(gr.name) + '</h4>' +
            (gr.teams.length ? gr.teams.map(function (t, ti) {
              /* con el sorteo completo, cada equipo se puede tocar para cambiarlo de grupo */
              if (!hecho) return linea(t);
              var on = elegido && elegido.gi === gi && elegido.ti === ti;
              return '<div class="sw-eq" data-sw="' + gi + '|' + ti + '">' + linea(t, on ? 'sw-sel' : '') + '</div>';
            }).join('')
              : '<p class="hint">vacío</p>') + '</div>';
        }).join('') + '</div></div>' +
        (hecho ? '<p class="hint sw-hint">' + (elegido
          ? 'Ahora toca el equipo de otro grupo con el que lo quieres cambiar.'
          : 'Si quieres, toca un equipo y luego otro de distinto grupo para intercambiarlos.') + '</p>' : '') +
        '</div>';

      var card = caja.querySelector('.so-card');
      if (card && hecho) card.addEventListener('click', function (e) {
        var n = e.target;
        while (n && n !== card && !(n.getAttribute && n.getAttribute('data-sw'))) n = n.parentNode;
        if (!n || n === card) return;
        var par = n.getAttribute('data-sw').split('|'), gi = +par[0], ti = +par[1];
        if (!elegido || elegido.gi === gi) {
          elegido = (elegido && elegido.gi === gi && elegido.ti === ti) ? null : { gi: gi, ti: ti };
        } else {
          var A = gs[elegido.gi], B = gs[gi], t1 = A.teams[elegido.ti], t2 = B.teams[ti];
          A.teams[elegido.ti] = t2; B.teams[ti] = t1;
          puestos[ident(t1)] = B.name; puestos[ident(t2)] = A.name;
          [A, B].forEach(function (g2) {
            g2.de = {};
            g2.teams.forEach(function (t) { g2.de[origen(t, opts.zonaDe)] = 1; });
          });
          ultima = t1.n + ' ⇄ ' + t2.n;
          elegido = null;
        }
        pinta();
      });

      manda(caja,
        function () { bola(); pinta(); },
        function () { var gu = 0; while (quedan() && gu++ < 500) bola(); pinta(); },
        function () {
          caja.innerHTML = '';
          opts.onListo(gs.map(function (gr) { return { name: gr.name, teams: gr.teams }; }));
        });
    }
    pinta();
    caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* =====================================================================
     SORTEO DE CRUCES
     Dos bombos: sale uno de cada uno y queda abierta la eliminatoria.
     ===================================================================== */
  function cruces(caja, opts) {
    if (opts.manual) return crucesManual(caja, opts);
    var esperan = (opts.esperan || []).slice();
    /* los que esperan sólo entran en un segundo sorteo si de verdad hay
       una ronda siguiente en este mismo cuadro */
    var sorteaEsperan = !!opts.sorteaEsperan && esperan.length > 0;
    var b1 = opts.bombos[0].slice(), b2 = opts.bombos[1].slice();
    var nom = opts.nombres || ['Bombo 1', 'Bombo 2'];
    var p1 = baraja(b1), p2 = baraja(b2);
    /* En una eliminatoria internacional dos del mismo país sí se pueden
       cruzar: la única regla que queda es la que mande quien monta el
       sorteo, como no repetir grupo en los octavos. */
    var choca = opts.choca || function () { return false; };
    var hechos = [], ultima = '';
    var etapa = 1, b3 = [], p3 = [], hechos2 = [];

    function quedan() { return Math.min(p1.length, p2.length); }
    function arranca2() {
      b3 = hechos.map(function (_, i) { return fichaGP(i); }).concat(esperan);
      p3 = baraja(b3);
      etapa = 2;
    }
    function quedan2() { return Math.floor(p3.length / 2); }
    function bola2() {
      if (p3.length < 2) return;
      var a = p3.shift(), j = 0;
      while (j < p3.length - 1 && malPar2(a, p3[j], p3)) j++;
      if (malPar2(a, p3[j], p3)) j = 0;
      var b = p3.splice(j, 1)[0];
      var par = ordenaPar2(a, b);
      hechos2.push(par);
      ultima = par[0].n + ' — ' + par[1].n;
    }
    function bola() {
      if (!p1.length || !p2.length) return;
      var a = p1.shift(), j = 0;
      /* si el primero de la urna no vale (mismo país, mismo grupo) se busca
         el siguiente que sí; si no vale ninguno, se acepta el que salió */
      while (j < p2.length - 1 && choca(a, p2[j])) j++;
      if (choca(a, p2[j])) j = 0;
      var b = p2.splice(j, 1)[0];
      hechos.push([a, b]);
      ultima = a.n + ' — ' + b.n;
    }

    function urna(titulo, quedanEn, todos) {
      return '<div class="potbox' + (quedanEn.length ? ' now' : '') + '"><h4>' + esc(titulo) +
        '<small>' + quedanEn.length + ' por salir</small></h4>' +
        todos.map(function (t) {
          return linea(t, quedanEn.indexOf(t) < 0 ? 'done' : '', String(t.ovr || ''));
        }).join('') + '</div>';
    }

    function saca() {
      if (etapa === 1) {
        bola();
        if (!quedan() && sorteaEsperan) arranca2();
      } else bola2();
    }
    function todo() {
      var gu = 0;
      while (etapa === 1 && quedan() && gu++ < 300) bola();
      if (etapa === 1 && !quedan() && sorteaEsperan) arranca2();
      gu = 0;
      while (etapa === 2 && quedan2() && gu++ < 300) bola2();
    }

    function pinta() {
      var dos = etapa === 2;
      var hecho = dos ? !quedan2() : (!quedan() && !sorteaEsperan);
      var restan = dos ? quedan2() : quedan();
      caja.innerHTML = '<div class="card so-card wcdraw"><h3>' +
        esc(opts.titulo || 'Sorteo del cuadro') + ' <small>' +
        esc(dos ? 'Segunda ronda · también se sortean los que esperaban'
          : (opts.sub || ((hechos.length + quedan()) + ' eliminatorias'))) + '</small></h3>' +
        barra(hecho, restan, ultima, opts.boton, ['Sacar bola', 'cruces']) +
        '<div class="drawsplit"><div class="drawcol pots-col"><h4 class="drawhd">Bombos</h4><div class="pots">' +
        (dos
          ? '<div class="potbox now"><h4>Segunda ronda<small>' + p3.length + ' por salir</small></h4>' +
            b3.map(function (t) { return lineaX(t, p3.indexOf(t) < 0 ? 'done' : ''); }).join('') + '</div>'
          : urna(nom[0], p1, b1) + urna(nom[1], p2, b2) +
            (esperan.length ? '<div class="potbox"><h4>' +
              (sorteaEsperan ? 'Esperan a la segunda ronda' : 'Ya esperan') +
              '<small>' + esperan.length + '</small></h4>' +
              esperan.map(function (t) { return linea(t, 'done'); }).join('') + '</div>' : '')) +
        '</div></div>' +
        '<div class="drawcol groups-col"><h4 class="drawhd">Eliminatorias</h4><div class="socruces">' +
        (hechos.length ? hechos.map(function (p, i) { return filaCruce(p, i, ''); }).join('')
          : '<p class="hint">Todavía no ha salido ninguna bola.</p>') +
        '</div>' +
        (dos ? '<h4 class="drawhd">Segunda ronda</h4><div class="socruces">' +
          (hechos2.length ? hechos2.map(function (p, i) { return filaCruce(p, i, ''); }).join('')
            : '<p class="hint">Todavía no ha salido ninguna bola.</p>') + '</div>' : '') +
        '</div></div></div>';

      manda(caja,
        function () { saca(); pinta(); },
        function () { todo(); pinta(); },
        function () {
          caja.innerHTML = '';
          var campo = [];
          hechos.forEach(function (p) { campo.push(p[0], p[1]); });
          opts.onListo(campo, esperan, hechos2.length ? hechos2 : null);
        });
    }
    pinta();
    caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* Cuando no son potencia de dos, los mejores esperan a la segunda ronda.
     Es el mismo reparto que hace el cuadro por su cuenta. */
  function reparteBye(equipos) {
    var n = equipos.length, K = 1;
    while (K * 2 <= n) K *= 2;
    if (n === K) return { esperan: [], juegan: equipos.slice() };
    var orden = equipos.slice().sort(function (a, b) { return (b.ovr || 0) - (a.ovr || 0); });
    var byN = K * 2 - n;
    return { esperan: orden.slice(0, byN), juegan: orden.slice(byN) };
  }

  global.Sorteo = { grupos: grupos, cruces: cruces, reparteBye: reparteBye };
})(window);
