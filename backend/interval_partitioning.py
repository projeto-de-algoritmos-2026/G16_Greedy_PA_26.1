from __future__ import annotations

from dataclasses import dataclass

from .min_heap import MinHeap
from .modelos import Evento


@dataclass(slots=True)
class _SalaNoHeap:
    sala_id: int
    horario_fim: int


def particionar_intervalos(eventos: list[Evento]) -> dict[int, list[Evento]]:

    eventos_ordenados = sorted(eventos, key=lambda e: e.horario_inicio)

    salas: dict[int, list[Evento]] = {}
    heap = MinHeap[_SalaNoHeap](key=lambda s: s.horario_fim)
    prox_sala_id = 1

    for ev in eventos_ordenados:
        if not heap.is_empty() and heap.peek_min().horario_fim <= ev.horario_inicio:
            sala = heap.extrair_min()
            salas[sala.sala_id].append(ev)
            sala.horario_fim = ev.horario_fim
            heap.inserir(sala)
        else:
            sala_id = prox_sala_id
            prox_sala_id += 1
            salas[sala_id] = [ev]
            heap.inserir(_SalaNoHeap(sala_id=sala_id, horario_fim=ev.horario_fim))

    return salas

