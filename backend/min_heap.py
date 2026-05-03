from __future__ import annotations

from typing import Callable, Generic, Iterable, TypeVar

T = TypeVar("T")


class MinHeap(Generic[T]):
    """
    Min-Heap (Fila de Prioridade) implementado do zero.

    - Estrutura interna: lista (array) representando uma árvore binária completa.
    - Ordem: pelo menor "valor de chave" (key(item)).
    """

    def __init__(
        self,
        items: Iterable[T] | None = None,
        *,
        key: Callable[[T], int | float] = lambda x: x,  # type: ignore[assignment]
    ) -> None:
        self._a: list[T] = []
        self._key = key
        if items is not None:
            self._a = list(items)
            self._heapify()

    def __len__(self) -> int:
        return len(self._a)

    def is_empty(self) -> bool:
        return len(self._a) == 0

    def peek_min(self) -> T:
        if not self._a:
            raise IndexError("peek_min em heap vazio")
        return self._a[0]

    def inserir(self, item: T) -> None:
        self._a.append(item)
        self._sift_up(len(self._a) - 1)

    def extrair_min(self) -> T:
        if not self._a:
            raise IndexError("extrair_min em heap vazio")

        minimo = self._a[0]
        ultimo = self._a.pop()
        if self._a:
            self._a[0] = ultimo
            self._sift_down(0)
        return minimo

    # -----------------------
    # Implementação interna
    # -----------------------

    def _heapify(self) -> None:
        # Último nó interno: parent do último elemento
        n = len(self._a)
        if n <= 1:
            return
        for i in range((n // 2) - 1, -1, -1):
            self._sift_down(i)

    def _sift_up(self, i: int) -> None:
        while i > 0:
            p = (i - 1) // 2
            if self._key(self._a[i]) < self._key(self._a[p]):
                self._a[i], self._a[p] = self._a[p], self._a[i]
                i = p
            else:
                break

    def _sift_down(self, i: int) -> None:
        n = len(self._a)
        while True:
            esq = (2 * i) + 1
            dir = esq + 1
            menor = i

            if esq < n and self._key(self._a[esq]) < self._key(self._a[menor]):
                menor = esq
            if dir < n and self._key(self._a[dir]) < self._key(self._a[menor]):
                menor = dir

            if menor != i:
                self._a[i], self._a[menor] = self._a[menor], self._a[i]
                i = menor
            else:
                break

