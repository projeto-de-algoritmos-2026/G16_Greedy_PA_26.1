from __future__ import annotations

import os

from flask import Flask, jsonify, request, send_from_directory

from backend.db import excluir_evento, init_db, inserir_evento, listar_eventos
from backend.interval_partitioning import particionar_intervalos
from backend.modelos import Evento

app = Flask(__name__)

ROOT = os.path.dirname(os.path.abspath(__file__))

init_db()


def _evento_to_dict(e: Evento) -> dict:
    return {
        "id": e.id,
        "nome_disciplina": e.nome_disciplina,
        "horario_inicio": e.horario_inicio,
        "horario_fim": e.horario_fim,
    }


@app.get("/")
def index():
    return send_from_directory(os.path.join(ROOT, "frontend"), "index.html")


@app.get("/script.js")
def script_js():
    return send_from_directory(
        os.path.join(ROOT, "frontend"),
        "script.js",
        mimetype="application/javascript",
    )


@app.get("/eventos")
def get_eventos():
    return jsonify({"eventos": [_evento_to_dict(e) for e in listar_eventos()]})


@app.get("/salas")
def get_salas():
    salas = particionar_intervalos(listar_eventos())
    return jsonify(
        {
            "total_salas": len(salas),
            "salas": {str(sala_id): [_evento_to_dict(e) for e in evs] for sala_id, evs in salas.items()},
        }
    )


@app.post("/evento")
def post_evento():
    payload = request.get_json(silent=True) or {}

    nome = payload.get("nome_disciplina")
    inicio = payload.get("horario_inicio")
    fim = payload.get("horario_fim")

    if not isinstance(nome, str) or not nome.strip():
        return jsonify({"error": "nome_disciplina é obrigatório (string)"}), 400
    if not isinstance(inicio, int) or not isinstance(fim, int):
        return jsonify({"error": "horario_inicio e horario_fim devem ser inteiros (minutos)"}), 400

    try:
        Evento(id=0, nome_disciplina=nome.strip(), horario_inicio=inicio, horario_fim=fim)
    except ValueError as ex:
        return jsonify({"error": str(ex)}), 400

    ev = inserir_evento(nome.strip(), inicio, fim)
    return jsonify(_evento_to_dict(ev)), 201


@app.delete("/evento/<int:evento_id>")
def delete_evento(evento_id: int):
    n = excluir_evento(evento_id)
    if n == 0:
        return jsonify({"error": "Evento não encontrado."}), 404
    return jsonify({"ok": True, "id": evento_id}), 200


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
