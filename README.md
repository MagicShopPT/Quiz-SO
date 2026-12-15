# Quiz-SO · Sistemas Operativos (ISMT 2026/27)

Aplicação de estudo em português europeu, feita apenas com **HTML, CSS e JavaScript**. Não necessita de instalação, conta, servidor, base de dados nem serviços externos. Para uso local, basta abrir `index.html` num navegador atualizado. Para partilhar online, funciona no GitHub Pages.

## Banco de estudo

**400 exercícios** organizados por **17 temas** dos materiais disponibilizados na UC:
- 220 perguntas de escolha múltipla;
- 100 de verdadeiro/falso com justificação;
- 60 de desenvolvimento;
- 20 de programação C/POSIX e scripts.

As perguntas incluem solução, explicação ou critérios de correção e referência temática aos materiais do docente. Os conteúdos foram elaborados para treino e **não são uma previsão garantida das perguntas da frequência**. A lista de conceitos e as soluções devem ser confrontadas com as indicações finais do docente.

## Modos de utilização

1. **Estudar por temas**: escolher os temas, tipo de exercício, dificuldade e número de perguntas. Mostrar solução após responder.
2. **Simular frequência**: 60 minutos, seis perguntas de escolha múltipla, quatro de V/F, duas de desenvolvimento e uma de programação curta. Permite navegar e alterar respostas até concluir.
3. **Rever erros**: retomar perguntas falhadas, reforçar áreas mais fracas ou dar prioridade aos temas destacados nas aulas.
4. **Resumos e progresso**: sínteses de cada tema, acerto por tema, resultados de sessões e exportação/importação JSON do progresso.

### Cotação da simulação

| Secção | Cotação |
| --- | ---: |
| 6 perguntas de escolha múltipla | 6 valores |
| 4 afirmações de V/F com justificação | 4 valores (provisório) |
| 2 questões de desenvolvimento | 7 valores (provisório) |
| 1 exercício de programação | 3 valores (provisório) |

**Regra confirmada de escolha múltipla:** resposta certa `+1`, resposta errada `−0,1`, sem resposta `0`. A pontuação total é apresentada na escala 0–20, sem valores negativos. A distribuição dos restantes 14 valores é **apenas um modelo de treino**, até confirmação do docente.

As respostas abertas não são avaliadas automaticamente por um modelo de linguagem: o estudante compara a resposta com uma solução-modelo e atribui 0%, 50% ou 100%. Por isso, a nota de uma frequência de treino é **provisória** até completar a autoavaliação. No V/F é possível escolher a opção e escrever a justificação.

## Guardar o progresso

O histórico, as estatísticas e as perguntas por rever são guardados no `localStorage` do navegador. Não há servidor nem recolha de dados. O progresso pode ser exportado/importado em JSON para outro navegador ou dispositivo. A limpeza de dados do navegador também apaga o progresso não exportado.

## Publicar no GitHub Pages

1. Criar um repositório público com o nome `Quiz-SO`.
2. Colocar na **raiz** do repositório `index.html`, `styles.css`, `app.js`, `question-bank.js` e `README.md`.
3. No GitHub, abrir **Settings → Pages**, escolher **Deploy from a branch**, `main` e `/ (root)`; guardar.
4. Após a publicação, o endereço será `https://magicshoppt.github.io/Quiz-SO/` se estiver publicado pela conta `MagicShopPT`.

## Ficheiros

- `index.html` — estrutura e inclusão dos scripts;
- `styles.css` — interface responsiva e acessibilidade visual;
- `app.js` — sessões, temporizador, navegação, pontuação e progresso;
- `question-bank.js` — todas as perguntas e resumos, sem dependências.

## Materiais de referência

Apontamentos de Sistemas Operativos do ISMT (2026/27), unidades 01 a 15, incluindo C/POSIX e File Locks; exame-modelo de janeiro de 2024 com soluções. Recursos complementares indicados pelo professor: [OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/), [System Programming wiki](https://github.com/angrave/SystemProgramming/wiki/) e [Memory Management Reference](https://www.memorymanagement.org/).

**Nota:** aplicação de estudo independente, não oficial. Não utilizar as cotações provisórias como regulamento da frequência.
