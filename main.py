from backend.mock_data import carregar_eventos_mock


def main() -> None:
    eventos = carregar_eventos_mock()
    for e in eventos:
        print(
            f"[{e.id}] {e.nome_disciplina} "
            f"({e.horario_inicio} -> {e.horario_fim})"
        )


if __name__ == "__main__":
    main()

