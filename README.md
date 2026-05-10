# ALOCAÇÃO DE SALAS (INTERVAL PARTITIONING)

Número da Lista: 16<br>
Conteúdo da Disciplina: Algoritmos Ambiciosos<br>

## Alunos

| Matrícula   | Aluno                 |
| ----------- | --------------------- |
| 24/2015773  | Caio Breno de Souza Bezerra  |
| 24/2015138  | Bruno Ferreira Dornelas |

## Sobre

O **Gerenciamento de Salas de Aula** é um sistema web projetado para otimizar a alocação de salas em uma faculdade, garantindo que todas as disciplinas ocorram utilizando o menor número possível de salas.

O projeto possui um forte apelo pedagógico e prático, destacando-se pelo desenvolvimento de algoritmos e estruturas de dados fundamentais:

1. **Algoritmo Guloso (Interval Partitioning)** — O coração do projeto é a implementação da abordagem gulosa para o Problema de Particionamento de Intervalos. Ordenando as disciplinas por horário de início, o algoritmo as aloca iterativamente na sala que desocupar mais cedo (ou cria uma nova, se necessário).
2. **Min-Heap (Fila de Prioridade) Feita do Zero** — Para atingir a eficiência ideal de \( O(N \log N) \), o algoritmo utiliza um **Min-Heap** (`backend/min_heap.py`) construído integralmente do zero no código fonte, sem o uso de bibliotecas prontas (como o módulo `heapq` nativo do Python). A estrutura gerencia dinamicamente qual sala estará livre mais cedo através de implementações manuais de *heapify*, *sift up* e *sift down*.

O sistema engloba o cadastro e a exclusão de eventos (CRUD), salvos nativamente num banco **SQLite**. No frontend, a distribuição ótima de salas é desenhada em um **Diagrama de Gantt interativo** (linha do tempo) construído de forma nativa com JavaScript Vanilla e CSS, expondo claramente os blocos de aula em cada respectiva sala.

## Screenshots

| Visão geral do sistema | Distribuição por salas |
| :---: | :---: |
| ![Visão geral do projeto](images/visao_geral.png) | ![Distribuição por salas](images/distribuicao.png) |

| Diagrama de Gantt |
| :---: |
| ![Diagrama de Gantt](images/gantt.png) |

## Instalação

**Linguagem:** Python 3, JavaScript (Vanilla), HTML5, CSS3<br>
**Framework:** Flask (Backend). Não há frameworks de interface para o frontend. **Banco de Dados:** SQLite (nativo do Python).

**Pré-requisitos**

- **Python 3** instalado na máquina.
- Navegador atualizado.
- **Git** (opcional, para clonar o repositório).

**Comandos**

```bash
# Clonar/entrar no diretório do projeto
cd caminho/para/o/projeto

# Recomenda-se o uso de um ambiente virtual
python -m venv venv

# Ativar o ambiente virtual no Windows:
venv\Scripts\activate
# Ou no Linux/macOS:
source venv/bin/activate

# Instalar as dependências do Flask:
pip install flask

# Rodar a aplicação
python app.py
```

O servidor local iniciará na porta **5000**. Abra no navegador: `http://localhost:5000`.

## Uso

1. **Cadastrar Disciplina:** Insira o nome da disciplina, horário de início e de término. O evento será salvo no banco SQLite e processado instantaneamente.
2. **Alocação Otimizada (Gantt):** Ao adicionar ou listar os eventos, o backend processará automaticamente a melhor distribuição por meio do Algoritmo Guloso auxiliado pelo Min-Heap manual. A interface exibirá a linha do tempo desenhando as aulas corretamente encaixadas em suas salas correspondentes.
3. **Remover Disciplina:** Clique na opção de excluir um evento da lista. As salas serão recalculadas em tempo real e o Diagrama de Gantt será redesenhado de forma otimizada.

## Outros

- **Vídeo da apresentação:** https://youtu.be/Yz96M-y2a5U
- Estrutura útil do repositório: `app.py` (rotas REST), `backend/interval_partitioning.py` (lógica do Algoritmo Guloso), `backend/min_heap.py` (Implementação raiz do Min-Heap), `backend/db.py` (Comandos SQLite nativos), `frontend/script.js` (Lógica e montagem nativa do Gantt em tela).
