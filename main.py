from __future__ import annotations

from commit3.backend.interval_partitioning import particionar_intervalos
from commit3.backend.mock_data import carregar_eventos_mock


def _fmt(minutos: int) -> str:
    h = minutos // 60
    m = minutos % 60
    return f"{h:02d}:{m:02d}"


def main() -> None:
    eventos = carregar_eventos_mock()
    salas = particionar_intervalos(eventos)

    print(f"Total de salas necessárias: {len(salas)}\n")
    for sala_id in sorted(salas.keys()):
        print(f"Sala {sala_id}:")
        for e in salas[sala_id]:
            print(f"  - {_fmt(e.horario_inicio)}-{_fmt(e.horario_fim)}  {e.nome_disciplina}")
        print()


if __name__ == "__main__":
    main()

