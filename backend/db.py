from __future__ import annotations

import os
import sqlite3

from .mock_data import carregar_eventos_mock
from .modelos import Evento

_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(_ROOT, "eventos.db")


def _conn() -> sqlite3.Connection:
    return sqlite3.connect(DB_PATH)


def init_db() -> None:
    with _conn() as c:
        c.execute(
            "CREATE TABLE IF NOT EXISTS eventos ("
            "id INTEGER PRIMARY KEY AUTOINCREMENT, "
            "nome_disciplina TEXT NOT NULL, "
            "horario_inicio INTEGER NOT NULL, "
            "horario_fim INTEGER NOT NULL)"
        )
        if c.execute("SELECT COUNT(*) FROM eventos").fetchone()[0] == 0:
            mx = 0
            for ev in carregar_eventos_mock():
                c.execute(
                    "INSERT INTO eventos (id, nome_disciplina, horario_inicio, horario_fim) VALUES (?, ?, ?, ?)",
                    (ev.id, ev.nome_disciplina, ev.horario_inicio, ev.horario_fim),
                )
                mx = max(mx, ev.id)
            if mx > 0:
                c.execute("INSERT OR REPLACE INTO sqlite_sequence (name, seq) VALUES ('eventos', ?)", (mx,))


def listar_eventos() -> list[Evento]:
    with _conn() as c:
        c.row_factory = sqlite3.Row
        rows = c.execute(
            "SELECT id, nome_disciplina, horario_inicio, horario_fim FROM eventos ORDER BY horario_inicio, id"
        ).fetchall()
    out: list[Evento] = []
    for r in rows:
        out.append(
            Evento(
                id=int(r["id"]),
                nome_disciplina=str(r["nome_disciplina"]),
                horario_inicio=int(r["horario_inicio"]),
                horario_fim=int(r["horario_fim"]),
            )
        )
    return out


def inserir_evento(nome_disciplina: str, horario_inicio: int, horario_fim: int) -> Evento:
    ev = Evento(id=0, nome_disciplina=nome_disciplina, horario_inicio=horario_inicio, horario_fim=horario_fim)
    with _conn() as c:
        cur = c.execute(
            "INSERT INTO eventos (nome_disciplina, horario_inicio, horario_fim) VALUES (?, ?, ?)",
            (ev.nome_disciplina, ev.horario_inicio, ev.horario_fim),
        )
        new_id = int(cur.lastrowid)
    return Evento(
        id=new_id,
        nome_disciplina=ev.nome_disciplina,
        horario_inicio=ev.horario_inicio,
        horario_fim=ev.horario_fim,
    )


def excluir_evento(evento_id: int) -> int:
    with _conn() as c:
        cur = c.execute("DELETE FROM eventos WHERE id = ?", (evento_id,))
        return cur.rowcount
