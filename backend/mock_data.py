from __future__ import annotations

from .modelos import Evento


def carregar_eventos_mock() -> list[Evento]:

    return [
        Evento(1, "Cálculo I", 480, 570),
        Evento(2, "Programação I", 540, 630),
        Evento(3, "Física I", 600, 690),
        Evento(4, "Estruturas de Dados", 660, 750),
        Evento(5, "Banco de Dados", 780, 870),
        Evento(6, "Sistemas Operacionais", 810, 900),
        Evento(7, "Redes de Computadores", 870, 960),
        Evento(8, "Engenharia de Software", 900, 990),
        Evento(9, "IA (Introdução)", 1020, 1110),
    ]
