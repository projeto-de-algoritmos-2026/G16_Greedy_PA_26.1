from __future__ import annotations

from .modelos import Evento


def carregar_eventos_mock() -> list[Evento]:
    """
    Eventos ao longo de um dia (horário em minutos desde 00:00).

    Ex.: 8:00 -> 480, 9:30 -> 570.
    """
    return [
        Evento(1, "Cálculo I", 480, 570),  # 08:00-09:30
        Evento(2, "Programação I", 540, 630),  # 09:00-10:30
        Evento(3, "Física I", 600, 690),  # 10:00-11:30
        Evento(4, "Estruturas de Dados", 660, 750),  # 11:00-12:30
        Evento(5, "Banco de Dados", 780, 870),  # 13:00-14:30
        Evento(6, "Sistemas Operacionais", 810, 900),  # 13:30-15:00
        Evento(7, "Redes de Computadores", 870, 960),  # 14:30-16:00
        Evento(8, "Engenharia de Software", 900, 990),  # 15:00-16:30
        Evento(9, "IA (Introdução)", 1020, 1110),  # 17:00-18:30
    ]
