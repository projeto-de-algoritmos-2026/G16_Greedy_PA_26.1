function $(id) {
  return document.getElementById(id);
}

const GANTT_INICIO_MIN = 8 * 60;
const GANTT_FIM_MIN = 20 * 60;
const GANTT_SPAN = GANTT_FIM_MIN - GANTT_INICIO_MIN;

function setBanner(kind, message) {
  const el = $("banner");
  el.classList.remove("error", "ok");
  if (!message) {
    el.style.display = "none";
    el.textContent = "";
    return;
  }
  el.style.display = "block";
  el.textContent = message;
  el.classList.add(kind);
}

function parseHHMM(value) {
  const s = String(value || "").trim();
  const m = /^(\d{1,2}):(\d{2})$/.exec(s);
  if (!m) return null;
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return null;
  if (hh < 0 || hh > 23) return null;
  if (mm < 0 || mm > 59) return null;
  return hh * 60 + mm;
}

function formatMinutos(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  const hh = String(h).padStart(2, "0");
  const mm = String(m).padStart(2, "0");
  return `${hh}:${mm}`;
}

function corGanttBloco(seed) {
  const h = (37 + seed * 47) % 320;
  return `hsl(${h}, 68%, 42%)`;
}

function geometriaBlocoGantt(inicio, fim) {
  const s = Math.max(inicio, GANTT_INICIO_MIN);
  const e = Math.min(fim, GANTT_FIM_MIN);
  if (e <= GANTT_INICIO_MIN || s >= GANTT_FIM_MIN) return null;
  const left = ((s - GANTT_INICIO_MIN) / GANTT_SPAN) * 100;
  const width = ((e - s) / GANTT_SPAN) * 100;
  return { left, width: Math.max(width, 0.35) };
}

function renderizarSalasParticionadas(payload) {
  const resumo = $("salas-resumo");
  const grade = $("grade-salas");
  resumo.textContent = "";
  grade.textContent = "";

  if (!payload || typeof payload.total_salas !== "number" || !payload.salas || typeof payload.salas !== "object") {
    resumo.textContent = "Não foi possível interpretar o resultado das salas.";
    resumo.classList.add("muted");
    return;
  }

  const linha = document.createElement("div");
  linha.appendChild(document.createTextNode("Salas necessárias neste dia: "));
  const strong = document.createElement("strong");
  strong.textContent = String(payload.total_salas);
  linha.appendChild(strong);
  resumo.appendChild(linha);
  resumo.classList.remove("muted");

  const ids = Object.keys(payload.salas)
    .map((k) => Number(k))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b);

  for (const salaId of ids) {
    const eventos = Array.isArray(payload.salas[String(salaId)]) ? payload.salas[String(salaId)] : [];
    eventos.sort((a, b) => a.horario_inicio - b.horario_inicio);

    const col = document.createElement("div");
    col.className = "sala-col";

    const h3 = document.createElement("h3");
    h3.textContent = `Sala ${salaId}`;
    col.appendChild(h3);

    if (eventos.length === 0) {
      const empty = document.createElement("div");
      empty.className = "muted";
      empty.textContent = "Sem aulas.";
      col.appendChild(empty);
    } else {
      for (const e of eventos) {
        const item = document.createElement("div");
        item.className = "aula-item";

        const t = document.createElement("div");
        t.className = "title";
        t.textContent = e.nome_disciplina;

        const meta = document.createElement("div");
        meta.className = "meta";
        meta.textContent = `${formatMinutos(e.horario_inicio)}–${formatMinutos(e.horario_fim)}`;

        item.appendChild(t);
        item.appendChild(meta);
        col.appendChild(item);
      }
    }

    grade.appendChild(col);
  }
}

function renderDiagramaGantt(payload) {
  const root = $("gantt-root");
  root.textContent = "";

  if (!payload || typeof payload.total_salas !== "number" || !payload.salas || typeof payload.salas !== "object") {
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = "Sem dados para o diagrama.";
    root.appendChild(p);
    return;
  }

  const ids = Object.keys(payload.salas)
    .map((k) => Number(k))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b);

  if (ids.length === 0) {
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = "Nenhuma sala alocada. Cadastre aulas para ver o Gantt.";
    root.appendChild(p);
    return;
  }

  const inner = document.createElement("div");
  inner.className = "gantt-inner";

  const axis = document.createElement("div");
  axis.className = "gantt-axis";
  for (let h = 8; h <= 20; h += 1) {
    const tick = document.createElement("div");
    tick.className = "gantt-tick";
    tick.textContent = `${String(h).padStart(2, "0")}:00`;
    const pct = ((h * 60 - GANTT_INICIO_MIN) / GANTT_SPAN) * 100;
    tick.style.left = `${pct}%`;
    axis.appendChild(tick);
  }
  inner.appendChild(axis);

  for (const salaId of ids) {
    const eventos = Array.isArray(payload.salas[String(salaId)]) ? payload.salas[String(salaId)] : [];
    eventos.sort((a, b) => a.horario_inicio - b.horario_inicio);

    const row = document.createElement("div");
    row.className = "gantt-row";

    const lab = document.createElement("div");
    lab.className = "gantt-row-label";
    lab.textContent = `Sala ${salaId}`;

    const track = document.createElement("div");
    track.className = "gantt-track";

    for (const e of eventos) {
      const geom = geometriaBlocoGantt(e.horario_inicio, e.horario_fim);
      if (!geom) continue;

      const blk = document.createElement("div");
      blk.className = "gantt-block";
      blk.style.left = `${geom.left}%`;
      blk.style.width = `${geom.width}%`;
      blk.style.backgroundColor = corGanttBloco(e.id);

      const t1 = document.createElement("div");
      t1.className = "gantt-block-title";
      t1.textContent = e.nome_disciplina;
      const t2 = document.createElement("div");
      t2.className = "gantt-block-time";
      t2.textContent = `${formatMinutos(e.horario_inicio)}–${formatMinutos(e.horario_fim)}`;

      blk.appendChild(t1);
      blk.appendChild(t2);
      track.appendChild(blk);
    }

    row.appendChild(lab);
    row.appendChild(track);
    inner.appendChild(row);
  }

  root.appendChild(inner);
}

async function carregarSalas() {
  const resumo = $("salas-resumo");
  const grade = $("grade-salas");
  const gantt = $("gantt-root");
  resumo.textContent = "Carregando…";
  resumo.classList.add("muted");
  grade.textContent = "";
  gantt.textContent = "";

  const res = await fetch("/salas", { headers: { Accept: "application/json" } });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    resumo.textContent = "Não foi possível carregar a distribuição por salas.";
    resumo.classList.add("muted");
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = "Diagrama indisponível.";
    gantt.appendChild(p);
    return;
  }
  renderizarSalasParticionadas(data);
  renderDiagramaGantt(data);
}

async function excluirEventoApi(id, li) {
  setBanner("", "");
  const btn = li.querySelector(".btn-excluir");
  if (btn) btn.disabled = true;

  try {
    const res = await fetch(`/evento/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Accept: "application/json" },
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const msg = data && data.error ? data.error : "Não foi possível excluir.";
      setBanner("error", msg);
      if (btn) btn.disabled = false;
      return;
    }
    li.remove();
    const wrap = $("lista-eventos");
    if (wrap && !wrap.querySelector("ul li")) {
      wrap.textContent = "Nenhum evento cadastrado ainda.";
      wrap.classList.add("muted");
    }
    await carregarSalas();
  } catch {
    setBanner("error", "Falha de rede ao excluir.");
    if (btn) btn.disabled = false;
  }
}

async function carregarEventos() {
  const container = $("lista-eventos");
  container.textContent = "Carregando…";
  container.classList.remove("muted");

  const res = await fetch("/eventos", { headers: { Accept: "application/json" } });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    container.textContent = "Não foi possível carregar os eventos.";
    container.classList.add("muted");
    return;
  }

  const eventos = Array.isArray(data.eventos) ? data.eventos : [];
  if (eventos.length === 0) {
    container.textContent = "Nenhum evento cadastrado ainda.";
    container.classList.add("muted");
    return;
  }

  eventos.sort((a, b) => a.horario_inicio - b.horario_inicio);

  const ul = document.createElement("ul");
  for (const e of eventos) {
    const li = document.createElement("li");

    const info = document.createElement("div");
    info.className = "evento-info";

    const t = document.createElement("div");
    t.className = "title";
    t.textContent = e.nome_disciplina;

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = `${formatMinutos(e.horario_inicio)}–${formatMinutos(e.horario_fim)} · id ${e.id}`;

    info.appendChild(t);
    info.appendChild(meta);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-excluir";
    btn.textContent = "Excluir";
    btn.addEventListener("click", () => excluirEventoApi(e.id, li));

    li.appendChild(info);
    li.appendChild(btn);
    ul.appendChild(li);
  }

  container.textContent = "";
  container.classList.remove("muted");
  container.appendChild(ul);
}

async function salvarEvento(ev) {
  ev.preventDefault();
  setBanner("", "");

  const nome = $("nome").value;
  const inicio = parseHHMM($("inicio").value);
  const fim = parseHHMM($("fim").value);

  if (inicio === null || fim === null) {
    setBanner("error", "Informe horários no formato HH:MM (ex.: 08:00).");
    return;
  }

  const btn = $("btn-salvar");
  btn.disabled = true;

  try {
    const res = await fetch("/evento", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        nome_disciplina: nome,
        horario_inicio: inicio,
        horario_fim: fim,
      }),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const msg = data && data.error ? data.error : "Falha ao salvar.";
      setBanner("error", msg);
      return;
    }

    setBanner("ok", "Aula cadastrada com sucesso.");
    $("form-evento").reset();
    await carregarEventos();
    await carregarSalas();
  } finally {
    btn.disabled = false;
  }
}

$("form-evento").addEventListener("submit", salvarEvento);
carregarEventos();
carregarSalas();
