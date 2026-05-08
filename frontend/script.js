function $(id) {
  return document.getElementById(id);
}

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

async function carregarEventos() {
  const container = $("lista-eventos");
  container.textContent = "Carregando…";

  const res = await fetch("/eventos", { headers: { Accept: "application/json" } });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    container.textContent = "Não foi possível carregar os eventos.";
    return;
  }

  const eventos = Array.isArray(data.eventos) ? data.eventos : [];
  if (eventos.length === 0) {
    container.textContent = "Nenhum evento cadastrado ainda.";
    return;
  }

  eventos.sort((a, b) => a.horario_inicio - b.horario_inicio);

  const ul = document.createElement("ul");
  for (const e of eventos) {
    const li = document.createElement("li");
    const t = document.createElement("div");
    t.className = "title";
    t.textContent = e.nome_disciplina;

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = `${formatMinutos(e.horario_inicio)}–${formatMinutos(e.horario_fim)} · id ${e.id}`;

    li.appendChild(t);
    li.appendChild(meta);
    ul.appendChild(li);
  }

  container.textContent = "";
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
  } finally {
    btn.disabled = false;
  }
}

$("form-evento").addEventListener("submit", salvarEvento);
carregarEventos();
