from commit2.backend.mock_data import carregar_eventos_mock
from commit2.backend.min_heap import MinHeap


def main() -> None:
    eventos = carregar_eventos_mock()
    for e in eventos:
        print(
            f"[{e.id}] {e.nome_disciplina} "
            f"({e.horario_inicio} -> {e.horario_fim})"
        )

    print("\n--- Teste MinHeap (ordenando por horario_fim) ---")
    heap = MinHeap(eventos, key=lambda ev: ev.horario_fim)
    while not heap.is_empty():
        ev = heap.extrair_min()
        print(f"{ev.nome_disciplina}: termina em {ev.horario_fim}")


if __name__ == "__main__":
    main()

