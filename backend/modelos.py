from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class Evento:
    id: int
    nome_disciplina: str
    horario_inicio: int
    horario_fim: int

    def __post_init__(self) -> None:
        if self.horario_inicio >= self.horario_fim:
            raise ValueError(
                f"Evento inválido (inicio >= fim): {self.horario_inicio} >= {self.horario_fim}"
            )
