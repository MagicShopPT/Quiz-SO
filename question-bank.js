/* Quiz-SO 2026/27 — questões originais de revisão dos materiais da UC. Gerado com build_bank.py. */
const QUESTION_BANK = [
  {
    "id": "M001",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "facil",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Sistema operativo».",
    "options": [
      "Evento que desvia o fluxo de execução para uma rotina de tratamento apropriada.",
      "Interpretador de comandos que permite ao utilizador interagir com o sistema operativo.",
      "Software que gere os recursos do computador e disponibiliza serviços às aplicações.",
      "Representação lógica uniforme que oculta detalhes físicos dos dispositivos."
    ],
    "correct": 2,
    "explanation": "Um sistema operativo coordena CPU, memória, armazenamento e dispositivos, oferecendo aos programas interfaces estáveis. Ao abrir um ficheiro, por exemplo, a aplicação pede um serviço sem ter de controlar diretamente o hardware.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M002",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Kernel»?",
    "options": [
      "Componente central do sistema operativo que executa operações privilegiadas.",
      "Modo de execução com privilégios limitados para as aplicações.",
      "Transferência síncrona de controlo para o núcleo, frequentemente causada por uma chamada ao sistema.",
      "Software que gere os recursos do computador e disponibiliza serviços às aplicações."
    ],
    "correct": 0,
    "explanation": "O kernel executa a parte privilegiada da gestão de processos, memória e dispositivos. Uma shell é uma aplicação que pede serviços ao kernel, não uma alternativa ao núcleo.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M003",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Modo utilizador»?",
    "options": [
      "Interpretador de comandos que permite ao utilizador interagir com o sistema operativo.",
      "Modo de execução com privilégios limitados para as aplicações.",
      "Modo em que se podem executar instruções privilegiadas e controlar o hardware.",
      "Representação lógica uniforme que oculta detalhes físicos dos dispositivos."
    ],
    "correct": 1,
    "explanation": "Uma aplicação comum não pode executar diretamente certas instruções de hardware nem aceder a toda a memória. Quando precisa de uma operação privilegiada, utiliza uma chamada ao sistema.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M004",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar introdução aos sistemas operativos, como deve ser entendido «Modo núcleo»?",
    "options": [
      "Modo em que se podem executar instruções privilegiadas e controlar o hardware.",
      "Componente central do sistema operativo que executa operações privilegiadas.",
      "Manutenção de vários programas em memória para aproveitar o CPU quando algum bloqueia.",
      "Software que gere os recursos do computador e disponibiliza serviços às aplicações."
    ],
    "correct": 0,
    "explanation": "O modo núcleo permite operações reservadas, como configurar a gestão da memória ou dispositivos. A transição entre modos é controlada pelo processador, impedindo que qualquer aplicação obtenha privilégios arbitrários.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M005",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "dificil",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «System call»?",
    "options": [
      "Manutenção de vários programas em memória para aproveitar o CPU quando algum bloqueia.",
      "Transferência síncrona de controlo para o núcleo, frequentemente causada por uma chamada ao sistema.",
      "Evento que desvia o fluxo de execução para uma rotina de tratamento apropriada.",
      "Mecanismo controlado pelo qual uma aplicação solicita um serviço ao sistema operativo."
    ],
    "correct": 3,
    "explanation": "Uma system call é um pedido de serviço do programa ao kernel, por exemplo read() ou fork(). É distinta do mecanismo de trap, que transfere o controlo para o núcleo para tratar o pedido.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M006",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "facil",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Shell».",
    "options": [
      "Interpretador de comandos que permite ao utilizador interagir com o sistema operativo.",
      "Representação lógica uniforme que oculta detalhes físicos dos dispositivos.",
      "Software que gere os recursos do computador e disponibiliza serviços às aplicações.",
      "Componente central do sistema operativo que executa operações privilegiadas."
    ],
    "correct": 0,
    "explanation": "A shell interpreta comandos como ls ou cd e pode lançar programas, combinar comandos e configurar redirecionamentos. Não é o kernel nem o hardware.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M007",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Abstração de hardware»?",
    "options": [
      "Transferência síncrona de controlo para o núcleo, frequentemente causada por uma chamada ao sistema.",
      "Distribuição do tempo de CPU entre várias tarefas para permitir uso interativo.",
      "Representação lógica uniforme que oculta detalhes físicos dos dispositivos.",
      "Software que gere os recursos do computador e disponibiliza serviços às aplicações."
    ],
    "correct": 2,
    "explanation": "O SO expõe abstrações como ficheiros, processos e dispositivos lógicos. A mesma aplicação pode usar read() sem conhecer os registos de um controlador de disco específico.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M008",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Multiprogramação»?",
    "options": [
      "Evento que desvia o fluxo de execução para uma rotina de tratamento apropriada.",
      "Capacidade de manter o funcionamento correto apesar de erros ou falhas.",
      "Interpretador de comandos que permite ao utilizador interagir com o sistema operativo.",
      "Manutenção de vários programas em memória para aproveitar o CPU quando algum bloqueia."
    ],
    "correct": 3,
    "explanation": "Se um processo aguarda uma operação de disco, outro programa residente pode aproveitar o CPU. A multiprogramação melhora a utilização do processador, mas por si só não implica vários núcleos.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M009",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar introdução aos sistemas operativos, como deve ser entendido «Time sharing»?",
    "options": [
      "Representação lógica uniforme que oculta detalhes físicos dos dispositivos.",
      "Distribuição do tempo de CPU entre várias tarefas para permitir uso interativo.",
      "Interpretador de comandos que permite ao utilizador interagir com o sistema operativo.",
      "Transferência síncrona de controlo para o núcleo, frequentemente causada por uma chamada ao sistema."
    ],
    "correct": 1,
    "explanation": "O escalonador alterna o CPU entre tarefas com fatias de tempo, permitindo utilização interativa por várias pessoas ou aplicações. Difere da simples multiprogramação, que se concentra em ocupar o CPU quando uma tarefa bloqueia.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M010",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "dificil",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Interrupção»?",
    "options": [
      "Componente central do sistema operativo que executa operações privilegiadas.",
      "Manutenção de vários programas em memória para aproveitar o CPU quando algum bloqueia.",
      "Capacidade de manter o funcionamento correto apesar de erros ou falhas.",
      "Evento que desvia o fluxo de execução para uma rotina de tratamento apropriada."
    ],
    "correct": 3,
    "explanation": "Uma interrupção pode ser originada por um dispositivo ou temporizador e desvia temporariamente a execução para um tratador. Não é o mesmo que uma chamada ao sistema solicitada pela aplicação.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M011",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "facil",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Trap».",
    "options": [
      "Modo em que se podem executar instruções privilegiadas e controlar o hardware.",
      "Apresentação de recursos lógicos, como processos e ficheiros, sobre recursos físicos.",
      "Modo de execução com privilégios limitados para as aplicações.",
      "Transferência síncrona de controlo para o núcleo, frequentemente causada por uma chamada ao sistema."
    ],
    "correct": 3,
    "explanation": "Uma trap resulta de uma condição síncrona da execução, frequentemente uma instrução de chamada ao sistema. Contrasta com uma interrupção externa assíncrona, por exemplo de um teclado.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M012",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Virtualização de recursos»?",
    "options": [
      "Apresentação de recursos lógicos, como processos e ficheiros, sobre recursos físicos.",
      "Manutenção de vários programas em memória para aproveitar o CPU quando algum bloqueia.",
      "Mecanismo controlado pelo qual uma aplicação solicita um serviço ao sistema operativo.",
      "Componente central do sistema operativo que executa operações privilegiadas."
    ],
    "correct": 0,
    "explanation": "Um processo vê um espaço de endereçamento próprio e uma aplicação vê ficheiros identificados por nomes. O SO organiza recursos físicos para apresentar estas abstrações isoladas e convenientes.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M013",
    "type": "mcq",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Fiabilidade do SO»?",
    "options": [
      "Distribuição do tempo de CPU entre várias tarefas para permitir uso interativo.",
      "Evento que desvia o fluxo de execução para uma rotina de tratamento apropriada.",
      "Capacidade de manter o funcionamento correto apesar de erros ou falhas.",
      "Software que gere os recursos do computador e disponibiliza serviços às aplicações."
    ],
    "correct": 2,
    "explanation": "A fiabilidade envolve detetar, conter ou recuperar de falhas para manter os serviços corretos. Não equivale simplesmente a executar mais depressa ou a disponibilizar o código-fonte.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "M014",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual é a definição adequada de «Barramento»?",
    "options": [
      "Nível de cache normalmente mais próximo do núcleo e com acesso mais rápido.",
      "Canal de comunicação através do qual componentes do sistema trocam dados e sinais.",
      "Tendência para voltar a aceder a dados utilizados recentemente.",
      "Transferência direta entre dispositivo e memória sem o CPU copiar cada unidade de dados."
    ],
    "correct": 1,
    "explanation": "Um barramento transporta endereços, dados e sinais de controlo entre componentes. Não deve ser confundido com o driver, que é software, nem com o controlador, que gere um periférico.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M015",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar sistema computacional, como deve ser entendido «Controlador de dispositivo»?",
    "options": [
      "Transferência direta entre dispositivo e memória sem o CPU copiar cada unidade de dados.",
      "Tendência para aceder a endereços próximos dos utilizados recentemente.",
      "Hardware que comanda um periférico e fornece uma interface ao computador.",
      "Registo que aponta para a posição atual do topo da pilha."
    ],
    "correct": 2,
    "explanation": "O controlador é o circuito eletrónico que recebe comandos e comunica com o dispositivo. O driver do SO programa esse controlador e interpreta os seus estados.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M016",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Device driver»?",
    "options": [
      "Software que comunica com o controlador e apresenta uma interface ao sistema operativo.",
      "Tendência para voltar a aceder a dados utilizados recentemente.",
      "Sequência de busca, descodificação e execução de instruções pelo processador.",
      "Registo que aponta para a posição atual do topo da pilha."
    ],
    "correct": 0,
    "explanation": "O driver traduz operações genéricas, como ler um bloco, para comandos específicos do controlador do dispositivo. O controlador é hardware; o driver é software.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M017",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Program counter».",
    "options": [
      "Registo que identifica a próxima instrução a executar.",
      "Notificação originada por um dispositivo ou controlador para chamar a atenção do CPU.",
      "Hardware que comanda um periférico e fornece uma interface ao computador.",
      "Organização de armazenamento por níveis de velocidade, capacidade e custo."
    ],
    "correct": 0,
    "explanation": "O contador de programa guarda o endereço da próxima instrução, sendo atualizado em sequências e desvios. Numa mudança de contexto, o SO preserva-o para retomar a thread no ponto certo.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M018",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Stack pointer»?",
    "options": [
      "Tendência para voltar a aceder a dados utilizados recentemente.",
      "Sequência de busca, descodificação e execução de instruções pelo processador.",
      "Organização de armazenamento por níveis de velocidade, capacidade e custo.",
      "Registo que aponta para a posição atual do topo da pilha."
    ],
    "correct": 3,
    "explanation": "O stack pointer assinala a posição atual da pilha usada em chamadas de funções, endereços de retorno e variáveis locais. Não é o program counter, que identifica a instrução seguinte.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M019",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual é a definição adequada de «Ciclo de instrução»?",
    "options": [
      "Sequência de busca, descodificação e execução de instruções pelo processador.",
      "Notificação originada por um dispositivo ou controlador para chamar a atenção do CPU.",
      "Tendência para voltar a aceder a dados utilizados recentemente.",
      "Transferência direta entre dispositivo e memória sem o CPU copiar cada unidade de dados."
    ],
    "correct": 0,
    "explanation": "O processador procura a instrução na memória, descodifica a operação e executa-a. Saltos, exceções e interrupções alteram a progressão normal desse ciclo.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M020",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar sistema computacional, como deve ser entendido «Cache L1»?",
    "options": [
      "Tendência para aceder a endereços próximos dos utilizados recentemente.",
      "Nível de cache normalmente mais próximo do núcleo e com acesso mais rápido.",
      "Armazenamento que conserva os dados mesmo depois de deixar de receber energia.",
      "Organização de armazenamento por níveis de velocidade, capacidade e custo."
    ],
    "correct": 1,
    "explanation": "A cache L1 costuma ser pequena e muito rápida por estar próxima do núcleo. A hierarquia sacrifica capacidade para diminuir a latência de acesso a dados usados frequentemente.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M021",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Localidade temporal»?",
    "options": [
      "Organização de armazenamento por níveis de velocidade, capacidade e custo.",
      "Tendência para aceder a endereços próximos dos utilizados recentemente.",
      "Tendência para voltar a aceder a dados utilizados recentemente.",
      "Transferência direta entre dispositivo e memória sem o CPU copiar cada unidade de dados."
    ],
    "correct": 2,
    "explanation": "Um ciclo que reutiliza a mesma variável tende a voltar a tocar em dados recentes. As caches tiram partido dessa localidade mantendo temporariamente esses dados em níveis rápidos.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M022",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Localidade espacial».",
    "options": [
      "Tendência para aceder a endereços próximos dos utilizados recentemente.",
      "Nível de cache normalmente mais próximo do núcleo e com acesso mais rápido.",
      "Tendência para voltar a aceder a dados utilizados recentemente.",
      "Organização de armazenamento por níveis de velocidade, capacidade e custo."
    ],
    "correct": 0,
    "explanation": "Ao percorrer sequencialmente um array, os endereços seguintes estão próximos dos anteriores. A cache aproveita essa localidade carregando blocos contíguos, não apenas o byte pedido.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M023",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «DMA»?",
    "options": [
      "Nível de cache normalmente mais próximo do núcleo e com acesso mais rápido.",
      "Transferência direta entre dispositivo e memória sem o CPU copiar cada unidade de dados.",
      "Canal de comunicação através do qual componentes do sistema trocam dados e sinais.",
      "Hardware que comanda um periférico e fornece uma interface ao computador."
    ],
    "correct": 1,
    "explanation": "Em DMA, o CPU configura a transferência e o controlador movimenta o bloco entre memória e dispositivo. Isto reduz a intervenção do processador em cada byte, especialmente em E/S volumosa.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M024",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual é a definição adequada de «Interrupção de hardware»?",
    "options": [
      "Transferência direta entre dispositivo e memória sem o CPU copiar cada unidade de dados.",
      "Notificação originada por um dispositivo ou controlador para chamar a atenção do CPU.",
      "Armazenamento que conserva os dados mesmo depois de deixar de receber energia.",
      "Software que comunica com o controlador e apresenta uma interface ao sistema operativo."
    ],
    "correct": 1,
    "explanation": "Um controlador pode avisar o CPU de uma operação concluída através de uma interrupção. Isso evita consultar continuamente o estado do dispositivo por polling.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M025",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar sistema computacional, como deve ser entendido «Hierarquia de memória»?",
    "options": [
      "Sequência de busca, descodificação e execução de instruções pelo processador.",
      "Transferência direta entre dispositivo e memória sem o CPU copiar cada unidade de dados.",
      "Organização de armazenamento por níveis de velocidade, capacidade e custo.",
      "Hardware que comanda um periférico e fornece uma interface ao computador."
    ],
    "correct": 2,
    "explanation": "Registos e caches são rápidos mas pequenos; a RAM é maior e mais lenta; SSD e disco oferecem persistência com latência superior. Esta hierarquia equilibra custo, capacidade e desempenho.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M026",
    "type": "mcq",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Memória não volátil»?",
    "options": [
      "Sequência de busca, descodificação e execução de instruções pelo processador.",
      "Nível de cache normalmente mais próximo do núcleo e com acesso mais rápido.",
      "Armazenamento que conserva os dados mesmo depois de deixar de receber energia.",
      "Transferência direta entre dispositivo e memória sem o CPU copiar cada unidade de dados."
    ],
    "correct": 2,
    "explanation": "Um SSD conserva ficheiros desligado, enquanto a RAM comum perde o conteúdo sem alimentação. Não volátil não significa necessariamente mais rápida que a memória volátil.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "M027",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Núcleo monolítico»?",
    "options": [
      "Arquitetura em que muitos serviços do sistema operativo executam no espaço privilegiado.",
      "Ambiente que apresenta hardware virtualizado a um sistema operativo convidado.",
      "Software responsável por criar e gerir máquinas virtuais.",
      "Separação de operações permitidas em função do modo de execução."
    ],
    "correct": 0,
    "explanation": "Num núcleo monolítico, vários serviços, como gestão de ficheiros e drivers, executam no espaço privilegiado. Uma falha nesses componentes pode afetar o kernel; é diferente da abordagem de microkernel.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M028",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Microkernel».",
    "options": [
      "Modelo em que atrasos ocasionais são toleráveis, embora indesejáveis.",
      "Arquitetura que mantém no núcleo um conjunto reduzido de mecanismos essenciais.",
      "Sistema que disponibiliza o código-fonte sob condições de licença próprias.",
      "Ambiente que apresenta hardware virtualizado a um sistema operativo convidado."
    ],
    "correct": 1,
    "explanation": "Um microkernel procura manter no núcleo apenas mecanismos essenciais, deslocando outros serviços para processos externos. Isso pode melhorar o isolamento, mas acrescentar custos de comunicação.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M029",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «SO em camadas»?",
    "options": [
      "Ambiente que apresenta hardware virtualizado a um sistema operativo convidado.",
      "Modelo em que falhar um prazo temporal constitui falha do sistema.",
      "Organização de componentes em níveis com interfaces e responsabilidades distintas.",
      "Arquitetura em que muitos serviços do sistema operativo executam no espaço privilegiado."
    ],
    "correct": 2,
    "explanation": "Separar o sistema em camadas torna explícitas as interfaces entre componentes e facilita a organização. Cada nível usa serviços dos níveis inferiores, em vez de aceder arbitrariamente a todos.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M030",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Módulo de kernel»?",
    "options": [
      "Sistema cujo funcionamento correto depende também do cumprimento de prazos.",
      "Organização de componentes em níveis com interfaces e responsabilidades distintas.",
      "Componente que pode acrescentar funcionalidades ao núcleo sem recompilar todo o sistema.",
      "Modelo em que falhar um prazo temporal constitui falha do sistema."
    ],
    "correct": 2,
    "explanation": "Um módulo carregável pode acrescentar um driver ou outra funcionalidade sem reconstruir o kernel inteiro. Continua a executar com privilégios elevados e exige cuidados de segurança.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M031",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "dificil",
    "priority": true,
    "question": "Ao estudar organização dos so, como deve ser entendido «Máquina virtual»?",
    "options": [
      "Software responsável por criar e gerir máquinas virtuais.",
      "Ambiente que apresenta hardware virtualizado a um sistema operativo convidado.",
      "Arquitetura que mantém no núcleo um conjunto reduzido de mecanismos essenciais.",
      "Modelo em que falhar um prazo temporal constitui falha do sistema."
    ],
    "correct": 1,
    "explanation": "Uma máquina virtual apresenta hardware virtualizado a um sistema convidado, permitindo executar outro SO isoladamente. Não é apenas uma aplicação com interface gráfica.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M032",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Hipervisor»?",
    "options": [
      "Ambiente que apresenta hardware virtualizado a um sistema operativo convidado.",
      "Conjunto de funções que oferece às aplicações uma interface para serviços do sistema.",
      "Software responsável por criar e gerir máquinas virtuais.",
      "Componente que pode acrescentar funcionalidades ao núcleo sem recompilar todo o sistema."
    ],
    "correct": 2,
    "explanation": "O hipervisor reparte e controla recursos físicos para várias máquinas virtuais. É diferente de uma shell, que interpreta comandos, e de um sistema operativo convidado.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M033",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Sistema de tempo real».",
    "options": [
      "Componente que pode acrescentar funcionalidades ao núcleo sem recompilar todo o sistema.",
      "Arquitetura que mantém no núcleo um conjunto reduzido de mecanismos essenciais.",
      "Conjunto de funções que oferece às aplicações uma interface para serviços do sistema.",
      "Sistema cujo funcionamento correto depende também do cumprimento de prazos."
    ],
    "correct": 3,
    "explanation": "Em tempo real, o instante de entrega do resultado conta para a correção. Não basta obter o valor certo: um prazo ultrapassado pode inviabilizar o serviço.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M034",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Hard real-time»?",
    "options": [
      "Componente que pode acrescentar funcionalidades ao núcleo sem recompilar todo o sistema.",
      "Sistema computacional integrado num equipamento para executar funções específicas.",
      "Arquitetura em que muitos serviços do sistema operativo executam no espaço privilegiado.",
      "Modelo em que falhar um prazo temporal constitui falha do sistema."
    ],
    "correct": 3,
    "explanation": "Num controlo de segurança hard real-time, responder depois do limite pode ser considerado falha mesmo que o cálculo esteja correto. O pior tempo de resposta é particularmente importante.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M035",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Soft real-time»?",
    "options": [
      "Separação de operações permitidas em função do modo de execução.",
      "Arquitetura que mantém no núcleo um conjunto reduzido de mecanismos essenciais.",
      "Componente que pode acrescentar funcionalidades ao núcleo sem recompilar todo o sistema.",
      "Modelo em que atrasos ocasionais são toleráveis, embora indesejáveis."
    ],
    "correct": 3,
    "explanation": "Em soft real-time, atrasos ocasionais degradam o serviço, por exemplo numa reprodução multimédia, mas não significam necessariamente falha funcional absoluta.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M036",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "dificil",
    "priority": true,
    "question": "Ao estudar organização dos so, como deve ser entendido «Sistema embebido»?",
    "options": [
      "Organização de componentes em níveis com interfaces e responsabilidades distintas.",
      "Sistema computacional integrado num equipamento para executar funções específicas.",
      "Sistema cujo funcionamento correto depende também do cumprimento de prazos.",
      "Ambiente que apresenta hardware virtualizado a um sistema operativo convidado."
    ],
    "correct": 1,
    "explanation": "Um SO embebido pode gerir o controlador de um equipamento industrial ou doméstico, com recursos e funções definidos. Nem todos são sistemas de tempo real, embora muitos tenham requisitos temporais.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M037",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Sistema aberto»?",
    "options": [
      "Conjunto de funções que oferece às aplicações uma interface para serviços do sistema.",
      "Sistema cujo funcionamento correto depende também do cumprimento de prazos.",
      "Sistema que disponibiliza o código-fonte sob condições de licença próprias.",
      "Organização de componentes em níveis com interfaces e responsabilidades distintas."
    ],
    "correct": 2,
    "explanation": "«Sistema aberto» é ambíguo: abertura de código-fonte (open source) não é o mesmo que arquitetura aberta ou conformidade com normas. No sentido de código aberto, importa a licença e as permissões de acesso, uso, alteração e distribuição.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M038",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Biblioteca de sistema».",
    "options": [
      "Ambiente que apresenta hardware virtualizado a um sistema operativo convidado.",
      "Conjunto de funções que oferece às aplicações uma interface para serviços do sistema.",
      "Separação de operações permitidas em função do modo de execução.",
      "Modelo em que atrasos ocasionais são toleráveis, embora indesejáveis."
    ],
    "correct": 1,
    "explanation": "Bibliotecas como a libc oferecem funções que facilitam o acesso a serviços do SO. Algumas funções fazem system calls, mas uma biblioteca não é o kernel nem implica que toda a função execute em modo núcleo.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M039",
    "type": "mcq",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Proteção por privilégios»?",
    "options": [
      "Sistema computacional integrado num equipamento para executar funções específicas.",
      "Separação de operações permitidas em função do modo de execução.",
      "Sistema cujo funcionamento correto depende também do cumprimento de prazos.",
      "Software responsável por criar e gerir máquinas virtuais."
    ],
    "correct": 1,
    "explanation": "O SO restringe operações de hardware e acesso à memória segundo os privilégios do código. As transições controladas entre modos evitam que aplicações alterem livremente recursos críticos.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "M040",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "facil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Programa».",
    "options": [
      "Estado de processo cuja execução já terminou.",
      "Operação de guardar o estado de uma tarefa e restaurar o estado de outra.",
      "Entidade passiva que contém instruções, normalmente guardada num ficheiro.",
      "Estado de processo que pode executar mas aguarda atribuição do CPU."
    ],
    "correct": 2,
    "explanation": "Um programa é código e dados armazenados de forma passiva. Só ao ser executado passa a existir uma instância com estado e recursos, isto é, um processo.",
    "source": "04 — Processos"
  },
  {
    "id": "M041",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Processo»?",
    "options": [
      "Instância ativa de um programa, com estado e recursos de execução.",
      "Alternância rápida entre tarefas que dá aparência de simultaneidade num único núcleo.",
      "Entidade passiva que contém instruções, normalmente guardada num ficheiro.",
      "Processo criado por outro processo, designado processo pai."
    ],
    "correct": 0,
    "explanation": "Dois processos podem executar o mesmo programa e possuir PIDs, endereçamentos e estados diferentes. Um processo não é apenas o ficheiro executável.",
    "source": "04 — Processos"
  },
  {
    "id": "M042",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «PCB»?",
    "options": [
      "Operação de guardar o estado de uma tarefa e restaurar o estado de outra.",
      "Estrutura do SO com informação sobre o estado e o contexto de um processo.",
      "Número que identifica uma tarefa ou processo no sistema.",
      "Conjunto de endereços de memória que um processo pode referenciar."
    ],
    "correct": 1,
    "explanation": "O PCB conserva identificador, estado e contexto necessários para gerir e retomar a execução de um processo. É usado pelo kernel durante o escalonamento e mudanças de contexto.",
    "source": "04 — Processos"
  },
  {
    "id": "M043",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar processos, como deve ser entendido «Estado ready»?",
    "options": [
      "Conjunto de endereços de memória que um processo pode referenciar.",
      "Estado de processo cujas instruções estão a ser executadas pelo CPU.",
      "Estado de processo que pode executar mas aguarda atribuição do CPU.",
      "Estado de processo que aguarda a ocorrência de um evento."
    ],
    "correct": 2,
    "explanation": "Ready significa que o processo pode executar assim que receber CPU. Não está bloqueado por E/S: simplesmente aguarda a decisão do escalonador.",
    "source": "04 — Processos"
  },
  {
    "id": "M044",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Estado running»?",
    "options": [
      "Estado de processo cujas instruções estão a ser executadas pelo CPU.",
      "Operação de guardar o estado de uma tarefa e restaurar o estado de outra.",
      "Instância ativa de um programa, com estado e recursos de execução.",
      "Estado de processo que aguarda a ocorrência de um evento."
    ],
    "correct": 0,
    "explanation": "Running indica que o processador está efetivamente a executar instruções da tarefa. Estar na fila dos prontos não equivale a estar em execução.",
    "source": "04 — Processos"
  },
  {
    "id": "M045",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "facil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Estado blocked».",
    "options": [
      "Estado de processo cuja execução já terminou.",
      "Processo criado por outro processo, designado processo pai.",
      "Número que identifica uma tarefa ou processo no sistema.",
      "Estado de processo que aguarda a ocorrência de um evento."
    ],
    "correct": 3,
    "explanation": "Blocked significa que a tarefa aguarda um evento, por exemplo conclusão de leitura. Enquanto a condição não se verificar, não pode utilizar o CPU normalmente.",
    "source": "04 — Processos"
  },
  {
    "id": "M046",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Estado terminated»?",
    "options": [
      "Estado de processo cuja execução já terminou.",
      "Número que identifica uma tarefa ou processo no sistema.",
      "Componente que decide qual a tarefa pronta que deve executar a seguir.",
      "Estado de processo que pode executar mas aguarda atribuição do CPU."
    ],
    "correct": 0,
    "explanation": "Terminated indica que o programa já terminou a execução; no Unix pode ainda existir informação de estado a recolher pelo processo pai, dando origem ao estado zombie.",
    "source": "04 — Processos"
  },
  {
    "id": "M047",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Mudança de contexto»?",
    "options": [
      "Componente que decide qual a tarefa pronta que deve executar a seguir.",
      "Processo criado por outro processo, designado processo pai.",
      "Estado de processo cujas instruções estão a ser executadas pelo CPU.",
      "Operação de guardar o estado de uma tarefa e restaurar o estado de outra."
    ],
    "correct": 3,
    "explanation": "Numa mudança de contexto, guardam-se registos e posição de execução da tarefa anterior e restauram-se os da seguinte. A operação tem custo e não executa trabalho útil da aplicação.",
    "source": "04 — Processos"
  },
  {
    "id": "M048",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar processos, como deve ser entendido «Escalonador»?",
    "options": [
      "Operação de guardar o estado de uma tarefa e restaurar o estado de outra.",
      "Número que identifica uma tarefa ou processo no sistema.",
      "Componente que decide qual a tarefa pronta que deve executar a seguir.",
      "Estado de processo cuja execução já terminou."
    ],
    "correct": 2,
    "explanation": "O escalonador escolhe entre as tarefas prontas, segundo uma política como Round Robin ou prioridades. O dispatcher efetiva a entrega do CPU à tarefa escolhida.",
    "source": "04 — Processos"
  },
  {
    "id": "M049",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Pseudoconcorrência»?",
    "options": [
      "Conjunto de endereços de memória que um processo pode referenciar.",
      "Estado de processo que aguarda a ocorrência de um evento.",
      "Entidade passiva que contém instruções, normalmente guardada num ficheiro.",
      "Alternância rápida entre tarefas que dá aparência de simultaneidade num único núcleo."
    ],
    "correct": 3,
    "explanation": "Num único núcleo, várias tarefas podem progredir por alternância rápida, sem executarem ao mesmo instante. Isso é concorrência aparente, diferente de paralelismo em núcleos distintos.",
    "source": "04 — Processos"
  },
  {
    "id": "M050",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "facil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Processo filho».",
    "options": [
      "Entidade passiva que contém instruções, normalmente guardada num ficheiro.",
      "Estrutura do SO com informação sobre o estado e o contexto de um processo.",
      "Processo criado por outro processo, designado processo pai.",
      "Estado de processo cujas instruções estão a ser executadas pelo CPU."
    ],
    "correct": 2,
    "explanation": "Um processo pai pode criar um filho, por exemplo com fork(), e ambos prosseguem com contextos de execução distintos. O filho não é uma thread do pai.",
    "source": "04 — Processos"
  },
  {
    "id": "M051",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «PID»?",
    "options": [
      "Estrutura do SO com informação sobre o estado e o contexto de um processo.",
      "Número que identifica uma tarefa ou processo no sistema.",
      "Estado de processo cuja execução já terminou.",
      "Processo criado por outro processo, designado processo pai."
    ],
    "correct": 1,
    "explanation": "O PID identifica o processo em execução e pode ser usado em chamadas como kill() e waitpid() (em contextos apropriados). Não é um endereço de memória nem uma indicação do tempo de execução; o sistema gere a sua atribuição.",
    "source": "04 — Processos"
  },
  {
    "id": "M052",
    "type": "mcq",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Espaço de endereçamento»?",
    "options": [
      "Instância ativa de um programa, com estado e recursos de execução.",
      "Conjunto de endereços de memória que um processo pode referenciar.",
      "Estado de processo cuja execução já terminou.",
      "Entidade passiva que contém instruções, normalmente guardada num ficheiro."
    ],
    "correct": 1,
    "explanation": "O espaço de endereçamento contém as posições virtuais que o processo consegue referenciar. O SO e a MMU traduzem e protegem os acessos à memória física.",
    "source": "04 — Processos"
  },
  {
    "id": "M053",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «main()»?",
    "options": [
      "Ponto de entrada convencional da execução de um programa C.",
      "Função que apresenta uma mensagem associada ao erro indicado por errno.",
      "Opções do compilador que ativam avisos úteis sobre possíveis problemas no código.",
      "Variável ou macro de acesso ao código de erro de operações do sistema."
    ],
    "correct": 0,
    "explanation": "main() é o ponto habitual de início da lógica de uma aplicação C, recebendo opcionalmente argumentos. Não é uma chamada POSIX para criar processos ou ler ficheiros.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M054",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «argc»?",
    "options": [
      "Número de argumentos recebidos por main, incluindo o nome do programa.",
      "Ponto de entrada convencional da execução de um programa C.",
      "Função que apresenta uma mensagem associada ao erro indicado por errno.",
      "Variável ou macro de acesso ao código de erro de operações do sistema."
    ],
    "correct": 0,
    "explanation": "argc conta as entradas do vetor argv, incluindo normalmente argv[0], que corresponde ao nome ou caminho usado para invocar o programa. Permite validar o número de argumentos antes de os utilizar.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M055",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar introdução a c/posix, como deve ser entendido «argv»?",
    "options": [
      "Variável ou macro de acesso ao código de erro de operações do sistema.",
      "Vetor de strings com os argumentos da linha de comandos.",
      "Indicação convencional de que o programa terminou com sucesso.",
      "Ficheiro que agrupa declarações, macros e interfaces reutilizáveis em C."
    ],
    "correct": 1,
    "explanation": "argv é um vetor de ponteiros para strings recebidas na linha de comandos. Por exemplo, ao executar ./leitor 2, argv[1] contém \"2\", que deve ser validado antes de converter para inteiro.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M056",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «printf()»?",
    "options": [
      "Tipo inteiro com sinal usado frequentemente para valores devolvidos por read e write.",
      "Função que apresenta uma mensagem associada ao erro indicado por errno.",
      "Função de saída formatada para a saída padrão.",
      "Inteiro usado por um processo para identificar uma entrada da sua tabela de ficheiros abertos."
    ],
    "correct": 2,
    "explanation": "printf() formata texto para stdout; isso não garante que os dados sejam logo escritos num ficheiro físico, pois a biblioteca pode usar buffering.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M057",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "dificil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «perror()».",
    "options": [
      "Ponto de entrada convencional da execução de um programa C.",
      "Tipo inteiro sem sinal adequado à representação de dimensões de objetos.",
      "Ficheiro que agrupa declarações, macros e interfaces reutilizáveis em C.",
      "Função que apresenta uma mensagem associada ao erro indicado por errno."
    ],
    "correct": 3,
    "explanation": "Após uma chamada falhar e definir errno, perror() permite apresentar uma mensagem relacionada com a causa. Convém consultá-lo imediatamente, antes de outras operações alterarem o código de erro.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M058",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «errno»?",
    "options": [
      "Opções do compilador que ativam avisos úteis sobre possíveis problemas no código.",
      "Variável ou macro de acesso ao código de erro de operações do sistema.",
      "Número de argumentos recebidos por main, incluindo o nome do programa.",
      "Ficheiro que agrupa declarações, macros e interfaces reutilizáveis em C."
    ],
    "correct": 1,
    "explanation": "errno transporta informação sobre o motivo de uma operação ter falhado, por exemplo EWOULDBLOCK numa tentativa não bloqueante. Não se deve presumir erro apenas por errno ter valor não nulo se a função devolveu sucesso.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M059",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Compilação com gcc»?",
    "options": [
      "Ponto de entrada convencional da execução de um programa C.",
      "Processo de transformar código-fonte C num executável usando o compilador.",
      "Ficheiro que agrupa declarações, macros e interfaces reutilizáveis em C.",
      "Tipo inteiro com sinal usado frequentemente para valores devolvidos por read e write."
    ],
    "correct": 1,
    "explanation": "gcc transforma código C e dependências num programa executável. O Makefile pode automatizar várias invocações e reconstruir apenas os alvos necessários.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M060",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar introdução a c/posix, como deve ser entendido «-Wall -Wextra»?",
    "options": [
      "Opções do compilador que ativam avisos úteis sobre possíveis problemas no código.",
      "Inteiro usado por um processo para identificar uma entrada da sua tabela de ficheiros abertos.",
      "Função que apresenta uma mensagem associada ao erro indicado por errno.",
      "Processo de transformar código-fonte C num executável usando o compilador."
    ],
    "correct": 0,
    "explanation": "-Wall e -Wextra ativam grupos de diagnósticos de compilação úteis, como variáveis não utilizadas. Não tornam o programa imune a erros de lógica ou condições de corrida.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M061",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «return 0 em main»?",
    "options": [
      "Processo de transformar código-fonte C num executável usando o compilador.",
      "Indicação convencional de que o programa terminou com sucesso.",
      "Tipo inteiro com sinal usado frequentemente para valores devolvidos por read e write.",
      "Vetor de strings com os argumentos da linha de comandos."
    ],
    "correct": 1,
    "explanation": "O valor devolvido por main() passa a ser o estado de terminação observado pelo ambiente ou pelo pai. Zero convenciona sucesso; números não nulos podem distinguir falhas.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M062",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "dificil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Descritor de ficheiro».",
    "options": [
      "Inteiro usado por um processo para identificar uma entrada da sua tabela de ficheiros abertos.",
      "Função que apresenta uma mensagem associada ao erro indicado por errno.",
      "Variável ou macro de acesso ao código de erro de operações do sistema.",
      "Tipo inteiro sem sinal adequado à representação de dimensões de objetos."
    ],
    "correct": 0,
    "explanation": "open() devolve um descritor inteiro, que depois pode ser passado a read(), write() e close(). Um descritor pode também referir um pipe ou socket, não apenas ficheiros regulares.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M063",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «ssize_t»?",
    "options": [
      "Processo de transformar código-fonte C num executável usando o compilador.",
      "Ponto de entrada convencional da execução de um programa C.",
      "Tipo inteiro com sinal usado frequentemente para valores devolvidos por read e write.",
      "Ficheiro que agrupa declarações, macros e interfaces reutilizáveis em C."
    ],
    "correct": 2,
    "explanation": "read() devolve um ssize_t, capaz de representar números de bytes lidos ou -1 em erro. Um resultado inferior ao pedido pode ser válido e deve ser tratado.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M064",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «size_t»?",
    "options": [
      "Número de argumentos recebidos por main, incluindo o nome do programa.",
      "Função que apresenta uma mensagem associada ao erro indicado por errno.",
      "Tipo inteiro sem sinal adequado à representação de dimensões de objetos.",
      "Processo de transformar código-fonte C num executável usando o compilador."
    ],
    "correct": 2,
    "explanation": "sizeof produz um valor size_t, tipo sem sinal próprio para tamanhos de objetos. Não o confundas com ssize_t, que precisa de representar erros negativos.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M065",
    "type": "mcq",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar introdução a c/posix, como deve ser entendido «Cabeçalho .h»?",
    "options": [
      "Ponto de entrada convencional da execução de um programa C.",
      "Ficheiro que agrupa declarações, macros e interfaces reutilizáveis em C.",
      "Indicação convencional de que o programa terminou com sucesso.",
      "Vetor de strings com os argumentos da linha de comandos."
    ],
    "correct": 1,
    "explanation": "Um cabeçalho declara interfaces partilhadas entre ficheiros C, como macros, tipos e protótipos. As guardas #ifndef evitam problemas de inclusão repetida.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "M066",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "facil",
    "priority": false,
    "question": "Ao estudar threads, como deve ser entendido «Thread»?",
    "options": [
      "Fluxo de execução dentro de um processo, com contador de programa e pilha próprios.",
      "Thread gerida em espaço de utilizador, sem necessariamente ter escalonamento individual pelo núcleo.",
      "Thread cujos recursos são recuperados automaticamente após terminar, sem join.",
      "Função que espera pela terminação de uma thread juntável."
    ],
    "correct": 0,
    "explanation": "Uma thread executa instruções com o seu contador de programa, registos e pilha, mas partilha normalmente o espaço de endereçamento do processo com outras threads. Isso facilita comunicar, mas exige sincronização.",
    "source": "05 — Threads"
  },
  {
    "id": "M067",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Pthreads»?",
    "options": [
      "Função que espera pela terminação de uma thread juntável.",
      "Função que inicia a execução de uma nova thread.",
      "Função que termina a thread que a invoca.",
      "Interface POSIX para criar e gerir threads."
    ],
    "correct": 3,
    "explanation": "Pthreads é uma API normalizada para trabalho concorrente em C, incluindo criação, junção e primitivas de sincronização. Não se confunde com criar processos através de fork().",
    "source": "05 — Threads"
  },
  {
    "id": "M068",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «pthread_create()».",
    "options": [
      "Função que inicia a execução de uma nova thread.",
      "Função que termina a thread que a invoca.",
      "Estado privado que inclui registos, contador de programa e pilha.",
      "Thread conhecida e escalonada diretamente pelo núcleo."
    ],
    "correct": 0,
    "explanation": "pthread_create() inicia uma nova thread que executa uma função fornecida pelo programador. O chamador pode continuar em paralelo, por isso resultados partilhados devem ser coordenados.",
    "source": "05 — Threads"
  },
  {
    "id": "M069",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «pthread_join()»?",
    "options": [
      "Erro dependente da ordem de acessos concorrentes a dados comuns.",
      "Função que termina a thread que a invoca.",
      "Fluxo de execução dentro de um processo, com contador de programa e pilha próprios.",
      "Função que espera pela terminação de uma thread juntável."
    ],
    "correct": 3,
    "explanation": "pthread_join() espera pela conclusão de uma thread joinable, permitindo ao chamador recolher o resultado e garantir que já terminou. Não é equivalente a esperar por um processo filho com waitpid().",
    "source": "05 — Threads"
  },
  {
    "id": "M070",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Qual é a definição adequada de «pthread_exit()»?",
    "options": [
      "Função que termina a thread que a invoca.",
      "Área de memória própria de cada thread usada nas chamadas e variáveis automáticas.",
      "Característica pela qual threads de um processo usam o mesmo espaço de endereços.",
      "Execução simultânea de instruções em núcleos ou processadores distintos."
    ],
    "correct": 0,
    "explanation": "pthread_exit() termina apenas a thread que a invoca. Outras threads do mesmo processo podem continuar; em contraste, terminar o processo encerra todas as suas threads.",
    "source": "05 — Threads"
  },
  {
    "id": "M071",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "facil",
    "priority": false,
    "question": "Ao estudar threads, como deve ser entendido «Memória partilhada entre threads»?",
    "options": [
      "Erro dependente da ordem de acessos concorrentes a dados comuns.",
      "Característica pela qual threads de um processo usam o mesmo espaço de endereços.",
      "Função que espera pela terminação de uma thread juntável.",
      "Área de memória própria de cada thread usada nas chamadas e variáveis automáticas."
    ],
    "correct": 1,
    "explanation": "Threads do mesmo processo conseguem consultar e alterar variáveis globais comuns. Precisamente por isso, acessos simultâneos incompatíveis podem criar data races.",
    "source": "05 — Threads"
  },
  {
    "id": "M072",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Pilha por thread»?",
    "options": [
      "Função que inicia a execução de uma nova thread.",
      "Área de memória própria de cada thread usada nas chamadas e variáveis automáticas.",
      "Fluxo de execução dentro de um processo, com contador de programa e pilha próprios.",
      "Função que termina a thread que a invoca."
    ],
    "correct": 1,
    "explanation": "Cada thread precisa de uma pilha para chamadas de funções, parâmetros e variáveis automáticas. A memória global é partilhada, mas a pilha e os registos de execução são normalmente próprios.",
    "source": "05 — Threads"
  },
  {
    "id": "M073",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Kernel thread».",
    "options": [
      "Thread cujos recursos são recuperados automaticamente após terminar, sem join.",
      "Interface POSIX para criar e gerir threads.",
      "Característica pela qual threads de um processo usam o mesmo espaço de endereços.",
      "Thread conhecida e escalonada diretamente pelo núcleo."
    ],
    "correct": 3,
    "explanation": "Uma thread gerida pelo kernel pode ser escalonada diretamente e executar num núcleo disponível. O custo de gestão difere do de threads inteiramente geridas numa biblioteca em espaço de utilizador.",
    "source": "05 — Threads"
  },
  {
    "id": "M074",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «User thread»?",
    "options": [
      "Thread conhecida e escalonada diretamente pelo núcleo.",
      "Característica pela qual threads de um processo usam o mesmo espaço de endereços.",
      "Interface POSIX para criar e gerir threads.",
      "Thread gerida em espaço de utilizador, sem necessariamente ter escalonamento individual pelo núcleo."
    ],
    "correct": 3,
    "explanation": "Na gestão em espaço de utilizador, uma biblioteca pode escalonar threads sem o núcleo conhecer individualmente todas elas. Dependendo do modelo, uma chamada bloqueante pode parar o conjunto de threads associado.",
    "source": "05 — Threads"
  },
  {
    "id": "M075",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Qual é a definição adequada de «Paralelismo real»?",
    "options": [
      "Fluxo de execução dentro de um processo, com contador de programa e pilha próprios.",
      "Estado privado que inclui registos, contador de programa e pilha.",
      "Execução simultânea de instruções em núcleos ou processadores distintos.",
      "Função que inicia a execução de uma nova thread."
    ],
    "correct": 2,
    "explanation": "Dois núcleos podem executar instruções de threads distintas efetivamente ao mesmo tempo. Num núcleo único existe apenas alternância temporal, ainda que as tarefas pareçam simultâneas.",
    "source": "05 — Threads"
  },
  {
    "id": "M076",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "facil",
    "priority": false,
    "question": "Ao estudar threads, como deve ser entendido «Condição de corrida entre threads»?",
    "options": [
      "Interface POSIX para criar e gerir threads.",
      "Erro dependente da ordem de acessos concorrentes a dados comuns.",
      "Estado privado que inclui registos, contador de programa e pilha.",
      "Execução simultânea de instruções em núcleos ou processadores distintos."
    ],
    "correct": 1,
    "explanation": "Se duas threads executarem contador++ sem proteção, podem ler o mesmo valor e escrever resultados que perdem incrementos. Locks ou operações atómicas evitam essa condição de corrida.",
    "source": "05 — Threads"
  },
  {
    "id": "M077",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Thread detached»?",
    "options": [
      "Thread cujos recursos são recuperados automaticamente após terminar, sem join.",
      "Estado privado que inclui registos, contador de programa e pilha.",
      "Função que inicia a execução de uma nova thread.",
      "Thread gerida em espaço de utilizador, sem necessariamente ter escalonamento individual pelo núcleo."
    ],
    "correct": 0,
    "explanation": "Uma thread detached liberta automaticamente os recursos de junção quando termina, pelo que não se faz pthread_join() nela. É importante planear como serão comunicados resultados ou erros.",
    "source": "05 — Threads"
  },
  {
    "id": "M078",
    "type": "mcq",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Contexto de thread».",
    "options": [
      "Thread cujos recursos são recuperados automaticamente após terminar, sem join.",
      "Estado privado que inclui registos, contador de programa e pilha.",
      "Erro dependente da ordem de acessos concorrentes a dados comuns.",
      "Função que termina a thread que a invoca."
    ],
    "correct": 1,
    "explanation": "O contexto de uma thread inclui registos, contador de programa e pilha; é esse estado que permite suspender uma thread e depois retomar a instrução correta.",
    "source": "05 — Threads"
  },
  {
    "id": "M079",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "facil",
    "priority": false,
    "question": "Ao estudar concorrência, como deve ser entendido «IPC»?",
    "options": [
      "Situação em que o resultado depende da ordem imprevisível de operações concorrentes.",
      "Instrução atómica que pode ser usada na implementação de exclusão mútua.",
      "Espera por uma condição através de verificações repetidas que consomem CPU.",
      "Mecanismos que permitem aos processos trocar dados e coordenar ações."
    ],
    "correct": 3,
    "explanation": "IPC inclui pipes, filas de mensagens e memória partilhada, permitindo processos distintos trocar dados. A comunicação não elimina automaticamente a necessidade de coordenação.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M080",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Memória partilhada»?",
    "options": [
      "Região acessível por mais de um processo para comunicação de dados.",
      "Bloqueio permanente de tarefas que aguardam condições ou recursos uns dos outros.",
      "Mecanismos que permitem aos processos trocar dados e coordenar ações.",
      "Espera por uma condição através de verificações repetidas que consomem CPU."
    ],
    "correct": 0,
    "explanation": "Uma região de memória partilhada evita copiar tudo através de mensagens, mas os processos podem escrever ao mesmo tempo. Semáforos e mutexes podem ser necessários para preservar a consistência.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M081",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Troca de mensagens».",
    "options": [
      "Modelo de comunicação em que os participantes enviam e recebem mensagens.",
      "Bloqueio permanente de tarefas que aguardam condições ou recursos uns dos outros.",
      "Trecho de código que manipula recursos partilhados e requer coordenação.",
      "Propriedade de que uma decisão de entrada numa região crítica livre não é adiada indefinidamente."
    ],
    "correct": 0,
    "explanation": "Na troca de mensagens, o produtor envia informação e o destinatário recebe-a através de um canal ou fila. Os participantes não têm de manipular diretamente as mesmas variáveis.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M082",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Race condition»?",
    "options": [
      "Espera por uma condição através de verificações repetidas que consomem CPU.",
      "Trecho de código que manipula recursos partilhados e requer coordenação.",
      "Situação em que o resultado depende da ordem imprevisível de operações concorrentes.",
      "Região acessível por mais de um processo para comunicação de dados."
    ],
    "correct": 2,
    "explanation": "O valor final de uma variável partilhada pode depender da interleaving de leituras e escritas. Por exemplo, dois incrementos sem proteção podem produzir apenas um aumento.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M083",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Qual é a definição adequada de «Secção crítica»?",
    "options": [
      "Trecho de código que manipula recursos partilhados e requer coordenação.",
      "Espera indefinida de uma tarefa porque outras continuam a ser favorecidas.",
      "Propriedade de que uma decisão de entrada numa região crítica livre não é adiada indefinidamente.",
      "Situação em que o resultado depende da ordem imprevisível de operações concorrentes."
    ],
    "correct": 0,
    "explanation": "Uma secção crítica é a parte do programa que acede a estado partilhado cuja alteração simultânea seria perigosa. A sua delimitação correta é tão importante como o mecanismo de lock.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M084",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "facil",
    "priority": false,
    "question": "Ao estudar concorrência, como deve ser entendido «Exclusão mútua»?",
    "options": [
      "Espera indefinida de uma tarefa porque outras continuam a ser favorecidas.",
      "Propriedade que impede entradas simultâneas incompatíveis numa secção crítica.",
      "Espera por uma condição através de verificações repetidas que consomem CPU.",
      "Mecanismos que permitem aos processos trocar dados e coordenar ações."
    ],
    "correct": 1,
    "explanation": "Exclusão mútua impede que duas tarefas executem ao mesmo tempo operações incompatíveis sobre o recurso protegido. Não implica que todos os recursos do sistema sejam exclusivos.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M085",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Busy waiting»?",
    "options": [
      "Espera por uma condição através de verificações repetidas que consomem CPU.",
      "Propriedade de uma operação ser observada como indivisível perante concorrência.",
      "Propriedade que impede entradas simultâneas incompatíveis numa secção crítica.",
      "Espera indefinida de uma tarefa porque outras continuam a ser favorecidas."
    ],
    "correct": 0,
    "explanation": "Busy waiting verifica repetidamente uma condição e consome ciclos do CPU. Uma espera bloqueante permite ao escalonador executar outras tarefas enquanto não há progresso possível.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M086",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Starvation».",
    "options": [
      "Região acessível por mais de um processo para comunicação de dados.",
      "Espera indefinida de uma tarefa porque outras continuam a ser favorecidas.",
      "Espera por uma condição através de verificações repetidas que consomem CPU.",
      "Propriedade de que uma decisão de entrada numa região crítica livre não é adiada indefinidamente."
    ],
    "correct": 1,
    "explanation": "Starvation ocorre quando uma tarefa continua sem recursos enquanto outras avançam. Não é necessariamente deadlock, porque as restantes tarefas podem continuar a executar.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M087",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Deadlock»?",
    "options": [
      "Espera indefinida de uma tarefa porque outras continuam a ser favorecidas.",
      "Trecho de código que manipula recursos partilhados e requer coordenação.",
      "Instrução atómica que pode ser usada na implementação de exclusão mútua.",
      "Bloqueio permanente de tarefas que aguardam condições ou recursos uns dos outros."
    ],
    "correct": 3,
    "explanation": "Deadlock resulta de dependências que impedem o progresso dos participantes, como dois processos que seguram recursos e esperam pelo recurso um do outro. Ordenar as aquisições ajuda a evitar ciclos.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M088",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Qual é a definição adequada de «Progresso»?",
    "options": [
      "Propriedade de que uma decisão de entrada numa região crítica livre não é adiada indefinidamente.",
      "Propriedade que impede entradas simultâneas incompatíveis numa secção crítica.",
      "Situação em que o resultado depende da ordem imprevisível de operações concorrentes.",
      "Espera indefinida de uma tarefa porque outras continuam a ser favorecidas."
    ],
    "correct": 0,
    "explanation": "Se a secção crítica está livre e há tarefas interessadas, o mecanismo de entrada deve permitir uma decisão sem adiamento indefinido. Esta propriedade é independente da exclusão mútua.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M089",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "facil",
    "priority": false,
    "question": "Ao estudar concorrência, como deve ser entendido «Espera limitada»?",
    "options": [
      "Região acessível por mais de um processo para comunicação de dados.",
      "Instrução atómica que pode ser usada na implementação de exclusão mútua.",
      "Trecho de código que manipula recursos partilhados e requer coordenação.",
      "Propriedade de existir um limite para as ultrapassagens antes de uma tarefa entrar na região crítica."
    ],
    "correct": 3,
    "explanation": "Espera limitada significa que, depois do pedido de entrada, existe um limite para o número de vezes que outras tarefas o ultrapassam. Evita fome em soluções de exclusão mútua.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M090",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Atomicidade»?",
    "options": [
      "Situação em que o resultado depende da ordem imprevisível de operações concorrentes.",
      "Propriedade de existir um limite para as ultrapassagens antes de uma tarefa entrar na região crítica.",
      "Propriedade de uma operação ser observada como indivisível perante concorrência.",
      "Bloqueio permanente de tarefas que aguardam condições ou recursos uns dos outros."
    ],
    "correct": 2,
    "explanation": "Uma operação atómica comporta-se como uma unidade indivisível perante concorrência. Um incremento escrito numa linha C não é automaticamente atómico.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M091",
    "type": "mcq",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Operação test-and-set».",
    "options": [
      "Modelo de comunicação em que os participantes enviam e recebem mensagens.",
      "Bloqueio permanente de tarefas que aguardam condições ou recursos uns dos outros.",
      "Espera por uma condição através de verificações repetidas que consomem CPU.",
      "Instrução atómica que pode ser usada na implementação de exclusão mútua."
    ],
    "correct": 3,
    "explanation": "Test-and-set combina leitura e alteração numa única operação atómica e pode construir spinlocks. Usá-lo incorretamente pode provocar espera ativa excessiva ou starvation.",
    "source": "06 — Concorrência"
  },
  {
    "id": "M092",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Semáforo»?",
    "options": [
      "Semáforo que permite representar várias unidades disponíveis de um recurso.",
      "Ponto de sincronização onde todas as tarefas do grupo devem chegar antes de avançarem.",
      "Semáforo cujo estado útil se limita habitualmente a zero ou um.",
      "Objeto de sincronização com contador e operações atómicas de espera e sinalização."
    ],
    "correct": 3,
    "explanation": "Um semáforo mantém um contador de disponibilidade e operações de espera/sinalização. Serve tanto para limitar recursos como para impor ordem entre tarefas; não é simplesmente um mutex.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M093",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «sem_wait()».",
    "options": [
      "Problema de sincronização entre quem acrescenta dados a um buffer e quem os retira.",
      "Problema de coordenação entre leituras simultâneas e modificações exclusivas.",
      "Operação que decrementa o semáforo quando possível ou bloqueia à espera de disponibilidade.",
      "Semáforo que permite representar várias unidades disponíveis de um recurso."
    ],
    "correct": 2,
    "explanation": "sem_wait() consome uma unidade quando disponível; quando o valor não permite avançar, a thread pode bloquear. Numa sequência de sincronização, a ordem de aquisição evita corridas.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M094",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «sem_post()»?",
    "options": [
      "Semáforo cujo estado útil se limita habitualmente a zero ou um.",
      "Operação que incrementa ou assinala o semáforo, podendo desbloquear uma tarefa.",
      "Condição de deadlock em que tarefas formam um ciclo de dependências por recursos.",
      "Problema de coordenação entre leituras simultâneas e modificações exclusivas."
    ],
    "correct": 1,
    "explanation": "sem_post() sinaliza disponibilidade e pode desbloquear uma thread que aguarda. Usar posts a mais altera o contador e pode violar o protocolo concebido.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M095",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Semáforo binário»?",
    "options": [
      "Semáforo cujo estado útil se limita habitualmente a zero ou um.",
      "Problema de coordenação entre leituras simultâneas e modificações exclusivas.",
      "Padrão em que duas tarefas se sincronizam antes de prosseguirem além de certos pontos.",
      "Configuração útil para sinalização quando uma tarefa deve esperar por um evento futuro."
    ],
    "correct": 0,
    "explanation": "Um semáforo binário representa tipicamente disponibilidade 0 ou 1. É útil em sinalização e exclusão, mas a semântica de propriedade pode diferir de um mutex.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M096",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "dificil",
    "priority": true,
    "question": "Ao estudar sincronização, como deve ser entendido «Semáforo contador»?",
    "options": [
      "Operação que incrementa ou assinala o semáforo, podendo desbloquear uma tarefa.",
      "Semáforo que permite representar várias unidades disponíveis de um recurso.",
      "Problema de coordenação entre leituras simultâneas e modificações exclusivas.",
      "Ponto de sincronização onde todas as tarefas do grupo devem chegar antes de avançarem."
    ],
    "correct": 1,
    "explanation": "Um semáforo contador pode começar, por exemplo, em três para limitar a três as tarefas que entram numa zona. Cada wait consome uma vaga e cada post devolve-a.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M097",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Mutex»?",
    "options": [
      "Semáforo que permite representar várias unidades disponíveis de um recurso.",
      "Mecanismo de exclusão mútua para proteger uma região crítica.",
      "Condição de deadlock em que tarefas formam um ciclo de dependências por recursos.",
      "Operação que decrementa o semáforo quando possível ou bloqueia à espera de disponibilidade."
    ],
    "correct": 1,
    "explanation": "Um mutex protege a secção crítica impondo acesso exclusivo. O programa deve adquiri-lo antes de alterar dados partilhados e libertá-lo ao sair, inclusive em caminhos de erro.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M098",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Rendezvous».",
    "options": [
      "Configuração útil para sinalização quando uma tarefa deve esperar por um evento futuro.",
      "Operação que decrementa o semáforo quando possível ou bloqueia à espera de disponibilidade.",
      "Padrão em que duas tarefas se sincronizam antes de prosseguirem além de certos pontos.",
      "Mecanismo de exclusão mútua para proteger uma região crítica."
    ],
    "correct": 2,
    "explanation": "Um rendezvous usa sinais cruzados para duas tarefas chegarem a pontos de sincronização antes de prosseguirem. É diferente de proteger apenas um contador partilhado.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M099",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Barreira»?",
    "options": [
      "Operação que decrementa o semáforo quando possível ou bloqueia à espera de disponibilidade.",
      "Condição de deadlock em que tarefas formam um ciclo de dependências por recursos.",
      "Semáforo cujo estado útil se limita habitualmente a zero ou um.",
      "Ponto de sincronização onde todas as tarefas do grupo devem chegar antes de avançarem."
    ],
    "correct": 3,
    "explanation": "Numa barreira, cada thread aguarda até que todas as threads do grupo cheguem ao mesmo ponto. É útil quando uma fase de cálculo só pode iniciar depois de todas terminarem a fase anterior.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M100",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Produtor-consumidor»?",
    "options": [
      "Semáforo cujo estado útil se limita habitualmente a zero ou um.",
      "Operação que incrementa ou assinala o semáforo, podendo desbloquear uma tarefa.",
      "Objeto de sincronização com contador e operações atómicas de espera e sinalização.",
      "Problema de sincronização entre quem acrescenta dados a um buffer e quem os retira."
    ],
    "correct": 3,
    "explanation": "No produtor-consumidor, os produtores não devem exceder a capacidade do buffer e os consumidores não podem retirar itens inexistentes. Podem ser usados contadores de vagas livres e itens disponíveis.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M101",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "dificil",
    "priority": true,
    "question": "Ao estudar sincronização, como deve ser entendido «Leitores-escritores»?",
    "options": [
      "Semáforo que permite representar várias unidades disponíveis de um recurso.",
      "Configuração útil para sinalização quando uma tarefa deve esperar por um evento futuro.",
      "Problema de coordenação entre leituras simultâneas e modificações exclusivas.",
      "Problema de sincronização entre quem acrescenta dados a um buffer e quem os retira."
    ],
    "correct": 2,
    "explanation": "Leitores simultâneos podem usar o mesmo recurso quando não há escrita, enquanto escritores necessitam de acesso exclusivo. Uma política correta deve considerar também starvation.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M102",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Inversão de prioridades»?",
    "options": [
      "Situação em que uma tarefa prioritária espera por recurso detido por outra menos prioritária.",
      "Objeto de sincronização com contador e operações atómicas de espera e sinalização.",
      "Problema de coordenação entre leituras simultâneas e modificações exclusivas.",
      "Padrão em que duas tarefas se sincronizam antes de prosseguirem além de certos pontos."
    ],
    "correct": 0,
    "explanation": "Uma tarefa prioritária pode ficar bloqueada num mutex detido por uma tarefa menos prioritária, eventualmente atrasada por tarefas intermédias. Herança de prioridade é uma solução comum.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M103",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Espera circular».",
    "options": [
      "Condição de deadlock em que tarefas formam um ciclo de dependências por recursos.",
      "Semáforo cujo estado útil se limita habitualmente a zero ou um.",
      "Mecanismo de exclusão mútua para proteger uma região crítica.",
      "Operação que incrementa ou assinala o semáforo, podendo desbloquear uma tarefa."
    ],
    "correct": 0,
    "explanation": "Na espera circular, A aguarda um recurso de B, B outro de C e assim sucessivamente até fechar um ciclo. Quebrar a ordem circular de pedidos ajuda a prevenir deadlock.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M104",
    "type": "mcq",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Inicialização de semáforo a zero»?",
    "options": [
      "Padrão em que duas tarefas se sincronizam antes de prosseguirem além de certos pontos.",
      "Configuração útil para sinalização quando uma tarefa deve esperar por um evento futuro.",
      "Problema de sincronização entre quem acrescenta dados a um buffer e quem os retira.",
      "Condição de deadlock em que tarefas formam um ciclo de dependências por recursos."
    ],
    "correct": 1,
    "explanation": "Inicializar o semáforo em zero força quem faz wait a aguardar até outra tarefa fazer post. É útil para garantir que uma etapa começa apenas após a conclusão de outra.",
    "source": "07 — Sincronização"
  },
  {
    "id": "M105",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "facil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Monitor».",
    "options": [
      "Problema clássico que modela um prestador de serviço, clientes e espera limitada.",
      "Operação que avisa uma tarefa que aguarda numa variável de condição.",
      "Estrutura com capacidade fixa que exige coordenação entre produção e consumo.",
      "Abstração que encapsula estado partilhado e procedimentos protegidos por exclusão mútua."
    ],
    "correct": 3,
    "explanation": "Um monitor reúne dados partilhados e procedimentos que os manipulam sob exclusão mútua. Comparado com semáforos dispersos pelo código, ajuda a tornar explícitas as operações protegidas.",
    "source": "08 — Monitores"
  },
  {
    "id": "M106",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Variável de condição»?",
    "options": [
      "Prática necessária porque a condição pode ter mudado quando a tarefa retoma.",
      "Operação que avisa uma tarefa que aguarda numa variável de condição.",
      "Mecanismo para esperar até que um estado relevante possa ser satisfeito.",
      "Abstração que encapsula estado partilhado e procedimentos protegidos por exclusão mútua."
    ],
    "correct": 2,
    "explanation": "Uma variável de condição permite suspender uma thread até ser razoável voltar a testar um predicado do estado partilhado. Não é um semáforo com sinais acumulados: um signal sem espera pode perder-se.",
    "source": "08 — Monitores"
  },
  {
    "id": "M107",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «condition.wait()»?",
    "options": [
      "Operação que coloca a tarefa em espera e liberta temporariamente o acesso ao monitor.",
      "Garantia de que somente uma thread executa procedimentos protegidos de cada vez.",
      "Variante em que a tarefa acordada compete novamente pelo monitor antes de continuar.",
      "Construção associada a synchronized e aos mecanismos wait/notify."
    ],
    "correct": 0,
    "explanation": "condition.wait() liberta temporariamente o monitor ou mutex enquanto a thread espera, permitindo que outra altere o estado. Depois de acordar, é necessário voltar a adquirir o acesso protegido.",
    "source": "08 — Monitores"
  },
  {
    "id": "M108",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar monitores, como deve ser entendido «condition.signal()»?",
    "options": [
      "Operação que avisa uma tarefa que aguarda numa variável de condição.",
      "Variante em que a tarefa acordada compete novamente pelo monitor antes de continuar.",
      "Variante em que uma sinalização transfere imediatamente o controlo para a tarefa acordada.",
      "Situação que se evita mantendo o estado da condição explicitamente e verificando-o num ciclo."
    ],
    "correct": 0,
    "explanation": "condition.signal() avisa uma thread à espera, mas não garante por si só que o predicado já seja verdadeiro quando ela retomar. Por isso, o teste deve estar num ciclo.",
    "source": "08 — Monitores"
  },
  {
    "id": "M109",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "dificil",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Reverificar condição após wait»?",
    "options": [
      "Variante em que a tarefa acordada compete novamente pelo monitor antes de continuar.",
      "Variante em que uma sinalização transfere imediatamente o controlo para a tarefa acordada.",
      "Abstração que encapsula estado partilhado e procedimentos protegidos por exclusão mútua.",
      "Prática necessária porque a condição pode ter mudado quando a tarefa retoma."
    ],
    "correct": 3,
    "explanation": "Enquanto a thread esteve suspensa, outra pode ter consumido o recurso ou alterado o estado. O padrão while (!condicao) wait() evita continuar com uma suposição ultrapassada.",
    "source": "08 — Monitores"
  },
  {
    "id": "M110",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "facil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Mesa dos filósofos».",
    "options": [
      "Problema clássico que modela um prestador de serviço, clientes e espera limitada.",
      "Prática necessária porque a condição pode ter mudado quando a tarefa retoma.",
      "Problema clássico de sincronização que ilustra bloqueios na obtenção de recursos.",
      "Variante em que a tarefa acordada compete novamente pelo monitor antes de continuar."
    ],
    "correct": 2,
    "explanation": "Os filósofos podem entrar em espera circular se cada um segurar um garfo e exigir o outro. A resolução exige quebrar a dependência, por exemplo com uma ordem global de aquisição.",
    "source": "08 — Monitores"
  },
  {
    "id": "M111",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Barbeiro adormecido»?",
    "options": [
      "Mecanismo para esperar até que um estado relevante possa ser satisfeito.",
      "Situação que se evita mantendo o estado da condição explicitamente e verificando-o num ciclo.",
      "Problema clássico que modela um prestador de serviço, clientes e espera limitada.",
      "Problema clássico de sincronização que ilustra bloqueios na obtenção de recursos."
    ],
    "correct": 2,
    "explanation": "No barbeiro adormecido há clientes, lugares de espera limitados e um prestador de serviço que dorme sem trabalho. É necessário sincronizar chegadas, disponibilidade e despertar.",
    "source": "08 — Monitores"
  },
  {
    "id": "M112",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Buffer limitado»?",
    "options": [
      "Mecanismo para esperar até que um estado relevante possa ser satisfeito.",
      "Abstração que encapsula estado partilhado e procedimentos protegidos por exclusão mútua.",
      "Variante em que a tarefa acordada compete novamente pelo monitor antes de continuar.",
      "Estrutura com capacidade fixa que exige coordenação entre produção e consumo."
    ],
    "correct": 3,
    "explanation": "Um buffer limitado impede que o produtor insira quando está cheio e que o consumidor retire quando está vazio. Um monitor pode encapsular o buffer e esperar por condições apropriadas.",
    "source": "08 — Monitores"
  },
  {
    "id": "M113",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar monitores, como deve ser entendido «Semântica Mesa»?",
    "options": [
      "Prática necessária porque a condição pode ter mudado quando a tarefa retoma.",
      "Problema clássico que modela um prestador de serviço, clientes e espera limitada.",
      "Abstração que encapsula estado partilhado e procedimentos protegidos por exclusão mútua.",
      "Variante em que a tarefa acordada compete novamente pelo monitor antes de continuar."
    ],
    "correct": 3,
    "explanation": "Na semântica Mesa, a thread sinalizada volta à disputa pelo monitor. O estado pode ter mudado entretanto, pelo que deve revalidar a condição antes de continuar.",
    "source": "08 — Monitores"
  },
  {
    "id": "M114",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "dificil",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Semântica Hoare»?",
    "options": [
      "Operação que avisa uma tarefa que aguarda numa variável de condição.",
      "Garantia de que somente uma thread executa procedimentos protegidos de cada vez.",
      "Estrutura com capacidade fixa que exige coordenação entre produção e consumo.",
      "Variante em que uma sinalização transfere imediatamente o controlo para a tarefa acordada."
    ],
    "correct": 3,
    "explanation": "Na semântica Hoare, a sinalização transfere imediatamente o controlo para a thread que aguardava, preservando a condição no momento de despertar. Distingue-se da semântica Mesa.",
    "source": "08 — Monitores"
  },
  {
    "id": "M115",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "facil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Monitor Java».",
    "options": [
      "Garantia de que somente uma thread executa procedimentos protegidos de cada vez.",
      "Construção associada a synchronized e aos mecanismos wait/notify.",
      "Mecanismo para esperar até que um estado relevante possa ser satisfeito.",
      "Problema clássico de sincronização que ilustra bloqueios na obtenção de recursos."
    ],
    "correct": 1,
    "explanation": "Em Java, synchronized controla a entrada no monitor do objeto, e wait/notify coordenam threads nele. A exclusividade é por objeto; não se trata de um mutex global para todos os objetos.",
    "source": "08 — Monitores"
  },
  {
    "id": "M116",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Sinalização perdida»?",
    "options": [
      "Operação que avisa uma tarefa que aguarda numa variável de condição.",
      "Variante em que uma sinalização transfere imediatamente o controlo para a tarefa acordada.",
      "Garantia de que somente uma thread executa procedimentos protegidos de cada vez.",
      "Situação que se evita mantendo o estado da condição explicitamente e verificando-o num ciclo."
    ],
    "correct": 3,
    "explanation": "Um signal não é guardado numa fila de créditos se ninguém estiver à espera. Para não depender de sinais perdidos, o programa mantém o estado em variáveis e testa a condição antes e depois do wait.",
    "source": "08 — Monitores"
  },
  {
    "id": "M117",
    "type": "mcq",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Exclusividade no monitor»?",
    "options": [
      "Problema clássico que modela um prestador de serviço, clientes e espera limitada.",
      "Garantia de que somente uma thread executa procedimentos protegidos de cada vez.",
      "Operação que avisa uma tarefa que aguarda numa variável de condição.",
      "Problema clássico de sincronização que ilustra bloqueios na obtenção de recursos."
    ],
    "correct": 1,
    "explanation": "Se o monitor protege corretamente os seus procedimentos, duas threads não executam simultaneamente a região crítica do mesmo objeto. A espera em variáveis de condição liberta esse acesso temporariamente.",
    "source": "08 — Monitores"
  },
  {
    "id": "M118",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "facil",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «FCFS»?",
    "options": [
      "Tempo total em que um processo permanece pronto sem executar.",
      "Intervalo entre a chegada de um pedido e o primeiro atendimento da CPU.",
      "Tempo desde a chegada de um trabalho até à sua conclusão.",
      "Algoritmo de escalonamento que serve processos pela ordem de chegada."
    ],
    "correct": 3,
    "explanation": "FCFS atende por ordem de chegada e é simples, mas uma tarefa longa à frente pode atrasar muitas curtas (efeito convoy). Não é uma política baseada na duração estimada.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M119",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «SJF».",
    "options": [
      "Intervalo entre a chegada de um pedido e o primeiro atendimento da CPU.",
      "Algoritmo que escolhe primeiro o trabalho com menor duração estimada.",
      "Modelo em que a tarefa mantém o CPU até terminar ou bloquear voluntariamente.",
      "Técnica que aumenta gradualmente a prioridade de tarefas à espera para reduzir starvation."
    ],
    "correct": 1,
    "explanation": "SJF privilegia o trabalho com menor duração esperada e pode reduzir a espera média se as estimativas forem boas. Pode, porém, atrasar indefinidamente tarefas longas.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M120",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «SRTF»?",
    "options": [
      "Mecanismo que efetua a passagem do CPU para a tarefa escolhida pelo escalonador.",
      "Versão preemptiva de menor trabalho restante.",
      "Modelo em que a tarefa mantém o CPU até terminar ou bloquear voluntariamente.",
      "Intervalo entre a chegada de um pedido e o primeiro atendimento da CPU."
    ],
    "correct": 1,
    "explanation": "SRTF interrompe uma tarefa quando surge outra com tempo restante estimado menor. É a variante preemptiva de shortest job first, não uma fila circular de quantum fixo.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M121",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Round Robin»?",
    "options": [
      "Número de trabalhos concluídos por unidade de tempo.",
      "Algoritmo que atribui um quantum de CPU e roda pelos processos prontos.",
      "Tempo desde a chegada de um trabalho até à sua conclusão.",
      "Algoritmo de escalonamento que serve processos pela ordem de chegada."
    ],
    "correct": 1,
    "explanation": "Em Round Robin, cada tarefa recebe no máximo um quantum e regressa à fila se ainda estiver pronta. O quantum influencia tempo de resposta e custo de mudança de contexto.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M122",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "dificil",
    "priority": false,
    "question": "Ao estudar escalonamento, como deve ser entendido «Quantum»?",
    "options": [
      "Técnica que aumenta gradualmente a prioridade de tarefas à espera para reduzir starvation.",
      "Mecanismo que efetua a passagem do CPU para a tarefa escolhida pelo escalonador.",
      "Intervalo máximo de execução contínua concedido antes de uma preempção por tempo.",
      "Tempo total em que um processo permanece pronto sem executar."
    ],
    "correct": 2,
    "explanation": "Quantum é a fatia de tempo que determina quando uma tarefa pode ser preemptada por tempo. Valores demasiado pequenos aumentam o overhead de contexto; demasiadamente grandes reduzem a interatividade.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M123",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "facil",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Escalonamento preemptivo»?",
    "options": [
      "Algoritmo de escalonamento que serve processos pela ordem de chegada.",
      "Intervalo entre a chegada de um pedido e o primeiro atendimento da CPU.",
      "Modelo em que a tarefa mantém o CPU até terminar ou bloquear voluntariamente.",
      "Modelo em que o sistema pode retirar o CPU a uma tarefa executável."
    ],
    "correct": 3,
    "explanation": "A preempção permite ao sistema retirar o CPU mesmo sem o processo bloquear ou terminar, por exemplo após interrupção de temporizador. Isso ajuda a partilhar o processador.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M124",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Escalonamento não preemptivo».",
    "options": [
      "Intervalo máximo de execução contínua concedido antes de uma preempção por tempo.",
      "Técnica que aumenta gradualmente a prioridade de tarefas à espera para reduzir starvation.",
      "Modelo em que a tarefa mantém o CPU até terminar ou bloquear voluntariamente.",
      "Tempo total em que um processo permanece pronto sem executar."
    ],
    "correct": 2,
    "explanation": "No escalonamento não preemptivo, a tarefa conserva o CPU até terminar, bloquear ou ceder voluntariamente. Uma tarefa longa pode atrasar a resposta de outras prontas.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M125",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Throughput»?",
    "options": [
      "Intervalo entre a chegada de um pedido e o primeiro atendimento da CPU.",
      "Número de trabalhos concluídos por unidade de tempo.",
      "Intervalo máximo de execução contínua concedido antes de uma preempção por tempo.",
      "Modelo em que a tarefa mantém o CPU até terminar ou bloquear voluntariamente."
    ],
    "correct": 1,
    "explanation": "Throughput mede trabalhos concluídos por unidade de tempo. Não equivale ao tempo de resposta individual: uma política pode concluir muitos trabalhos e ainda assim atrasar um utilizador específico.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M126",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Turnaround time»?",
    "options": [
      "Algoritmo que escolhe primeiro o trabalho com menor duração estimada.",
      "Mecanismo que efetua a passagem do CPU para a tarefa escolhida pelo escalonador.",
      "Intervalo máximo de execução contínua concedido antes de uma preempção por tempo.",
      "Tempo desde a chegada de um trabalho até à sua conclusão."
    ],
    "correct": 3,
    "explanation": "Turnaround é a duração total entre chegada e conclusão, incluindo execução e esperas. Por exemplo, chegada em t=2 e fim em t=10 correspondem a 8 unidades.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M127",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "dificil",
    "priority": false,
    "question": "Ao estudar escalonamento, como deve ser entendido «Tempo de espera»?",
    "options": [
      "Tempo total em que um processo permanece pronto sem executar.",
      "Tempo desde a chegada de um trabalho até à sua conclusão.",
      "Mecanismo que efetua a passagem do CPU para a tarefa escolhida pelo escalonador.",
      "Intervalo máximo de execução contínua concedido antes de uma preempção por tempo."
    ],
    "correct": 0,
    "explanation": "Tempo de espera soma os intervalos em que o processo está pronto mas não recebe CPU. Não inclui normalmente tempo efetivo de CPU nem espera bloqueada por E/S.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M128",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "facil",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Tempo de resposta»?",
    "options": [
      "Algoritmo que escolhe primeiro o trabalho com menor duração estimada.",
      "Intervalo entre a chegada de um pedido e o primeiro atendimento da CPU.",
      "Intervalo máximo de execução contínua concedido antes de uma preempção por tempo.",
      "Algoritmo que atribui um quantum de CPU e roda pelos processos prontos."
    ],
    "correct": 1,
    "explanation": "Tempo de resposta mede quanto demora entre a chegada e o primeiro atendimento do CPU. Distingue-se do turnaround, que só termina quando o processo acaba.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M129",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Aging».",
    "options": [
      "Mecanismo que efetua a passagem do CPU para a tarefa escolhida pelo escalonador.",
      "Técnica que aumenta gradualmente a prioridade de tarefas à espera para reduzir starvation.",
      "Intervalo máximo de execução contínua concedido antes de uma preempção por tempo.",
      "Intervalo entre a chegada de um pedido e o primeiro atendimento da CPU."
    ],
    "correct": 1,
    "explanation": "Aging aumenta progressivamente a prioridade de tarefas que aguardam, reduzindo a possibilidade de starvation num escalonador por prioridades.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M130",
    "type": "mcq",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Dispatcher»?",
    "options": [
      "Algoritmo que escolhe primeiro o trabalho com menor duração estimada.",
      "Mecanismo que efetua a passagem do CPU para a tarefa escolhida pelo escalonador.",
      "Versão preemptiva de menor trabalho restante.",
      "Tempo total em que um processo permanece pronto sem executar."
    ],
    "correct": 1,
    "explanation": "Depois de o escalonador escolher a tarefa, o dispatcher executa a transição, incluindo mudança de contexto e transferência do CPU. A escolha de política e a execução da troca são funções diferentes.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "M131",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «fork()»?",
    "options": [
      "Operação do pai que espera por uma alteração do estado de um filho e recolhe a sua terminação.",
      "Valor que comunica ao processo pai o resultado da terminação de um filho.",
      "Chamada ao sistema que cria um processo filho.",
      "Função que devolve o identificador do processo pai."
    ],
    "correct": 2,
    "explanation": "fork() cria um processo filho e devolve valores diferentes: zero no filho e o PID do filho no pai, ou -1 em erro. Os dois processos podem executar o mesmo código a partir do retorno.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M132",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «execve()»?",
    "options": [
      "Processo cujo pai terminou antes dele, ficando sujeito a adoção por outro processo.",
      "Chamada que substitui a imagem do processo atual por um novo programa.",
      "Técnica que adia a cópia de páginas partilhadas até uma escrita.",
      "Sinal cuja ação é terminar o processo e que não pode ser intercetado ou ignorado."
    ],
    "correct": 1,
    "explanation": "execve() substitui o programa em execução dentro do processo atual. Se tiver sucesso, o código anterior depois de execve() não continua e o PID não precisa de mudar.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M133",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar processos unix/linux, como deve ser entendido «wait()»?",
    "options": [
      "Chamada que substitui a imagem do processo atual por um novo programa.",
      "Valor que comunica ao processo pai o resultado da terminação de um filho.",
      "Sinal que solicita a terminação e que pode ser tratado pela aplicação.",
      "Operação do pai que espera por uma alteração do estado de um filho e recolhe a sua terminação."
    ],
    "correct": 3,
    "explanation": "wait() permite ao processo pai aguardar um filho que terminou e recolher o estado para evitar zombies. O processo filho é criado por fork(), não por wait(), e vários filhos exigem cuidados no tratamento de terminação.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M134",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «waitpid()»?",
    "options": [
      "Técnica que adia a cópia de páginas partilhadas até uma escrita.",
      "Função que devolve o identificador do processo que a invoca.",
      "Operação que permite esperar por um processo filho específico e recolher o estado.",
      "Valor que comunica ao processo pai o resultado da terminação de um filho."
    ],
    "correct": 2,
    "explanation": "waitpid() permite selecionar um filho específico ou modificar o comportamento com opções. É útil quando vários filhos executam em paralelo e o pai quer recolher estados.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M135",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "dificil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «getpid()».",
    "options": [
      "Função que devolve o identificador do processo que a invoca.",
      "Chamada ao sistema que envia um sinal a um processo ou grupo de processos.",
      "Sinal cuja ação é terminar o processo e que não pode ser intercetado ou ignorado.",
      "Operação que permite esperar por um processo filho específico e recolher o estado."
    ],
    "correct": 0,
    "explanation": "getpid() consulta o PID da própria execução, ao contrário de getppid(), que consulta o PID do pai. Após fork(), pai e filho têm PIDs distintos.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M136",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «getppid()»?",
    "options": [
      "Sinal que solicita a terminação e que pode ser tratado pela aplicação.",
      "Operação que permite esperar por um processo filho específico e recolher o estado.",
      "Função que devolve o identificador do processo pai.",
      "Técnica que adia a cópia de páginas partilhadas até uma escrita."
    ],
    "correct": 2,
    "explanation": "getppid() devolve o identificador do pai atual. Se o processo original terminar, o filho pode ser adotado por outro processo, pelo que o PID do pai pode mudar durante a execução.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M137",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «kill()»?",
    "options": [
      "Operação que permite esperar por um processo filho específico e recolher o estado.",
      "Chamada ao sistema que cria um processo filho.",
      "Chamada ao sistema que envia um sinal a um processo ou grupo de processos.",
      "Sinal cuja ação é terminar o processo e que não pode ser intercetado ou ignorado."
    ],
    "correct": 2,
    "explanation": "kill() envia um sinal, não implica necessariamente matar o processo. Por exemplo, SIGTERM solicita terminação, mas pode ser tratado; também é possível verificar a existência/permissão com sinal zero.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M138",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar processos unix/linux, como deve ser entendido «SIGKILL»?",
    "options": [
      "Sinal cuja ação é terminar o processo e que não pode ser intercetado ou ignorado.",
      "Técnica que adia a cópia de páginas partilhadas até uma escrita.",
      "Sinal que solicita a terminação e que pode ser tratado pela aplicação.",
      "Operação do pai que espera por uma alteração do estado de um filho e recolhe a sua terminação."
    ],
    "correct": 0,
    "explanation": "SIGKILL não pode ser intercetado nem ignorado por handlers normais, ao contrário de SIGTERM. Mesmo assim, o estado de certas tarefas pode impedir que a terminação seja imediata.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M139",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «SIGTERM»?",
    "options": [
      "Operação que permite esperar por um processo filho específico e recolher o estado.",
      "Função que devolve o identificador do processo que a invoca.",
      "Chamada ao sistema que cria um processo filho.",
      "Sinal que solicita a terminação e que pode ser tratado pela aplicação."
    ],
    "correct": 3,
    "explanation": "SIGTERM pede terminação cooperativa e pode desencadear tratamento para libertar recursos. Distingue-se de SIGKILL, que não permite handlers normais.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M140",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "dificil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Zombie».",
    "options": [
      "Função que devolve o identificador do processo pai.",
      "Operação que permite esperar por um processo filho específico e recolher o estado.",
      "Função que devolve o identificador do processo que a invoca.",
      "Processo terminado cujo estado de saída ainda não foi recolhido pelo pai."
    ],
    "correct": 3,
    "explanation": "Um zombie já terminou, mas o pai ainda não recolheu o seu estado de saída. Não continua a executar instruções; ocupa uma entrada de estado até ser reaped.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M141",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Órfão»?",
    "options": [
      "Processo cujo pai terminou antes dele, ficando sujeito a adoção por outro processo.",
      "Sinal que solicita a terminação e que pode ser tratado pela aplicação.",
      "Sinal cuja ação é terminar o processo e que não pode ser intercetado ou ignorado.",
      "Chamada ao sistema que envia um sinal a um processo ou grupo de processos."
    ],
    "correct": 0,
    "explanation": "Um órfão continua vivo depois de o pai terminar e fica sob responsabilidade de outro processo, como init ou um subreaper. Não é necessariamente um zombie.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M142",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Copy-on-write no fork»?",
    "options": [
      "Valor que comunica ao processo pai o resultado da terminação de um filho.",
      "Chamada que substitui a imagem do processo atual por um novo programa.",
      "Chamada ao sistema que envia um sinal a um processo ou grupo de processos.",
      "Técnica que adia a cópia de páginas partilhadas até uma escrita."
    ],
    "correct": 3,
    "explanation": "Após fork(), pai e filho podem partilhar fisicamente páginas até uma escrita; então uma cópia privada é criada. Assim evitam-se cópias imediatas desnecessárias.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M143",
    "type": "mcq",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar processos unix/linux, como deve ser entendido «Exit status»?",
    "options": [
      "Sinal que solicita a terminação e que pode ser tratado pela aplicação.",
      "Sinal cuja ação é terminar o processo e que não pode ser intercetado ou ignorado.",
      "Valor que comunica ao processo pai o resultado da terminação de um filho.",
      "Processo cujo pai terminou antes dele, ficando sujeito a adoção por outro processo."
    ],
    "correct": 2,
    "explanation": "O estado de saída comunica sucesso ou erro ao pai, que o pode consultar após wait/waitpid. Não se confunde com o PID nem com um sinal enviado ao processo.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "M144",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Memória principal»?",
    "options": [
      "Algoritmo que procura o menor bloco livre onde o pedido caiba.",
      "RAM na qual residem as instruções e os dados em utilização.",
      "Divisão da memória em regiões de dimensão previamente determinada.",
      "Divisão da memória em regiões adaptadas ao tamanho dos pedidos."
    ],
    "correct": 1,
    "explanation": "A RAM é usada para instruções e dados ativos por ser relativamente rápida e diretamente acessível pelo processador. Em geral perde os dados sem energia, ao contrário do armazenamento persistente.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M145",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Memória secundária»?",
    "options": [
      "Algoritmo que procura o menor bloco livre onde o pedido caiba.",
      "Divisão da memória em regiões adaptadas ao tamanho dos pedidos.",
      "Armazenamento persistente, como SSD ou disco, normalmente acedido por blocos.",
      "Mecanismo que impede acessos não autorizados a regiões de outros processos."
    ],
    "correct": 2,
    "explanation": "SSD ou disco conserva dados entre execuções e desligamentos, mas tem tempos de acesso diferentes da RAM. O SO transfere dados conforme a necessidade da aplicação.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M146",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar introdução à gestão de memória, como deve ser entendido «Endereço físico»?",
    "options": [
      "Memória livre dispersa em blocos pequenos, potencialmente insuficientes para um pedido contíguo.",
      "Capacidade de executar um programa em endereços diferentes dos originalmente previstos.",
      "Localização efetiva na memória principal.",
      "Divisão da memória em regiões adaptadas ao tamanho dos pedidos."
    ],
    "correct": 2,
    "explanation": "O endereço físico identifica onde os bytes se encontram na RAM. Em sistemas com tradução, o endereço que o programa gera pode não coincidir com esse valor.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M147",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Endereço lógico»?",
    "options": [
      "Capacidade de executar um programa em endereços diferentes dos originalmente previstos.",
      "Localização efetiva na memória principal.",
      "Divisão da memória em regiões adaptadas ao tamanho dos pedidos.",
      "Endereço gerado pelo processo e sujeito a tradução conforme o esquema de memória."
    ],
    "correct": 3,
    "explanation": "Um endereço lógico ou virtual é gerado pelo processo. A MMU pode traduzi-lo para um endereço físico e verificar permissões antes de completar o acesso.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M148",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Proteção de memória».",
    "options": [
      "Divisão da memória em regiões de dimensão previamente determinada.",
      "Transferência de processos ou regiões entre a memória principal e o armazenamento secundário.",
      "Capacidade de executar um programa em endereços diferentes dos originalmente previstos.",
      "Mecanismo que impede acessos não autorizados a regiões de outros processos."
    ],
    "correct": 3,
    "explanation": "A proteção de memória impede que uma aplicação escreva diretamente em páginas de outro processo ou do kernel. Isso depende de permissões e mecanismos de tradução.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M149",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Relocação»?",
    "options": [
      "Divisão da memória em regiões de dimensão previamente determinada.",
      "Armazenamento persistente, como SSD ou disco, normalmente acedido por blocos.",
      "Divisão da memória em regiões adaptadas ao tamanho dos pedidos.",
      "Capacidade de executar um programa em endereços diferentes dos originalmente previstos."
    ],
    "correct": 3,
    "explanation": "Relocação permite executar o programa mesmo quando a região física atribuída muda. A tradução de endereços evita fixar o código a uma única posição da RAM.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M150",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Partição fixa»?",
    "options": [
      "Divisão da memória em regiões de dimensão previamente determinada.",
      "Algoritmo que coloca um pedido no primeiro bloco livre suficientemente grande.",
      "RAM na qual residem as instruções e os dados em utilização.",
      "Transferência de processos ou regiões entre a memória principal e o armazenamento secundário."
    ],
    "correct": 0,
    "explanation": "Na partição fixa, um pedido recebe uma região predefinida que pode ser maior do que o necessário. A parte sobrante fica desperdiçada dentro da partição (fragmentação interna).",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M151",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar introdução à gestão de memória, como deve ser entendido «Partição variável»?",
    "options": [
      "Divisão da memória em regiões adaptadas ao tamanho dos pedidos.",
      "Mecanismo que impede acessos não autorizados a regiões de outros processos.",
      "Memória livre dispersa em blocos pequenos, potencialmente insuficientes para um pedido contíguo.",
      "Transferência de processos ou regiões entre a memória principal e o armazenamento secundário."
    ],
    "correct": 0,
    "explanation": "Partições variáveis adaptam-se ao tamanho pedido, mas libertações e novos pedidos podem deixar buracos dispersos. Isso cria risco de fragmentação externa.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M152",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Fragmentação interna»?",
    "options": [
      "Memória livre dispersa em blocos pequenos, potencialmente insuficientes para um pedido contíguo.",
      "RAM na qual residem as instruções e os dados em utilização.",
      "Espaço desperdiçado dentro de uma região já alocada.",
      "Capacidade de executar um programa em endereços diferentes dos originalmente previstos."
    ],
    "correct": 2,
    "explanation": "Se forem reservados 8 KB para um objeto de 6 KB, os 2 KB não usados dentro da reserva são fragmentação interna. Não se trata de memória livre dispersa entre reservas.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M153",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Fragmentação externa».",
    "options": [
      "Divisão da memória em regiões de dimensão previamente determinada.",
      "Algoritmo que coloca um pedido no primeiro bloco livre suficientemente grande.",
      "Memória livre dispersa em blocos pequenos, potencialmente insuficientes para um pedido contíguo.",
      "Espaço desperdiçado dentro de uma região já alocada."
    ],
    "correct": 2,
    "explanation": "Vários buracos livres separados podem totalizar memória suficiente, mas nenhum bloco contíguo comportar um pedido grande. Essa é a fragmentação externa.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M154",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Swapping»?",
    "options": [
      "Divisão da memória em regiões adaptadas ao tamanho dos pedidos.",
      "Transferência de processos ou regiões entre a memória principal e o armazenamento secundário.",
      "Endereço gerado pelo processo e sujeito a tradução conforme o esquema de memória.",
      "Espaço desperdiçado dentro de uma região já alocada."
    ],
    "correct": 1,
    "explanation": "Swapping move dados ou regiões de processos entre RAM e armazenamento secundário. Pode libertar memória, mas as transferências são relativamente lentas.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M155",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «First fit»?",
    "options": [
      "Algoritmo que coloca um pedido no primeiro bloco livre suficientemente grande.",
      "Capacidade de executar um programa em endereços diferentes dos originalmente previstos.",
      "Divisão da memória em regiões de dimensão previamente determinada.",
      "Transferência de processos ou regiões entre a memória principal e o armazenamento secundário."
    ],
    "correct": 0,
    "explanation": "First fit percorre os blocos livres e utiliza o primeiro que caiba. É rápido em muitos casos, mas a ordem e a fragmentação do espaço influenciam o resultado.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M156",
    "type": "mcq",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar introdução à gestão de memória, como deve ser entendido «Best fit»?",
    "options": [
      "Algoritmo que procura o menor bloco livre onde o pedido caiba.",
      "Divisão da memória em regiões adaptadas ao tamanho dos pedidos.",
      "Capacidade de executar um programa em endereços diferentes dos originalmente previstos.",
      "Divisão da memória em regiões de dimensão previamente determinada."
    ],
    "correct": 0,
    "explanation": "Best fit escolhe o menor bloco ainda suficientemente grande. Pode reduzir o desperdício imediato, mas também deixar fragmentos pequenos difíceis de reutilizar.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "M157",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "facil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «MMU»?",
    "options": [
      "Estrutura que associa páginas virtuais a frames físicos e guarda metadados.",
      "Bloco de dimensão fixa da memória física destinado a receber uma página.",
      "Unidade de hardware que traduz endereços virtuais em endereços físicos.",
      "Técnica que carrega páginas apenas quando são efetivamente necessárias."
    ],
    "correct": 2,
    "explanation": "A MMU participa na tradução de endereços virtuais para físicos e verifica proteções. Não é uma cache de dados nem um programa que substitui por completo a tabela de páginas.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M158",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Memória virtual»?",
    "options": [
      "Indicador de que uma página foi alterada e pode precisar de escrita antes da substituição.",
      "Estrutura que associa páginas virtuais a frames físicos e guarda metadados.",
      "Bloco de dimensão fixa do espaço de endereçamento virtual.",
      "Abstração que separa os endereços usados pelos processos da organização da RAM física."
    ],
    "correct": 3,
    "explanation": "Cada processo pode ver um espaço virtual próprio mesmo que as suas páginas estejam distribuídas por frames físicos. Isso facilita isolamento, relocação e utilização eficiente da RAM.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M159",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar memória virtual, como deve ser entendido «Página»?",
    "options": [
      "Bloco de dimensão fixa do espaço de endereçamento virtual.",
      "Unidade de hardware que traduz endereços virtuais em endereços físicos.",
      "Bloco de dimensão fixa da memória física destinado a receber uma página.",
      "Exceção desencadeada quando uma referência exige intervenção do sistema de memória."
    ],
    "correct": 0,
    "explanation": "Uma página é a unidade de tamanho fixo do espaço virtual. Pode estar associada a um frame da mesma dimensão na RAM, ou não estar presente e provocar uma falta.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M160",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Frame»?",
    "options": [
      "Conjunto de páginas utilizadas recentemente por um processo numa janela temporal.",
      "Unidade de hardware que traduz endereços virtuais em endereços físicos.",
      "Bloco de dimensão fixa da memória física destinado a receber uma página.",
      "Indicador de que uma página foi alterada e pode precisar de escrita antes da substituição."
    ],
    "correct": 2,
    "explanation": "Os frames são regiões de dimensão fixa na memória física usadas para alojar páginas virtuais. A tradução permite mapear páginas de um processo para frames não contíguos.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M161",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Tabela de páginas».",
    "options": [
      "Bloco de dimensão fixa do espaço de endereçamento virtual.",
      "Degradação em que o sistema gasta demasiado tempo em faltas e transferências de páginas.",
      "Estrutura que associa páginas virtuais a frames físicos e guarda metadados.",
      "Indicador de que uma página foi alterada e pode precisar de escrita antes da substituição."
    ],
    "correct": 2,
    "explanation": "As entradas da tabela de páginas associam páginas virtuais a frames e registam atributos como presença ou proteção. Sem uma tradução válida, o acesso pode provocar page fault.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M162",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "facil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «TLB»?",
    "options": [
      "Escolha de uma página para expulsar quando é preciso libertar um frame.",
      "Cache de traduções recentes de endereços virtuais para físicos.",
      "Técnica que carrega páginas apenas quando são efetivamente necessárias.",
      "Estrutura que associa páginas virtuais a frames físicos e guarda metadados."
    ],
    "correct": 1,
    "explanation": "A TLB guarda traduções recentes para acelerar acessos à memória. Um TLB miss não implica automaticamente acesso ao disco: a tabela de páginas pode conter uma entrada válida residente.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M163",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Page fault»?",
    "options": [
      "Partilha de páginas de leitura até que uma escrita exija criar uma cópia privada.",
      "Exceção desencadeada quando uma referência exige intervenção do sistema de memória.",
      "Bloco de dimensão fixa do espaço de endereçamento virtual.",
      "Indicador de que uma página foi alterada e pode precisar de escrita antes da substituição."
    ],
    "correct": 1,
    "explanation": "Um page fault é uma exceção que obriga o sistema a tratar uma referência não satisfeita pela tradução atual. Pode exigir carregar a página do disco, mas também resultar de proteção inválida ou de copy-on-write.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M164",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar memória virtual, como deve ser entendido «Demand paging»?",
    "options": [
      "Partilha de páginas de leitura até que uma escrita exija criar uma cópia privada.",
      "Técnica que carrega páginas apenas quando são efetivamente necessárias.",
      "Cache de traduções recentes de endereços virtuais para físicos.",
      "Bloco de dimensão fixa do espaço de endereçamento virtual."
    ],
    "correct": 1,
    "explanation": "Demand paging só carrega páginas quando são necessárias, reduzindo ocupação inicial de RAM. A primeira referência a uma página ausente pode causar atraso devido à falta de página.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M165",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Page replacement»?",
    "options": [
      "Bloco de dimensão fixa da memória física destinado a receber uma página.",
      "Escolha de uma página para expulsar quando é preciso libertar um frame.",
      "Bloco de dimensão fixa do espaço de endereçamento virtual.",
      "Degradação em que o sistema gasta demasiado tempo em faltas e transferências de páginas."
    ],
    "correct": 1,
    "explanation": "Quando não há frame disponível, o SO escolhe uma página vítima segundo uma política de substituição. Se estiver dirty, pode ser necessário escrevê-la antes de reutilizar o frame.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M166",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Copy-on-write».",
    "options": [
      "Partilha de páginas de leitura até que uma escrita exija criar uma cópia privada.",
      "Abstração que separa os endereços usados pelos processos da organização da RAM física.",
      "Estrutura que associa páginas virtuais a frames físicos e guarda metadados.",
      "Técnica que carrega páginas apenas quando são efetivamente necessárias."
    ],
    "correct": 0,
    "explanation": "Com copy-on-write, páginas iguais podem permanecer partilhadas até uma escrita; nessa altura cria-se uma cópia privada. É comum depois de fork(), evitando copiar tudo antecipadamente.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M167",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "facil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Thrashing»?",
    "options": [
      "Indicador de que uma página foi alterada e pode precisar de escrita antes da substituição.",
      "Conjunto de páginas utilizadas recentemente por um processo numa janela temporal.",
      "Degradação em que o sistema gasta demasiado tempo em faltas e transferências de páginas.",
      "Abstração que separa os endereços usados pelos processos da organização da RAM física."
    ],
    "correct": 2,
    "explanation": "O thrashing surge quando o sistema passa grande parte do tempo a carregar e expulsar páginas, em vez de executar trabalho útil. É frequente quando o working set não cabe na memória disponível.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M168",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Working set»?",
    "options": [
      "Técnica que carrega páginas apenas quando são efetivamente necessárias.",
      "Cache de traduções recentes de endereços virtuais para físicos.",
      "Conjunto de páginas utilizadas recentemente por um processo numa janela temporal.",
      "Bloco de dimensão fixa do espaço de endereçamento virtual."
    ],
    "correct": 2,
    "explanation": "O working set aproxima o conjunto de páginas recentemente referenciadas por um processo. Mantê-lo residente ajuda a diminuir faltas de página; alterações de fase podem modificar esse conjunto.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M169",
    "type": "mcq",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar memória virtual, como deve ser entendido «Bit dirty»?",
    "options": [
      "Indicador de que uma página foi alterada e pode precisar de escrita antes da substituição.",
      "Técnica que carrega páginas apenas quando são efetivamente necessárias.",
      "Degradação em que o sistema gasta demasiado tempo em faltas e transferências de páginas.",
      "Unidade de hardware que traduz endereços virtuais em endereços físicos."
    ],
    "correct": 0,
    "explanation": "Uma página dirty foi modificada desde a última cópia persistida e pode precisar de escrita antes da expulsão. Uma página limpa pode ser descartada sem a mesma operação, se existir cópia recuperável.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "M170",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "facil",
    "priority": false,
    "question": "Qual é a definição adequada de «FIFO de páginas»?",
    "options": [
      "Algoritmo teórico que expulsa a página cujo próximo uso está mais distante no futuro.",
      "Algoritmo que substitui a página há mais tempo residente segundo a fila de chegada.",
      "Substituição que escolhe páginas pertencentes ao mesmo processo.",
      "Algoritmo que escolhe para substituição a página menos recentemente utilizada."
    ],
    "correct": 1,
    "explanation": "FIFO expulsa a página que entrou há mais tempo, sem atender necessariamente à utilização recente. Isso pode afastar páginas importantes e apresentar a anomalia de Belady.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M171",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar algoritmos de gestão de memória, como deve ser entendido «LRU»?",
    "options": [
      "Algoritmo teórico que expulsa a página cujo próximo uso está mais distante no futuro.",
      "Implementação circular de segunda oportunidade para escolher páginas a substituir.",
      "Algoritmo que escolhe para substituição a página menos recentemente utilizada.",
      "Substituição que escolhe páginas pertencentes ao mesmo processo."
    ],
    "correct": 2,
    "explanation": "LRU tenta preservar páginas usadas recentemente e substituir a menos recentemente utilizada. Implementar LRU exato pode ter custos, pelo que existem aproximações por bits de referência.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M172",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Ótimo de Belady»?",
    "options": [
      "Algoritmo de alocação que escolhe o maior bloco livre disponível.",
      "Algoritmo teórico que expulsa a página cujo próximo uso está mais distante no futuro.",
      "Possibilidade de mais frames provocarem mais falhas de página em certos algoritmos como FIFO.",
      "Variante de first fit que retoma a procura a partir da posição anterior."
    ],
    "correct": 1,
    "explanation": "O algoritmo ótimo escolhe a página cujo próximo uso está mais distante no futuro. Serve de limite teórico para comparação, mas um sistema real não conhece perfeitamente as referências futuras.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M173",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Anomalia de Belady».",
    "options": [
      "Possibilidade de mais frames provocarem mais falhas de página em certos algoritmos como FIFO.",
      "Alocador que divide e junta blocos em potências de dois.",
      "Substituição que pode escolher páginas de diferentes processos.",
      "Algoritmo teórico que expulsa a página cujo próximo uso está mais distante no futuro."
    ],
    "correct": 0,
    "explanation": "Em certos padrões de referências, FIFO pode produzir mais faltas de página com quatro frames do que com três. Esse fenómeno é a anomalia de Belady, contrariando a intuição de que mais RAM resolve tudo.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M174",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Second chance»?",
    "options": [
      "Algoritmo teórico que expulsa a página cujo próximo uso está mais distante no futuro.",
      "Algoritmo que escolhe para substituição a página menos recentemente utilizada.",
      "Alocador que divide e junta blocos em potências de dois.",
      "Variação de FIFO que consulta o bit de referência antes de expulsar uma página."
    ],
    "correct": 3,
    "explanation": "Second Chance consulta um bit de referência antes de expulsar a página mais antiga. Se foi usada recentemente, recebe uma oportunidade adicional, ao contrário de FIFO puro.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M175",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "facil",
    "priority": false,
    "question": "Qual é a definição adequada de «Clock»?",
    "options": [
      "Implementação circular de segunda oportunidade para escolher páginas a substituir.",
      "Alocador que divide e junta blocos em potências de dois.",
      "Possibilidade de mais frames provocarem mais falhas de página em certos algoritmos como FIFO.",
      "Substituição que escolhe páginas pertencentes ao mesmo processo."
    ],
    "correct": 0,
    "explanation": "Clock dispõe os frames numa estrutura circular e percorre-os com um ponteiro, consultando bits de referência. É uma implementação eficiente de segunda oportunidade.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M176",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar algoritmos de gestão de memória, como deve ser entendido «Buddy system»?",
    "options": [
      "Possibilidade de mais frames provocarem mais falhas de página em certos algoritmos como FIFO.",
      "Desperdício possível quando um pedido é arredondado para uma potência de dois.",
      "Implementação circular de segunda oportunidade para escolher páginas a substituir.",
      "Alocador que divide e junta blocos em potências de dois."
    ],
    "correct": 3,
    "explanation": "O buddy system divide blocos em potências de dois e pode voltar a juntá-los quando ambos os parceiros estão livres. É um alocador de memória, não um algoritmo de page replacement.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M177",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Worst fit»?",
    "options": [
      "Variação de FIFO que consulta o bit de referência antes de expulsar uma página.",
      "Carregamento antecipado de páginas que se prevê virem a ser utilizadas.",
      "Algoritmo de alocação que escolhe o maior bloco livre disponível.",
      "Desperdício possível quando um pedido é arredondado para uma potência de dois."
    ],
    "correct": 2,
    "explanation": "Worst fit escolhe o maior bloco livre para satisfazer uma alocação. A estratégia procura deixar um resto ainda grande, mas não garante menor fragmentação.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M178",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Next fit».",
    "options": [
      "Algoritmo que escolhe para substituição a página menos recentemente utilizada.",
      "Algoritmo que substitui a página há mais tempo residente segundo a fila de chegada.",
      "Algoritmo de alocação que escolhe o maior bloco livre disponível.",
      "Variante de first fit que retoma a procura a partir da posição anterior."
    ],
    "correct": 3,
    "explanation": "Next fit retoma a procura a partir da posição anterior, em vez de recomeçar sempre no início como first fit. O efeito depende da distribuição dos blocos livres.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M179",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Fragmentação no buddy»?",
    "options": [
      "Algoritmo que escolhe para substituição a página menos recentemente utilizada.",
      "Alocador que divide e junta blocos em potências de dois.",
      "Desperdício possível quando um pedido é arredondado para uma potência de dois.",
      "Substituição que escolhe páginas pertencentes ao mesmo processo."
    ],
    "correct": 2,
    "explanation": "Um pedido de 5 KB num buddy allocator pode consumir um bloco de 8 KB, criando desperdício interno. O arredondamento a potências de dois facilita divisão e reunião.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M180",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "facil",
    "priority": false,
    "question": "Qual é a definição adequada de «Page replacement local»?",
    "options": [
      "Variação de FIFO que consulta o bit de referência antes de expulsar uma página.",
      "Algoritmo teórico que expulsa a página cujo próximo uso está mais distante no futuro.",
      "Desperdício possível quando um pedido é arredondado para uma potência de dois.",
      "Substituição que escolhe páginas pertencentes ao mesmo processo."
    ],
    "correct": 3,
    "explanation": "Na substituição local, a vítima pertence ao conjunto de frames do próprio processo. Isso limita a interferência direta de outros processos, mas pode reduzir flexibilidade global.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M181",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar algoritmos de gestão de memória, como deve ser entendido «Page replacement global»?",
    "options": [
      "Substituição que pode escolher páginas de diferentes processos.",
      "Algoritmo teórico que expulsa a página cujo próximo uso está mais distante no futuro.",
      "Variação de FIFO que consulta o bit de referência antes de expulsar uma página.",
      "Desperdício possível quando um pedido é arredondado para uma potência de dois."
    ],
    "correct": 0,
    "explanation": "Na substituição global, a vítima pode pertencer a outro processo. Permite redistribuir frames dinamicamente, mas o desempenho de um processo pode afetar os restantes.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M182",
    "type": "mcq",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Pré-paginação»?",
    "options": [
      "Alocador que divide e junta blocos em potências de dois.",
      "Carregamento antecipado de páginas que se prevê virem a ser utilizadas.",
      "Algoritmo teórico que expulsa a página cujo próximo uso está mais distante no futuro.",
      "Variante de first fit que retoma a procura a partir da posição anterior."
    ],
    "correct": 1,
    "explanation": "A pré-paginação tenta antecipar páginas que provavelmente serão usadas em breve, reduzindo faltas futuras. Se a previsão for má, provoca leituras e ocupação de memória desnecessárias.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "M183",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "facil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Dispositivo de bloco»?",
    "options": [
      "Técnica de acesso aos registos do dispositivo através do espaço de endereços de memória.",
      "Quantidade de dados transferidos por unidade de tempo.",
      "Dispositivo que transfere unidades endereçáveis de dados, como um disco.",
      "Modelo em que o controlador sinaliza ao CPU que um evento ou operação ocorreu."
    ],
    "correct": 2,
    "explanation": "Dispositivos de bloco oferecem acesso a unidades de dados identificáveis, como setores ou blocos de disco. Não se confundem com fluxos de caracteres ou com a técnica DMA.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M184",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Dispositivo de carácter»?",
    "options": [
      "Operação em que a execução aguarda a conclusão antes de prosseguir no ponto de chamada.",
      "Quantidade de dados transferidos por unidade de tempo.",
      "Dispositivo que comunica um fluxo de caracteres, normalmente sem seek.",
      "Modelo em que o controlador sinaliza ao CPU que um evento ou operação ocorreu."
    ],
    "correct": 2,
    "explanation": "Um dispositivo de carácter disponibiliza normalmente um fluxo sequencial, como um terminal. Em contraste com ficheiros de bloco, pode não suportar posicionamento arbitrário com seek.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M185",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar entradas/saídas, como deve ser entendido «Polling»?",
    "options": [
      "Operação que permite prosseguir e receber indicação da conclusão mais tarde.",
      "Modelo em que o controlador sinaliza ao CPU que um evento ou operação ocorreu.",
      "Técnica de acesso aos registos do dispositivo através do espaço de endereços de memória.",
      "Consulta repetida do estado de um dispositivo para detetar disponibilidade."
    ],
    "correct": 3,
    "explanation": "O polling consulta repetidamente o estado do controlador à espera de um evento. É simples, mas pode desperdiçar CPU, ao contrário da E/S orientada a interrupções.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M186",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «E/S orientada a interrupções»?",
    "options": [
      "Quantidade de dados transferidos por unidade de tempo.",
      "Operação em que a execução aguarda a conclusão antes de prosseguir no ponto de chamada.",
      "Dispositivo que comunica um fluxo de caracteres, normalmente sem seek.",
      "Modelo em que o controlador sinaliza ao CPU que um evento ou operação ocorreu."
    ],
    "correct": 3,
    "explanation": "Em E/S por interrupções, o controlador notifica o CPU quando ocorre um evento, permitindo-lhe realizar outras tarefas durante a espera. A transferência ainda pode exigir participação do processador.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M187",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "dificil",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «DMA em E/S».",
    "options": [
      "Mecanismo para mover dados entre dispositivo e memória com intervenção reduzida do CPU.",
      "Modelo em que o controlador sinaliza ao CPU que um evento ou operação ocorreu.",
      "Técnica de acesso aos registos do dispositivo através do espaço de endereços de memória.",
      "Colocação de trabalhos numa fila para processamento posterior por um dispositivo."
    ],
    "correct": 0,
    "explanation": "No DMA, um controlador transfere blocos entre o dispositivo e a RAM depois de o CPU configurar a operação. O CPU deixa de copiar cada byte, o que é vantajoso para discos e dispositivos rápidos.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M188",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "facil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Buffer»?",
    "options": [
      "Colocação de trabalhos numa fila para processamento posterior por um dispositivo.",
      "Técnica de acesso aos registos do dispositivo através do espaço de endereços de memória.",
      "Área temporária usada para absorver diferenças de ritmo entre produtor e consumidor de dados.",
      "Quantidade de dados transferidos por unidade de tempo."
    ],
    "correct": 2,
    "explanation": "Um buffer retém temporariamente dados quando produtor e consumidor trabalham a ritmos distintos. Pode reduzir esperas e agrupar operações, mas pode precisar de sincronização.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M189",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Spooling»?",
    "options": [
      "Quantidade de dados transferidos por unidade de tempo.",
      "Colocação de trabalhos numa fila para processamento posterior por um dispositivo.",
      "Operação em que a execução aguarda a conclusão antes de prosseguir no ponto de chamada.",
      "Consulta repetida do estado de um dispositivo para detetar disponibilidade."
    ],
    "correct": 1,
    "explanation": "Spooling cria uma fila de trabalhos para um dispositivo partilhado, como a impressora. Não é o mesmo que DMA nem que mapear os registos do dispositivo em memória.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M190",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar entradas/saídas, como deve ser entendido «Device driver de E/S»?",
    "options": [
      "Área temporária usada para absorver diferenças de ritmo entre produtor e consumidor de dados.",
      "Operação que permite prosseguir e receber indicação da conclusão mais tarde.",
      "Quantidade de dados transferidos por unidade de tempo.",
      "Camada de software que apresenta operações uniformes sobre um controlador."
    ],
    "correct": 3,
    "explanation": "O driver conhece os registos e comandos do controlador e fornece operações genéricas ao SO. O hardware do controlador e o software do driver desempenham papéis complementares.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M191",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «E/S síncrona»?",
    "options": [
      "Operação em que a execução aguarda a conclusão antes de prosseguir no ponto de chamada.",
      "Modelo em que o controlador sinaliza ao CPU que um evento ou operação ocorreu.",
      "Dispositivo que comunica um fluxo de caracteres, normalmente sem seek.",
      "Operação que permite prosseguir e receber indicação da conclusão mais tarde."
    ],
    "correct": 0,
    "explanation": "Uma chamada síncrona espera pela conclusão definida pela API antes de devolver o controlo à aplicação. Isso não significa necessariamente busy waiting: o processo pode bloquear e o CPU executar outro.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M192",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "dificil",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «E/S assíncrona».",
    "options": [
      "Evento que informa o sistema de uma mudança de estado de um periférico.",
      "Operação em que a execução aguarda a conclusão antes de prosseguir no ponto de chamada.",
      "Operação que permite prosseguir e receber indicação da conclusão mais tarde.",
      "Camada de software que apresenta operações uniformes sobre um controlador."
    ],
    "correct": 2,
    "explanation": "Numa operação assíncrona, o chamador pode continuar enquanto a E/S decorre e recebe mais tarde indicação de conclusão. Exige tratar estados pendentes e resultados posteriores.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M193",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "facil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Memory-mapped I/O»?",
    "options": [
      "Camada de software que apresenta operações uniformes sobre um controlador.",
      "Modelo em que o controlador sinaliza ao CPU que um evento ou operação ocorreu.",
      "Operação em que a execução aguarda a conclusão antes de prosseguir no ponto de chamada.",
      "Técnica de acesso aos registos do dispositivo através do espaço de endereços de memória."
    ],
    "correct": 3,
    "explanation": "Memory-mapped I/O permite aceder a registos de dispositivos através de endereços do espaço de memória. Não é sinónimo de transferir grandes blocos por DMA.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M194",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a definição adequada de «Interrupção de E/S»?",
    "options": [
      "Quantidade de dados transferidos por unidade de tempo.",
      "Operação que permite prosseguir e receber indicação da conclusão mais tarde.",
      "Evento que informa o sistema de uma mudança de estado de um periférico.",
      "Colocação de trabalhos numa fila para processamento posterior por um dispositivo."
    ],
    "correct": 2,
    "explanation": "Uma interrupção de E/S é um aviso do controlador, por exemplo para indicar conclusão de leitura. O tratamento é feito por rotinas do SO, evitando a necessidade de polling contínuo.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M195",
    "type": "mcq",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar entradas/saídas, como deve ser entendido «Throughput de E/S»?",
    "options": [
      "Quantidade de dados transferidos por unidade de tempo.",
      "Mecanismo para mover dados entre dispositivo e memória com intervenção reduzida do CPU.",
      "Camada de software que apresenta operações uniformes sobre um controlador.",
      "Colocação de trabalhos numa fila para processamento posterior por um dispositivo."
    ],
    "correct": 0,
    "explanation": "Throughput de E/S mede o volume transferido por segundo, como MB/s. Distingue-se da latência de uma operação individual, que mede o tempo até o pedido ser atendido.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "M196",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual é a definição adequada de «Ficheiro»?",
    "options": [
      "Registo de alterações destinado a facilitar a recuperação de consistência após falhas.",
      "Chamada que tenta ler bytes de um descritor para um buffer de memória.",
      "Abstração de dados persistentes identificados por um nome e metadados.",
      "Número usado por um processo para referenciar a sua entrada de ficheiro aberta."
    ],
    "correct": 2,
    "explanation": "Um ficheiro abstrai dados persistentes com nome, conteúdo e metadados. O SO organiza o acesso através de diretórios, permissões e descritores, em vez de expor diretamente os blocos físicos.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M197",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar sistemas de ficheiros, como deve ser entendido «Diretoria»?",
    "options": [
      "Outra entrada de diretoria que referencia o mesmo inode de um ficheiro.",
      "Estrutura que associa nomes a entradas de ficheiros e organiza o espaço de nomes.",
      "Registo de alterações destinado a facilitar a recuperação de consistência após falhas.",
      "Chamada que tenta ler bytes de um descritor para um buffer de memória."
    ],
    "correct": 1,
    "explanation": "Uma diretoria associa nomes a objetos do sistema de ficheiros. Não contém necessariamente os bytes de todos os ficheiros; as referências levam a estruturas de metadados.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M198",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Inode»?",
    "options": [
      "Estrutura Unix que guarda metadados do ficheiro e referências aos blocos de dados.",
      "Identificação de ficheiro a partir da raiz do sistema de ficheiros.",
      "Chamada que tenta ler bytes de um descritor para um buffer de memória.",
      "Chamada que tenta enviar bytes de um buffer para um descritor."
    ],
    "correct": 0,
    "explanation": "Um inode em Unix guarda atributos, permissões e referências aos blocos de conteúdo. O nome fica numa entrada da diretoria, permitindo que vários hard links referenciem o mesmo inode.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M199",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «Caminho absoluto».",
    "options": [
      "Chamada que altera a posição de leitura ou escrita de um ficheiro com seek.",
      "Número usado por um processo para referenciar a sua entrada de ficheiro aberta.",
      "Estrutura que associa nomes a entradas de ficheiros e organiza o espaço de nomes.",
      "Identificação de ficheiro a partir da raiz do sistema de ficheiros."
    ],
    "correct": 3,
    "explanation": "Um caminho absoluto começa na raiz (/), permitindo identificar um objeto independentemente do diretório de trabalho atual. É diferente de um caminho relativo, como ./dados.txt.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M200",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "dificil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «Caminho relativo»?",
    "options": [
      "Chamada que tenta enviar bytes de um buffer para um descritor.",
      "Identificação de ficheiro a partir da raiz do sistema de ficheiros.",
      "Estrutura que associa nomes a entradas de ficheiros e organiza o espaço de nomes.",
      "Identificação de ficheiro interpretada a partir da diretoria de trabalho atual."
    ],
    "correct": 3,
    "explanation": "Um caminho relativo é resolvido a partir do diretório atual ou de uma referência fornecida por certas chamadas. Por exemplo, notas.txt pode apontar para ficheiros distintos após mudar de diretoria.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M201",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual é a definição adequada de «Hard link»?",
    "options": [
      "Chamada que abre um ficheiro e devolve um descritor ou um erro.",
      "Estrutura que associa nomes a entradas de ficheiros e organiza o espaço de nomes.",
      "Ficheiro especial que contém um caminho para outro objeto.",
      "Outra entrada de diretoria que referencia o mesmo inode de um ficheiro."
    ],
    "correct": 3,
    "explanation": "Um hard link acrescenta outro nome ao mesmo inode. Remover o nome original não elimina o conteúdo enquanto subsistirem outras ligações e referências relevantes.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M202",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar sistemas de ficheiros, como deve ser entendido «Symbolic link»?",
    "options": [
      "Identificação de ficheiro a partir da raiz do sistema de ficheiros.",
      "Ficheiro especial que contém um caminho para outro objeto.",
      "Chamada que tenta ler bytes de um descritor para um buffer de memória.",
      "Outra entrada de diretoria que referencia o mesmo inode de um ficheiro."
    ],
    "correct": 1,
    "explanation": "Um symbolic link guarda um caminho para outro objeto; se o destino desaparecer, pode ficar pendente. Diferentemente do hard link, não cria mais uma entrada diretamente para o mesmo inode.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M203",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Descritor de ficheiro aberto»?",
    "options": [
      "Ficheiro especial que contém um caminho para outro objeto.",
      "Chamada que abre um ficheiro e devolve um descritor ou um erro.",
      "Número usado por um processo para referenciar a sua entrada de ficheiro aberta.",
      "Chamada que altera a posição de leitura ou escrita de um ficheiro com seek."
    ],
    "correct": 2,
    "explanation": "open() atribui ao processo um descritor inteiro para a entrada aberta. Essa referência também pode ser usada por read(), write(), lseek() e close(), conforme o objeto e permissões.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M204",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Seleciona a explicação correta para o conceito «open()».",
    "options": [
      "Chamada que altera a posição de leitura ou escrita de um ficheiro com seek.",
      "Chamada que abre um ficheiro e devolve um descritor ou um erro.",
      "Identificação de ficheiro a partir da raiz do sistema de ficheiros.",
      "Outra entrada de diretoria que referencia o mesmo inode de um ficheiro."
    ],
    "correct": 1,
    "explanation": "open() pode devolver um descritor válido ou -1 em erro. As flags indicam o modo de acesso e opções como criação ou truncagem; O_TRUNC exige cuidado quando há sincronização com escritores.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M205",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "dificil",
    "priority": true,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «read()»?",
    "options": [
      "Estrutura que associa nomes a entradas de ficheiros e organiza o espaço de nomes.",
      "Chamada que tenta ler bytes de um descritor para um buffer de memória.",
      "Identificação de ficheiro interpretada a partir da diretoria de trabalho atual.",
      "Chamada que altera a posição de leitura ou escrita de um ficheiro com seek."
    ],
    "correct": 1,
    "explanation": "read() tenta copiar bytes do descritor para um buffer, devolvendo o total efetivamente lido. Pode ler menos do que o pedido, chegar a EOF ou falhar, exigindo tratamento explícito.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M206",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "facil",
    "priority": true,
    "question": "Qual é a definição adequada de «write()»?",
    "options": [
      "Chamada que tenta enviar bytes de um buffer para um descritor.",
      "Identificação de ficheiro a partir da raiz do sistema de ficheiros.",
      "Registo de alterações destinado a facilitar a recuperação de consistência após falhas.",
      "Identificação de ficheiro interpretada a partir da diretoria de trabalho atual."
    ],
    "correct": 0,
    "explanation": "write() tenta enviar bytes de um buffer para o objeto indicado pelo descritor. Uma escrita parcial é possível, pelo que nem sempre uma chamada garante transferir todos os bytes pedidos.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M207",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Ao estudar sistemas de ficheiros, como deve ser entendido «lseek()»?",
    "options": [
      "Chamada que altera a posição de leitura ou escrita de um ficheiro com seek.",
      "Número usado por um processo para referenciar a sua entrada de ficheiro aberta.",
      "Identificação de ficheiro interpretada a partir da diretoria de trabalho atual.",
      "Estrutura Unix que guarda metadados do ficheiro e referências aos blocos de dados."
    ],
    "correct": 0,
    "explanation": "lseek() altera a posição de leitura/escrita na descrição de ficheiro aberta quando o objeto permite posicionamento. Não se aplica da mesma forma a pipes e a outros fluxos não posicionáveis.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M208",
    "type": "mcq",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual das seguintes descrições corresponde a «Journaling»?",
    "options": [
      "Registo de alterações destinado a facilitar a recuperação de consistência após falhas.",
      "Chamada que altera a posição de leitura ou escrita de um ficheiro com seek.",
      "Chamada que tenta enviar bytes de um buffer para um descritor.",
      "Abstração de dados persistentes identificados por um nome e metadados."
    ],
    "correct": 0,
    "explanation": "Journaling regista operações relevantes para recuperar a consistência após falha do sistema. Não substitui backups e não garante necessariamente persistência de todos os dados de utilizador sem outras medidas.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "M209",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «flock()»?",
    "options": [
      "Chamada Linux para aplicar e libertar trincos advisory em ficheiros.",
      "Descritor que no filho referencia a mesma descrição de ficheiro aberta herdada do pai.",
      "Pedido de trinco partilhado que permite vários leitores simultâneos.",
      "Trinco que deve abranger toda a atualização para impedir leituras parciais."
    ],
    "correct": 0,
    "explanation": "flock() aplica trincos advisory a ficheiros, usados cooperativamente por leitores e escritores. Se um processo ignorar os trincos, o mecanismo por si só não impede todos os acessos.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M210",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «LOCK_SH»?",
    "options": [
      "Trinco que deve abranger toda a atualização para impedir leituras parciais.",
      "Erro que indica que uma operação não bloqueante teria de aguardar.",
      "Pedido de trinco partilhado que permite vários leitores simultâneos.",
      "Sequência de acesso protegido que obtém o trinco antes de ler o ficheiro."
    ],
    "correct": 2,
    "explanation": "LOCK_SH permite que vários leitores detenham trincos compatíveis. É incompatível com um LOCK_EX mantido pelo escritor sobre o mesmo objeto protegido.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M211",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar trincos de ficheiros, como deve ser entendido «LOCK_EX»?",
    "options": [
      "Descritor que no filho referencia a mesma descrição de ficheiro aberta herdada do pai.",
      "Tentativa de obter exclusividade imediatamente, falhando se houver trincos incompatíveis.",
      "Pedido de trinco exclusivo que impede outros trincos incompatíveis.",
      "Chamada Linux para aplicar e libertar trincos advisory em ficheiros."
    ],
    "correct": 2,
    "explanation": "LOCK_EX pede exclusividade para a operação crítica de escrita. Com todos os participantes a respeitarem flock(), leitores com LOCK_SH não se sobrepõem à escrita exclusiva.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M212",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «LOCK_UN»?",
    "options": [
      "Descritor que no filho referencia a mesma descrição de ficheiro aberta herdada do pai.",
      "Pedido que liberta um trinco anteriormente adquirido.",
      "Erro de desenho que pode truncar dados antes da aquisição do trinco exclusivo.",
      "Pedido de trinco exclusivo que impede outros trincos incompatíveis."
    ],
    "correct": 1,
    "explanation": "LOCK_UN liberta um trinco adquirido anteriormente. A libertação deve ocorrer em todos os caminhos de saída apropriados para não prolongar a espera de outros processos.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M213",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «LOCK_NB».",
    "options": [
      "Modificador que solicita tentativa sem ficar à espera do trinco.",
      "Mecanismo cooperativo que só protege os acessos de programas que respeitam os trincos.",
      "Pedido de trinco exclusivo que impede outros trincos incompatíveis.",
      "Descritor que no filho referencia a mesma descrição de ficheiro aberta herdada do pai."
    ],
    "correct": 0,
    "explanation": "LOCK_NB pede que a aquisição falhe imediatamente se o trinco não estiver disponível, em vez de aguardar. Permite ao programa registar contendas ou tentar outra operação.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M214",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «EWOULDBLOCK»?",
    "options": [
      "Descritor que no filho referencia a mesma descrição de ficheiro aberta herdada do pai.",
      "Erro que indica que uma operação não bloqueante teria de aguardar.",
      "Trinco que deve abranger toda a atualização para impedir leituras parciais.",
      "Pedido de trinco partilhado que permite vários leitores simultâneos."
    ],
    "correct": 1,
    "explanation": "EWOULDBLOCK indica que um pedido não bloqueante teria de esperar por um recurso incompatível. Pode-se escolher voltar a tentar ou efetuar depois uma aquisição bloqueante.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M215",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Trinco advisory»?",
    "options": [
      "Pedido que liberta um trinco anteriormente adquirido.",
      "Chamada Linux para aplicar e libertar trincos advisory em ficheiros.",
      "Mecanismo cooperativo que só protege os acessos de programas que respeitam os trincos.",
      "Tentativa de obter exclusividade imediatamente, falhando se houver trincos incompatíveis."
    ],
    "correct": 2,
    "explanation": "Trincos advisory só funcionam se leitores e escritores respeitarem o mesmo protocolo. Não garantem proteção contra programas que abram e modifiquem o ficheiro sem pedir lock.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M216",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Ao estudar trincos de ficheiros, como deve ser entendido «Trinco exclusivo de escrita»?",
    "options": [
      "Trinco que permite verificações concorrentes, mas espera por escritores exclusivos.",
      "Trinco que deve abranger toda a atualização para impedir leituras parciais.",
      "Descritor que no filho referencia a mesma descrição de ficheiro aberta herdada do pai.",
      "Pedido de trinco partilhado que permite vários leitores simultâneos."
    ],
    "correct": 1,
    "explanation": "O escritor deve manter LOCK_EX durante toda a atualização, para que o leitor não veja conteúdo parcialmente modificado. Libertar o trinco a meio da escrita rompe a coerência esperada.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M217",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual das seguintes descrições corresponde a «Trinco partilhado de leitura»?",
    "options": [
      "Trinco que permite verificações concorrentes, mas espera por escritores exclusivos.",
      "Mecanismo cooperativo que só protege os acessos de programas que respeitam os trincos.",
      "Chamada Linux para aplicar e libertar trincos advisory em ficheiros.",
      "Erro que indica que uma operação não bloqueante teria de aguardar."
    ],
    "correct": 0,
    "explanation": "O leitor obtém LOCK_SH antes de verificar o conteúdo e mantém-no até terminar. Assim, pode coexistir com outros leitores, mas não com um escritor que detenha LOCK_EX.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M218",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Seleciona a explicação correta para o conceito «Ordem open-lock-read-unlock-close».",
    "options": [
      "Sequência de acesso protegido que obtém o trinco antes de ler o ficheiro.",
      "Descritor que no filho referencia a mesma descrição de ficheiro aberta herdada do pai.",
      "Pedido de trinco partilhado que permite vários leitores simultâneos.",
      "Trinco que permite verificações concorrentes, mas espera por escritores exclusivos."
    ],
    "correct": 0,
    "explanation": "Na sequência segura, o ficheiro é aberto, depois obtém-se o trinco, faz-se a leitura e finalmente libertam-se os recursos. Obter o lock depois de ler não protege a leitura que já ocorreu.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M219",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "facil",
    "priority": false,
    "question": "No contexto de Sistemas Operativos, qual das afirmações descreve corretamente «O_TRUNC antes de LOCK_EX»?",
    "options": [
      "Chamada Linux para aplicar e libertar trincos advisory em ficheiros.",
      "Trinco que permite verificações concorrentes, mas espera por escritores exclusivos.",
      "Sequência de acesso protegido que obtém o trinco antes de ler o ficheiro.",
      "Erro de desenho que pode truncar dados antes da aquisição do trinco exclusivo."
    ],
    "correct": 3,
    "explanation": "Abrir um ficheiro com O_TRUNC pode esvaziá-lo imediatamente, antes de se conseguir LOCK_EX. Isso permite a leitores observarem ficheiro truncado; a truncagem deve ocorrer após aquisição do lock.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "M220",
    "type": "mcq",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a definição adequada de «Descritor herdado após fork»?",
    "options": [
      "Pedido de trinco exclusivo que impede outros trincos incompatíveis.",
      "Descritor que no filho referencia a mesma descrição de ficheiro aberta herdada do pai.",
      "Chamada Linux para aplicar e libertar trincos advisory em ficheiros.",
      "Trinco que permite verificações concorrentes, mas espera por escritores exclusivos."
    ],
    "correct": 1,
    "explanation": "Depois de fork(), os descritores herdados apontam normalmente para a mesma open file description, partilhando offset e certos estados. Se threads precisarem de posições independentes, podem abrir o ficheiro separadamente.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "V001",
    "type": "tf",
    "topic": "MONITORES",
    "difficulty": "dificil",
    "priority": false,
    "question": "No problema do barbeiro adormecido, um barbeiro pode dormir quando não há clientes e ser acordado quando chega um cliente.",
    "correct": "V",
    "explanation": "Verdadeiro. O problema modela um prestador de serviço e clientes que aguardam num número limitado de cadeiras. É necessário sincronizar as chegadas com a disponibilidade do barbeiro, evitando a perda de pedidos e acessos simultâneos incorretos ao estado da sala de espera.",
    "solution": "Verdadeiro. O problema modela um prestador de serviço e clientes que aguardam num número limitado de cadeiras. É necessário sincronizar as chegadas com a disponibilidade do barbeiro, evitando a perda de pedidos e acessos simultâneos incorretos ao estado da sala de espera.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "08 — Monitores"
  },
  {
    "id": "V002",
    "type": "tf",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "Num monitor, duas threads podem executar simultaneamente procedimentos protegidos do mesmo monitor sem qualquer mecanismo adicional de exclusão mútua.",
    "correct": "F",
    "explanation": "Falso. Um monitor encapsula estado partilhado e garante exclusão mútua na execução dos seus procedimentos protegidos: tipicamente só uma thread está ativa no monitor de cada vez. As variáveis de condição permitem libertar temporariamente o monitor enquanto se espera.",
    "solution": "Falso. Um monitor encapsula estado partilhado e garante exclusão mútua na execução dos seus procedimentos protegidos: tipicamente só uma thread está ativa no monitor de cada vez. As variáveis de condição permitem libertar temporariamente o monitor enquanto se espera.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "08 — Monitores"
  },
  {
    "id": "V003",
    "type": "tf",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Um sistema pode acrescentar certas funcionalidades ao núcleo através de módulos carregáveis, sem recompilar todo o kernel.",
    "correct": "V",
    "explanation": "Verdadeiro. Os módulos do kernel permitem incorporar funcionalidades, por exemplo controladores, no núcleo já em execução. Como estes módulos executam com privilégios elevados, um erro pode comprometer a estabilidade de todo o sistema.",
    "solution": "Verdadeiro. Os módulos do kernel permitem incorporar funcionalidades, por exemplo controladores, no núcleo já em execução. Como estes módulos executam com privilégios elevados, um erro pode comprometer a estabilidade de todo o sistema.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "V004",
    "type": "tf",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "dificil",
    "priority": false,
    "question": "Quando perror() é chamada num programa C, ela inicia a execução da função main() e define o código de saída do programa.",
    "correct": "F",
    "explanation": "Falso. main() é o ponto de entrada convencional de um programa C. perror() escreve uma mensagem de diagnóstico associada ao valor atual de errno; não inicia main() nem define automaticamente o código de saída.",
    "solution": "Falso. main() é o ponto de entrada convencional de um programa C. perror() escreve uma mensagem de diagnóstico associada ao valor atual de errno; não inicia main() nem define automaticamente o código de saída.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "V005",
    "type": "tf",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Em C, terminar main() com return 0 indica convencionalmente ao sistema operativo que o programa terminou com sucesso.",
    "correct": "V",
    "explanation": "Verdadeiro. O valor devolvido por main() é usado como estado de terminação. Zero indica normalmente sucesso; valores diferentes de zero podem sinalizar falhas. Um processo pai pode consultar esse estado com mecanismos como waitpid().",
    "solution": "Verdadeiro. O valor devolvido por main() é usado como estado de terminação. Zero indica normalmente sucesso; valores diferentes de zero podem sinalizar falhas. Um processo pai pode consultar esse estado com mecanismos como waitpid().",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "V006",
    "type": "tf",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Uma operação sobre uma variável partilhada é atómica apenas porque está escrita numa única linha de código C.",
    "correct": "F",
    "explanation": "Falso. Uma expressão simples pode ser traduzida em várias instruções de leitura, cálculo e escrita. Se duas threads executarem uma atualização sem sincronização, podem perder alterações. A atomicidade requer garantias adequadas da operação ou mecanismos de sincronização.",
    "solution": "Falso. Uma expressão simples pode ser traduzida em várias instruções de leitura, cálculo e escrita. Se duas threads executarem uma atualização sem sincronização, podem perder alterações. A atomicidade requer garantias adequadas da operação ou mecanismos de sincronização.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "06 — Concorrência"
  },
  {
    "id": "V007",
    "type": "tf",
    "topic": "PROCESSOS",
    "difficulty": "dificil",
    "priority": false,
    "question": "O sistema operativo precisa de guardar o estado de execução de um processo para o poder suspender e retomar posteriormente.",
    "correct": "V",
    "explanation": "Verdadeiro. O PCB reúne informações como estado, identificador e contexto de execução, incluindo dados necessários à mudança de contexto. Assim, o escalonador pode interromper um processo e retomá-lo mantendo a sua continuidade lógica.",
    "solution": "Verdadeiro. O PCB reúne informações como estado, identificador e contexto de execução, incluindo dados necessários à mudança de contexto. Assim, o escalonador pode interromper um processo e retomá-lo mantendo a sua continuidade lógica.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "04 — Processos"
  },
  {
    "id": "V008",
    "type": "tf",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Num sistema de E/S orientado a interrupções, o processador tem de verificar continuamente o estado do dispositivo num ciclo de espera ativa.",
    "correct": "F",
    "explanation": "Falso. Essa técnica é a E/S programada por polling. Na E/S por interrupções, o dispositivo ou controlador sinaliza um evento quando necessita de atenção; o CPU pode executar outras tarefas enquanto aguarda, embora exista um custo de tratamento da interrupção.",
    "solution": "Falso. Essa técnica é a E/S programada por polling. Na E/S por interrupções, o dispositivo ou controlador sinaliza um evento quando necessita de atenção; o CPU pode executar outras tarefas enquanto aguarda, embora exista um custo de tratamento da interrupção.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "V009",
    "type": "tf",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "O ciclo básico de uma instrução no processador inclui a sua busca, descodificação e execução.",
    "correct": "V",
    "explanation": "Verdadeiro. O processador obtém a instrução indicada pelo contador de programa, interpreta a operação e executa-a. Interrupções e exceções podem alterar o fluxo normal, transferindo o controlo para uma rotina apropriada.",
    "solution": "Verdadeiro. O processador obtém a instrução indicada pelo contador de programa, interpreta a operação e executa-a. Interrupções e exceções podem alterar o fluxo normal, transferindo o controlo para uma rotina apropriada.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "V010",
    "type": "tf",
    "topic": "THREADS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Duas threads do mesmo processo executam necessariamente ao mesmo tempo em CPUs diferentes, mesmo num computador com apenas um núcleo.",
    "correct": "F",
    "explanation": "Falso. Concorrência não implica paralelismo real. Num único núcleo, o escalonador pode alternar rapidamente entre threads, criando interleaving; para executar instruções simultaneamente é necessário haver recursos de processamento disponíveis.",
    "solution": "Falso. Concorrência não implica paralelismo real. Num único núcleo, o escalonador pode alternar rapidamente entre threads, criando interleaving; para executar instruções simultaneamente é necessário haver recursos de processamento disponíveis.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05 — Threads"
  },
  {
    "id": "V011",
    "type": "tf",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Uma chamada read() pode devolver menos bytes do que os pedidos, mesmo sem indicar um erro.",
    "correct": "V",
    "explanation": "Verdadeiro. read() devolve o número de bytes efetivamente lidos, zero no fim de ficheiro e -1 em erro. Em programas robustos, a leitura de um número exato de bytes pode exigir várias chamadas, especialmente em pipes ou outros descritores.",
    "solution": "Verdadeiro. read() devolve o número de bytes efetivamente lidos, zero no fim de ficheiro e -1 em erro. Em programas robustos, a leitura de um número exato de bytes pode exigir várias chamadas, especialmente em pipes ou outros descritores.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "V012",
    "type": "tf",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Com demand paging, todas as páginas de um processo são obrigatoriamente carregadas para a RAM antes de começar a sua execução.",
    "correct": "F",
    "explanation": "Falso. A paginação a pedido carrega páginas quando passam a ser necessárias, frequentemente após uma falta de página. Isso evita ocupar memória com páginas nunca utilizadas, embora a primeira referência a uma página ausente possa provocar atraso.",
    "solution": "Falso. A paginação a pedido carrega páginas quando passam a ser necessárias, frequentemente após uma falta de página. Isso evita ocupar memória com páginas nunca utilizadas, embora a primeira referência a uma página ausente possa provocar atraso.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "V013",
    "type": "tf",
    "topic": "MONITORES",
    "difficulty": "dificil",
    "priority": false,
    "question": "Ao usar variáveis de condição num monitor, verificar a condição num ciclo while ajuda a evitar erros causados por sinais perdidos ou alterações do estado antes de a thread retomar.",
    "correct": "V",
    "explanation": "Verdadeiro. Um notify/signal não fica guardado quando ninguém está à espera; a condição real deve estar representada em variáveis de estado. Ao acordar, a thread volta a testar o predicado, pois o estado pode entretanto ter mudado.",
    "solution": "Verdadeiro. Um notify/signal não fica guardado quando ninguém está à espera; a condição real deve estar representada em variáveis de estado. Ao acordar, a thread volta a testar o predicado, pois o estado pode entretanto ter mudado.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "08 — Monitores"
  },
  {
    "id": "V014",
    "type": "tf",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Num sistema de arquitetura aberta, todos os serviços são obrigatoriamente executados dentro de um microkernel mínimo.",
    "correct": "F",
    "explanation": "Falso. Um sistema aberto privilegia interfaces e padrões que favorecem interoperabilidade e portabilidade. Um microkernel é uma opção de arquitetura que mantém no núcleo mecanismos essenciais e desloca outros serviços para espaço de utilizador.",
    "solution": "Falso. Um sistema aberto privilegia interfaces e padrões que favorecem interoperabilidade e portabilidade. Um microkernel é uma opção de arquitetura que mantém no núcleo mecanismos essenciais e desloca outros serviços para espaço de utilizador.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "V015",
    "type": "tf",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Um controlador eletrónico dedicado de um equipamento pode utilizar um sistema operativo embebido para realizar funções específicas.",
    "correct": "V",
    "explanation": "Verdadeiro. Um sistema embebido integra computação num dispositivo com objetivos definidos, como controlo ou monitorização. Pode ter restrições de memória, energia e tempo de resposta diferentes das de um computador de uso geral.",
    "solution": "Verdadeiro. Um sistema embebido integra computação num dispositivo com objetivos definidos, como controlo ou monitorização. Pode ter restrições de memória, energia e tempo de resposta diferentes das de um computador de uso geral.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "V016",
    "type": "tf",
    "topic": "PROCESSOS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Quando um processo está bloqueado à espera de uma operação de E/S, ele continua a utilizar continuamente o CPU até a operação terminar.",
    "correct": "F",
    "explanation": "Falso. O processo bloqueado aguarda a conclusão de um evento e não está elegível para executar enquanto essa condição persistir. O escalonador pode atribuir o CPU a outros processos prontos, melhorando a utilização do sistema.",
    "solution": "Falso. O processo bloqueado aguarda a conclusão de um evento e não está elegível para executar enquanto essa condição persistir. O escalonador pode atribuir o CPU a outros processos prontos, melhorando a utilização do sistema.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "04 — Processos"
  },
  {
    "id": "V017",
    "type": "tf",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Uma biblioteca de sistema pode disponibilizar funções que facilitam a utilização de serviços do sistema operativo pelas aplicações.",
    "correct": "V",
    "explanation": "Verdadeiro. Bibliotecas como a biblioteca C expõem interfaces convenientes para operações sobre ficheiros, processos e memória. Algumas funções fazem chamadas ao sistema; outras realizam trabalho inteiramente no espaço de utilizador.",
    "solution": "Verdadeiro. Bibliotecas como a biblioteca C expõem interfaces convenientes para operações sobre ficheiros, processos e memória. Algumas funções fazem chamadas ao sistema; outras realizam trabalho inteiramente no espaço de utilizador.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "V018",
    "type": "tf",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "A propriedade de progresso na solução da secção crítica significa que a escolha de quem entra pode ser adiada indefinidamente, mesmo quando a secção está livre.",
    "correct": "F",
    "explanation": "Falso. O progresso exige que, havendo processos interessados e estando a secção crítica livre, a decisão de entrada não seja adiada sem motivo indefinidamente. É distinta da exclusão mútua e da espera limitada.",
    "solution": "Falso. O progresso exige que, havendo processos interessados e estando a secção crítica livre, a decisão de entrada não seja adiada sem motivo indefinidamente. É distinta da exclusão mútua e da espera limitada.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "06 — Concorrência"
  },
  {
    "id": "V019",
    "type": "tf",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Na substituição local de páginas, um processo escolhe para substituição páginas atribuídas ao seu próprio conjunto de frames.",
    "correct": "V",
    "explanation": "Verdadeiro. A política local limita as vítimas às páginas do processo, ao contrário da substituição global, que pode retirar frames de outros processos. A escolha afeta a previsibilidade do desempenho e a distribuição da memória.",
    "solution": "Verdadeiro. A política local limita as vítimas às páginas do processo, ao contrário da substituição global, que pode retirar frames de outros processos. A escolha afeta a previsibilidade do desempenho e a distribuição da memória.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "V020",
    "type": "tf",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "As threads de um mesmo processo partilham necessariamente a mesma pilha, porque partilham o espaço de endereçamento.",
    "correct": "F",
    "explanation": "Falso. As threads partilham o espaço de endereçamento e recursos do processo, mas cada uma tem normalmente a sua própria pilha, contador de programa e registos. Essa separação permite chamadas de funções independentes durante execuções concorrentes.",
    "solution": "Falso. As threads partilham o espaço de endereçamento e recursos do processo, mas cada uma tem normalmente a sua própria pilha, contador de programa e registos. Essa separação permite chamadas de funções independentes durante execuções concorrentes.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05 — Threads"
  },
  {
    "id": "V021",
    "type": "tf",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Um LOCK_EX obtido com flock() impede que outro processo obtenha simultaneamente um LOCK_SH incompatível sobre o mesmo ficheiro.",
    "correct": "V",
    "explanation": "Verdadeiro. O LOCK_EX representa um trinco exclusivo e o LOCK_SH permite partilha entre leitores. Estes trincos são advisory em Linux: a proteção depende de os processos participantes respeitarem o protocolo de sincronização.",
    "solution": "Verdadeiro. O LOCK_EX representa um trinco exclusivo e o LOCK_SH permite partilha entre leitores. Estes trincos são advisory em Linux: a proteção depende de os processos participantes respeitarem o protocolo de sincronização.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "V022",
    "type": "tf",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "dificil",
    "priority": false,
    "question": "Em Unix/Linux, um descritor de ficheiro identifica diretamente um nome de ficheiro e nunca pode referir um pipe ou socket.",
    "correct": "F",
    "explanation": "Falso. O descritor é um pequeno inteiro usado pelo processo para aceder a uma entrada da sua tabela de descritores. Pode referir ficheiros regulares, pipes, sockets e outros objetos de E/S, não apenas caminhos no sistema de ficheiros.",
    "solution": "Falso. O descritor é um pequeno inteiro usado pelo processo para aceder a uma entrada da sua tabela de descritores. Pode referir ficheiros regulares, pipes, sockets e outros objetos de E/S, não apenas caminhos no sistema de ficheiros.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "V023",
    "type": "tf",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Em Linux, flock() pode ser usado para coordenar leitores e escritores através de trincos advisory sobre ficheiros.",
    "correct": "V",
    "explanation": "Verdadeiro. Um leitor pode pedir LOCK_SH e um escritor LOCK_EX, evitando leituras enquanto há escrita exclusiva quando todos respeitam o protocolo. LOCK_UN liberta o trinco; sem cooperação dos processos, o mecanismo não garante proteção universal.",
    "solution": "Verdadeiro. Um leitor pode pedir LOCK_SH e um escritor LOCK_EX, evitando leituras enquanto há escrita exclusiva quando todos respeitam o protocolo. LOCK_UN liberta o trinco; sem cooperação dos processos, o mecanismo não garante proteção universal.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "V024",
    "type": "tf",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Se uma tarefa ficar indefinidamente sem CPU porque outras são continuamente favorecidas, isso é um exemplo de atomicidade.",
    "correct": "F",
    "explanation": "Falso. Trata-se de starvation, ou fome: a tarefa pode continuar pronta, mas não recebe recursos suficientes para progredir. Atomicidade significa que uma operação é observada como indivisível relativamente a outras operações concorrentes.",
    "solution": "Falso. Trata-se de starvation, ou fome: a tarefa pode continuar pronta, mas não recebe recursos suficientes para progredir. Atomicidade significa que uma operação é observada como indivisível relativamente a outras operações concorrentes.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "06 — Concorrência"
  },
  {
    "id": "V025",
    "type": "tf",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "dificil",
    "priority": true,
    "question": "Um semáforo binário pode ser usado para controlar o acesso a um recurso com capacidade unitária.",
    "correct": "V",
    "explanation": "Verdadeiro. O semáforo binário trabalha normalmente com os estados 0 e 1, e operações de espera/sinalização coordenam as tarefas. A correção exige utilizar essas operações na ordem certa e respeitar o protocolo de acesso ao recurso.",
    "solution": "Verdadeiro. O semáforo binário trabalha normalmente com os estados 0 e 1, e operações de espera/sinalização coordenam as tarefas. A correção exige utilizar essas operações na ordem certa e respeitar o protocolo de acesso ao recurso.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "07 — Sincronização"
  },
  {
    "id": "V026",
    "type": "tf",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Um dispositivo de bloco transfere dados exclusivamente carácter a carácter e não pode endereçar blocos de armazenamento.",
    "correct": "F",
    "explanation": "Falso. Um dispositivo de bloco, como um disco, permite aceder a blocos de dados e costuma suportar acessos posicionados. Dispositivos de carácter fornecem tipicamente fluxos sequenciais. O DMA é uma técnica de transferência, não uma definição de dispositivo de bloco.",
    "solution": "Falso. Um dispositivo de bloco, como um disco, permite aceder a blocos de dados e costuma suportar acessos posicionados. Dispositivos de carácter fornecem tipicamente fluxos sequenciais. O DMA é uma técnica de transferência, não uma definição de dispositivo de bloco.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "V027",
    "type": "tf",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "pthread_join() permite que uma thread aguarde a terminação de outra thread juntável.",
    "correct": "V",
    "explanation": "Verdadeiro. A chamada sincroniza a thread que espera com o fim de uma thread joinable e pode recolher o valor devolvido. É útil para garantir que os resultados produzidos pelas threads estão disponíveis antes de o programa terminar.",
    "solution": "Verdadeiro. A chamada sincroniza a thread que espera com o fim de uma thread joinable e pode recolher o valor devolvido. É útil para garantir que os resultados produzidos pelas threads estão disponíveis antes de o programa terminar.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05 — Threads"
  },
  {
    "id": "V028",
    "type": "tf",
    "topic": "CONCORRÊNCIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Se duas threads executarem incrementos sobre um contador comum, test-and-set garante automaticamente que não haverá corridas mesmo que o contador seja incrementado fora da secção crítica.",
    "correct": "F",
    "explanation": "Falso. Test-and-set é uma instrução atómica que pode ser usada para construir um lock, mas a proteção só existe se todas as operações concorrentes relevantes ocorrerem na região protegida. Um incremento fora do lock continua sujeito a perda de atualizações.",
    "solution": "Falso. Test-and-set é uma instrução atómica que pode ser usada para construir um lock, mas a proteção só existe se todas as operações concorrentes relevantes ocorrerem na região protegida. Um incremento fora do lock continua sujeito a perda de atualizações.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "06 — Concorrência"
  },
  {
    "id": "V029",
    "type": "tf",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Na paginação, uma página virtual pode ser colocada num frame físico com dimensão correspondente, mesmo que não seja contíguo aos frames das outras páginas do processo.",
    "correct": "V",
    "explanation": "Verdadeiro. A memória virtual é dividida em páginas e a memória física em frames de tamanho fixo. A tabela de páginas permite associá-los, dispensando que todo o processo ocupe uma área física contínua.",
    "solution": "Verdadeiro. A memória virtual é dividida em páginas e a memória física em frames de tamanho fixo. A tabela de páginas permite associá-los, dispensando que todo o processo ocupe uma área física contínua.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "V030",
    "type": "tf",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Em C/POSIX, o compilador gcc devolve um valor ssize_t com o número de bytes lidos por read().",
    "correct": "F",
    "explanation": "Falso. gcc compila e liga programas; não executa read() em nome do código. É a chamada read() que devolve um valor do tipo ssize_t: positivo para bytes lidos, zero para fim de ficheiro e -1 para erro.",
    "solution": "Falso. gcc compila e liga programas; não executa read() em nome do código. É a chamada read() que devolve um valor do tipo ssize_t: positivo para bytes lidos, zero para fim de ficheiro e -1 para erro.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "V031",
    "type": "tf",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "Uma tabela de páginas pode conter informação sobre o frame físico correspondente e os atributos de proteção de cada página virtual.",
    "correct": "V",
    "explanation": "Verdadeiro. A tradução de endereços usa entradas da tabela de páginas para encontrar o frame e verificar permissões. Bits adicionais podem indicar presença, modificação ou utilização, conforme a arquitetura.",
    "solution": "Verdadeiro. A tradução de endereços usa entradas da tabela de páginas para encontrar o frame e verificar permissões. Bits adicionais podem indicar presença, modificação ou utilização, conforme a arquitetura.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "V032",
    "type": "tf",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Colocar #include <stdio.h> num ficheiro C faz executar automaticamente printf() sempre que o programa inicia.",
    "correct": "F",
    "explanation": "Falso. Um cabeçalho declara tipos, constantes e funções, permitindo ao compilador verificar utilizações. Incluir stdio.h não executa printf(); a função só é chamada se aparecer numa instrução executada.",
    "solution": "Falso. Um cabeçalho declara tipos, constantes e funções, permitindo ao compilador verificar utilizações. Incluir stdio.h não executa printf(); a função só é chamada se aparecer numa instrução executada.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "V033",
    "type": "tf",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Para ler um ficheiro de forma coerente com um escritor que também usa flock(), um leitor deve obter LOCK_SH antes de iniciar as leituras e libertá-lo depois.",
    "correct": "V",
    "explanation": "Verdadeiro. A sequência open → LOCK_SH → read → LOCK_UN → close impede a sobreposição com um LOCK_EX mantido pelo escritor cooperante. Obter o lock só depois de ler não protege a operação que já ocorreu.",
    "solution": "Verdadeiro. A sequência open → LOCK_SH → read → LOCK_UN → close impede a sobreposição com um LOCK_EX mantido pelo escritor cooperante. Obter o lock só depois de ler não protege a operação que já ocorreu.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "V034",
    "type": "tf",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "O algoritmo Clock escolhe sempre para substituição a página que entrou há mais tempo, sem consultar qualquer bit de referência.",
    "correct": "F",
    "explanation": "Falso. O Clock percorre os frames circularmente e utiliza normalmente um bit de referência para dar uma segunda oportunidade às páginas usadas recentemente. A política FIFO simples é que remove a página mais antiga sem essa verificação.",
    "solution": "Falso. O Clock percorre os frames circularmente e utiliza normalmente um bit de referência para dar uma segunda oportunidade às páginas usadas recentemente. A política FIFO simples é que remove a página mais antiga sem essa verificação.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "V035",
    "type": "tf",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Um link simbólico pode apontar para um caminho que já não existe, ficando o link presente mas sem destino válido.",
    "correct": "V",
    "explanation": "Verdadeiro. Um symbolic link contém um caminho para outro objeto; se esse destino for removido, o link pode ficar pendente. Um hard link, pelo contrário, referencia o mesmo inode e mantém o objeto acessível enquanto existir pelo menos uma ligação.",
    "solution": "Verdadeiro. Um symbolic link contém um caminho para outro objeto; se esse destino for removido, o link pode ficar pendente. Um hard link, pelo contrário, referencia o mesmo inode e mantém o objeto acessível enquanto existir pelo menos uma ligação.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "V036",
    "type": "tf",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Num sistema soft real-time, falhar qualquer prazo temporal implica necessariamente uma falha catastrófica do sistema.",
    "correct": "F",
    "explanation": "Falso. Em soft real-time, atrasos podem degradar a qualidade do serviço sem tornarem o resultado necessariamente inútil. Em hard real-time, o cumprimento dos prazos é um requisito estrito para a correção da operação.",
    "solution": "Falso. Em soft real-time, atrasos podem degradar a qualidade do serviço sem tornarem o resultado necessariamente inútil. Em hard real-time, o cumprimento dos prazos é um requisito estrito para a correção da operação.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "V037",
    "type": "tf",
    "topic": "ESCALONAMENTO",
    "difficulty": "dificil",
    "priority": false,
    "question": "Um escalonador preemptivo pode interromper uma tarefa que ainda não terminou para atribuir o CPU a outra.",
    "correct": "V",
    "explanation": "Verdadeiro. A preempção permite retirar o processador a uma tarefa executável, por exemplo após um quantum ou chegada de uma tarefa prioritária. Isso melhora a resposta do sistema, mas acrescenta custos de mudança de contexto.",
    "solution": "Verdadeiro. A preempção permite retirar o processador a uma tarefa executável, por exemplo após um quantum ou chegada de uma tarefa prioritária. Isso melhora a resposta do sistema, mas acrescenta custos de mudança de contexto.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "V038",
    "type": "tf",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "Uma shell e o kernel são o mesmo componente, porque ambos executam instruções privilegiadas diretamente no hardware.",
    "correct": "F",
    "explanation": "Falso. O kernel é o núcleo do sistema operativo e gere recursos e operações privilegiadas. A shell é um interpretador de comandos que executa programas e solicita serviços através de interfaces do sistema; normalmente corre em modo utilizador.",
    "solution": "Falso. O kernel é o núcleo do sistema operativo e gere recursos e operações privilegiadas. A shell é um interpretador de comandos que executa programas e solicita serviços através de interfaces do sistema; normalmente corre em modo utilizador.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "V039",
    "type": "tf",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "O mecanismo de aging pode reduzir a starvation num escalonador com prioridades.",
    "correct": "V",
    "explanation": "Verdadeiro. Ao aumentar gradualmente a prioridade de tarefas que aguardam, o aging diminui a probabilidade de ficarem indefinidamente preteridas por tarefas com maior prioridade inicial.",
    "solution": "Verdadeiro. Ao aumentar gradualmente a prioridade de tarefas que aguardam, o aging diminui a probabilidade de ficarem indefinidamente preteridas por tarefas com maior prioridade inicial.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "V040",
    "type": "tf",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "No algoritmo Second Chance, uma página com bit de referência ativo é sempre a primeira a ser removida.",
    "correct": "F",
    "explanation": "Falso. Second Chance prolonga a ideia de FIFO: uma página recentemente referenciada pode receber uma nova oportunidade, limpando-se o bit e examinando-se outra candidata. A intenção é evitar expulsar imediatamente páginas ainda em uso frequente.",
    "solution": "Falso. Second Chance prolonga a ideia de FIFO: uma página recentemente referenciada pode receber uma nova oportunidade, limpando-se o bit e examinando-se outra candidata. A intenção é evitar expulsar imediatamente páginas ainda em uso frequente.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "V041",
    "type": "tf",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Se o conjunto de páginas recentemente usadas por um processo couber na memória atribuída, a taxa de faltas de página tende a diminuir.",
    "correct": "V",
    "explanation": "Verdadeiro. O working set representa as páginas referenciadas numa janela temporal. Mantê-lo residente reduz acessos a páginas ausentes; quando a memória disponível é insuficiente, podem ocorrer faltas frequentes e thrashing.",
    "solution": "Verdadeiro. O working set representa as páginas referenciadas numa janela temporal. Mantê-lo residente reduz acessos a páginas ausentes; quando a memória disponível é insuficiente, podem ocorrer faltas frequentes e thrashing.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "V042",
    "type": "tf",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "A anomalia de Belady significa que acrescentar frames de memória nunca pode aumentar o número de faltas de página.",
    "correct": "F",
    "explanation": "Falso. A anomalia de Belady descreve precisamente situações em que certos algoritmos, como FIFO, produzem mais faltas de página mesmo com mais frames disponíveis. Algoritmos com propriedade de inclusão, como LRU ideal, não apresentam essa anomalia.",
    "solution": "Falso. A anomalia de Belady descreve precisamente situações em que certos algoritmos, como FIFO, produzem mais faltas de página mesmo com mais frames disponíveis. Algoritmos com propriedade de inclusão, como LRU ideal, não apresentam essa anomalia.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "V043",
    "type": "tf",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "dificil",
    "priority": false,
    "question": "O tipo size_t é adequado para representar o tamanho de objetos em memória e o resultado de sizeof em C.",
    "correct": "V",
    "explanation": "Verdadeiro. size_t é um tipo inteiro sem sinal concebido para dimensões. Não deve ser confundido com ssize_t, um tipo com sinal frequentemente utilizado por funções POSIX como read() e write(), que precisam de representar -1 em caso de erro.",
    "solution": "Verdadeiro. size_t é um tipo inteiro sem sinal concebido para dimensões. Não deve ser confundido com ssize_t, um tipo com sinal frequentemente utilizado por funções POSIX como read() e write(), que precisam de representar -1 em caso de erro.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "V044",
    "type": "tf",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "O time sharing procura executar um único programa até ao fim, sem alternância de CPU entre processos interativos.",
    "correct": "F",
    "explanation": "Falso. O time sharing reparte o tempo de CPU entre várias tarefas, criando a sensação de execução simultânea e melhorando a resposta aos utilizadores. Para isso, recorre normalmente a escalonamento com alternância e mudanças de contexto.",
    "solution": "Falso. O time sharing reparte o tempo de CPU entre várias tarefas, criando a sensação de execução simultânea e melhorando a resposta aos utilizadores. Para isso, recorre normalmente a escalonamento com alternância e mudanças de contexto.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "V045",
    "type": "tf",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "Em Round Robin, uma tarefa pronta pode voltar ao fim da fila depois de esgotar o seu quantum sem terminar.",
    "correct": "V",
    "explanation": "Verdadeiro. Cada tarefa recebe uma fatia de tempo; ao esgotá-la, o escalonador pode colocá-la novamente na fila dos prontos. Quantum demasiado pequeno aumenta o custo de contexto, enquanto um muito grande aproxima o comportamento de FCFS.",
    "solution": "Verdadeiro. Cada tarefa recebe uma fatia de tempo; ao esgotá-la, o escalonador pode colocá-la novamente na fila dos prontos. Quantum demasiado pequeno aumenta o custo de contexto, enquanto um muito grande aproxima o comportamento de FCFS.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "V046",
    "type": "tf",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "dificil",
    "priority": true,
    "question": "Um processo em modo utilizador pode executar diretamente qualquer instrução privilegiada do CPU, sem recorrer a chamadas ao sistema.",
    "correct": "F",
    "explanation": "Falso. A separação entre modo utilizador e modo núcleo restringe operações sensíveis. Um programa pede serviços ao sistema operativo através de chamadas ao sistema; uma tentativa de executar instruções proibidas em modo utilizador provoca uma exceção ou falha.",
    "solution": "Falso. A separação entre modo utilizador e modo núcleo restringe operações sensíveis. Um programa pede serviços ao sistema operativo através de chamadas ao sistema; uma tentativa de executar instruções proibidas em modo utilizador provoca uma exceção ou falha.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "V047",
    "type": "tf",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "O problema dos filósofos à mesa mostra que obter recursos partilhados numa ordem inadequada pode produzir deadlock.",
    "correct": "V",
    "explanation": "Verdadeiro. Se cada filósofo segurar um garfo e esperar pelo outro, forma-se uma espera circular sem progresso. Estratégias como ordenação global dos recursos ou limitação da entrada podem impedir esse bloqueio.",
    "solution": "Verdadeiro. Se cada filósofo segurar um garfo e esperar pelo outro, forma-se uma espera circular sem progresso. Estratégias como ordenação global dos recursos ou limitação da entrada podem impedir esse bloqueio.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "08 — Monitores"
  },
  {
    "id": "V048",
    "type": "tf",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "A MMU é uma estrutura de software que substitui a tabela de páginas e guarda, sozinha, todas as páginas virtuais de todos os processos.",
    "correct": "F",
    "explanation": "Falso. A MMU é hardware que participa na tradução e proteção dos endereços de memória. Pode consultar estruturas como tabelas de páginas e uma TLB; não é uma tabela de páginas nem armazena por si só todos os dados de memória dos processos.",
    "solution": "Falso. A MMU é hardware que participa na tradução e proteção dos endereços de memória. Pode consultar estruturas como tabelas de páginas e uma TLB; não é uma tabela de páginas nem armazena por si só todos os dados de memória dos processos.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "V049",
    "type": "tf",
    "topic": "MONITORES",
    "difficulty": "dificil",
    "priority": false,
    "question": "Em Java, o bloco synchronized de um objeto permite usar wait() e notify() para coordenação entre threads sobre esse objeto.",
    "correct": "V",
    "explanation": "Verdadeiro. O monitor associado ao objeto garante exclusão mútua dentro de regiões synchronized. wait() liberta temporariamente o monitor enquanto se espera; após notificação, a thread tem de voltar a adquiri-lo e revalidar a condição.",
    "solution": "Verdadeiro. O monitor associado ao objeto garante exclusão mútua dentro de regiões synchronized. wait() liberta temporariamente o monitor enquanto se espera; após notificação, a thread tem de voltar a adquiri-lo e revalidar a condição.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "08 — Monitores"
  },
  {
    "id": "V050",
    "type": "tf",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Um hard link guarda um caminho textual e deixa de funcionar automaticamente quando o nome original do ficheiro é removido.",
    "correct": "F",
    "explanation": "Falso. Um hard link é outra entrada de diretório para o mesmo inode. Remover um dos nomes não elimina o conteúdo enquanto existirem outras ligações e nenhuma referência impedir a libertação. É o link simbólico que contém um caminho.",
    "solution": "Falso. Um hard link é outra entrada de diretório para o mesmo inode. Remover um dos nomes não elimina o conteúdo enquanto existirem outras ligações e nenhuma referência impedir a libertação. É o link simbólico que contém um caminho.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "V051",
    "type": "tf",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Um buffer de E/S pode ajudar a desacoplar a velocidade de produção de dados da velocidade de consumo.",
    "correct": "V",
    "explanation": "Verdadeiro. O buffer guarda temporariamente dados enquanto o produtor e o consumidor operam a ritmos distintos. Isso pode reduzir esperas e permitir agrupar transferências, mas não elimina a necessidade de sincronização quando o buffer é partilhado.",
    "solution": "Verdadeiro. O buffer guarda temporariamente dados enquanto o produtor e o consumidor operam a ritmos distintos. Isso pode reduzir esperas e permitir agrupar transferências, mas não elimina a necessidade de sincronização quando o buffer é partilhado.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "V052",
    "type": "tf",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "dificil",
    "priority": true,
    "question": "O device driver é um sinal elétrico enviado por um periférico ao processador para indicar que uma operação terminou.",
    "correct": "F",
    "explanation": "Falso. Esse aviso é uma interrupção. O driver é software que conhece o controlador do dispositivo e traduz pedidos genéricos de E/S em operações específicas do hardware; pode também colaborar com o tratamento das interrupções.",
    "solution": "Falso. Esse aviso é uma interrupção. O driver é software que conhece o controlador do dispositivo e traduz pedidos genéricos de E/S em operações específicas do hardware; pode também colaborar com o tratamento das interrupções.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "V053",
    "type": "tf",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "Num escalonamento não preemptivo, uma tarefa pode conservar o CPU até terminar ou bloquear, mesmo que entretanto outra tarefa fique pronta.",
    "correct": "V",
    "explanation": "Verdadeiro. O escalonador não a interrompe apenas porque chegou outra tarefa pronta. Isso simplifica certas situações, mas pode aumentar o tempo de resposta de tarefas curtas ou interativas que ficam atrás de uma execução longa.",
    "solution": "Verdadeiro. O escalonador não a interrompe apenas porque chegou outra tarefa pronta. Isso simplifica certas situações, mas pode aumentar o tempo de resposta de tarefas curtas ou interativas que ficam atrás de uma execução longa.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "V054",
    "type": "tf",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "pthread_exit() cria automaticamente uma nova thread para continuar a execução depois da thread atual terminar.",
    "correct": "F",
    "explanation": "Falso. pthread_exit() termina a thread que a invoca, podendo disponibilizar um resultado a quem faça pthread_join(). A criação de threads POSIX é feita por pthread_create(), que recebe a função a executar e outros parâmetros.",
    "solution": "Falso. pthread_exit() termina a thread que a invoca, podendo disponibilizar um resultado a quem faça pthread_join(). A criação de threads POSIX é feita por pthread_create(), que recebe a função a executar e outros parâmetros.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05 — Threads"
  },
  {
    "id": "V055",
    "type": "tf",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Best fit escolhe, entre os blocos de memória livres suficientes para um pedido, o menor que ainda consegue acomodá-lo.",
    "correct": "V",
    "explanation": "Verdadeiro. O objetivo é evitar desperdiçar uma região livre maior do que o necessário. Contudo, a estratégia pode deixar muitos fragmentos pequenos e requer procurar blocos adequados, não garantindo sempre menor fragmentação global.",
    "solution": "Verdadeiro. O objetivo é evitar desperdiçar uma região livre maior do que o necessário. Contudo, a estratégia pode deixar muitos fragmentos pequenos e requer procurar blocos adequados, não garantindo sempre menor fragmentação global.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "V056",
    "type": "tf",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Um caminho relativo começa obrigatoriamente na raiz do sistema de ficheiros, independentemente do diretório de trabalho.",
    "correct": "F",
    "explanation": "Falso. Um caminho relativo é interpretado a partir do diretório atual ou de uma referência explicitamente fornecida. Um caminho absoluto começa na raiz e identifica a sequência completa de diretórios até ao objeto.",
    "solution": "Falso. Um caminho relativo é interpretado a partir do diretório atual ou de uma referência explicitamente fornecida. Um caminho absoluto começa na raiz e identifica a sequência completa de diretórios até ao objeto.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "V057",
    "type": "tf",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "getppid() permite a um processo consultar o identificador do seu processo pai.",
    "correct": "V",
    "explanation": "Verdadeiro. A função devolve o PID do pai conhecido pelo sistema. Se o pai terminar antes do filho, o filho pode ser adotado por outro processo; nesse caso, o PID devolvido pode mudar.",
    "solution": "Verdadeiro. A função devolve o PID do pai conhecido pelo sistema. Se o pai terminar antes do filho, o filho pode ser adotado por outro processo; nesse caso, o PID devolvido pode mudar.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "V058",
    "type": "tf",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "dificil",
    "priority": false,
    "question": "Após fork(), uma alteração feita pelo filho a uma página de memória partilhada com copy-on-write altera imediatamente a variável correspondente no processo pai.",
    "correct": "F",
    "explanation": "Falso. Com copy-on-write, pai e filho podem partilhar fisicamente páginas enquanto não as modificam. Quando um deles escreve, o sistema cria uma cópia privada da página, preservando a independência dos espaços de endereçamento.",
    "solution": "Falso. Com copy-on-write, pai e filho podem partilhar fisicamente páginas enquanto não as modificam. Quando um deles escreve, o sistema cria uma cópia privada da página, preservando a independência dos espaços de endereçamento.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "V059",
    "type": "tf",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Uma interrupção de E/S pode avisar o CPU de que um periférico terminou uma operação, reduzindo a necessidade de espera ativa.",
    "correct": "V",
    "explanation": "Verdadeiro. O controlador sinaliza um evento e o sistema executa a rotina de tratamento apropriada. Enquanto a operação decorre, o CPU pode executar outras tarefas, ao contrário de uma espera contínua por polling.",
    "solution": "Verdadeiro. O controlador sinaliza um evento e o sistema executa a rotina de tratamento apropriada. Enquanto a operação decorre, o CPU pode executar outras tarefas, ao contrário de uma espera contínua por polling.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "V060",
    "type": "tf",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "A cache L1 é normalmente mais lenta e maior do que a RAM, sendo usada para guardar ficheiros permanentes.",
    "correct": "F",
    "explanation": "Falso. A cache L1 está muito próxima do núcleo do processador e é tipicamente pequena e rápida. Mantém cópias de instruções ou dados usados com frequência, explorando a localidade; a RAM e o armazenamento persistente têm funções e características distintas.",
    "solution": "Falso. A cache L1 está muito próxima do núcleo do processador e é tipicamente pequena e rápida. Mantém cópias de instruções ou dados usados com frequência, explorando a localidade; a RAM e o armazenamento persistente têm funções e características distintas.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "V061",
    "type": "tf",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "dificil",
    "priority": true,
    "question": "Num sistema hard real-time, cumprir um prazo temporal pode fazer parte da própria definição de correção do resultado.",
    "correct": "V",
    "explanation": "Verdadeiro. Nestes sistemas, uma resposta correta mas entregue depois do prazo pode ser considerada uma falha. Por isso, interessa analisar o pior tempo de resposta e não apenas o desempenho médio.",
    "solution": "Verdadeiro. Nestes sistemas, uma resposta correta mas entregue depois do prazo pode ser considerada uma falha. Por isso, interessa analisar o pior tempo de resposta e não apenas o desempenho médio.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "V062",
    "type": "tf",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Na gestão de memória por partições fixas, cada processo recebe uma partição cujo tamanho é sempre ajustado exatamente ao tamanho de memória pedido.",
    "correct": "F",
    "explanation": "Falso. As partições têm dimensões predefinidas e um processo pode ocupar uma região maior do que a necessária, causando fragmentação interna. Partições variáveis adaptam-se melhor ao pedido, mas podem sofrer fragmentação externa.",
    "solution": "Falso. As partições têm dimensões predefinidas e um processo pode ocupar uma região maior do que a necessária, causando fragmentação interna. Partições variáveis adaptam-se melhor ao pedido, mas podem sofrer fragmentação externa.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "V063",
    "type": "tf",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Uma memória não volátil conserva a informação armazenada mesmo quando deixa de receber energia.",
    "correct": "V",
    "explanation": "Verdadeiro. Armazenamento como SSD e memória flash retém dados após desligar o equipamento. A RAM convencional é volátil; esta distinção é relevante para separar memória de trabalho de armazenamento persistente.",
    "solution": "Verdadeiro. Armazenamento como SSD e memória flash retém dados após desligar o equipamento. A RAM convencional é volátil; esta distinção é relevante para separar memória de trabalho de armazenamento persistente.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "V064",
    "type": "tf",
    "topic": "THREADS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Duas threads do mesmo processo têm necessariamente o mesmo contador de programa e o mesmo conjunto de registos de execução.",
    "correct": "F",
    "explanation": "Falso. Cada thread tem o seu contexto de execução, incluindo contador de programa, registos e pilha. O que partilham normalmente é o espaço de endereçamento e recursos do processo; por isso, podem executar funções diferentes em simultâneo ou intercaladas.",
    "solution": "Falso. Cada thread tem o seu contexto de execução, incluindo contador de programa, registos e pilha. O que partilham normalmente é o espaço de endereçamento e recursos do processo; por isso, podem executar funções diferentes em simultâneo ou intercaladas.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05 — Threads"
  },
  {
    "id": "V065",
    "type": "tf",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Um descritor herdado após fork() pode referenciar a mesma descrição de ficheiro aberta que a do processo pai, partilhando a posição de leitura.",
    "correct": "V",
    "explanation": "Verdadeiro. Depois de fork(), os descritores herdados apontam normalmente para a mesma open file description, incluindo o offset. Leituras com lseek/read nesse objeto podem interferir nas posições; descritores de aberturas separadas evitam esse offset partilhado.",
    "solution": "Verdadeiro. Depois de fork(), os descritores herdados apontam normalmente para a mesma open file description, incluindo o offset. Leituras com lseek/read nesse objeto podem interferir nas posições; descritores de aberturas separadas evitam esse offset partilhado.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "V066",
    "type": "tf",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "Compilar um programa C com -Wall -Wextra faz o compilador corrigir automaticamente todos os erros de concorrência em tempo de execução.",
    "correct": "F",
    "explanation": "Falso. Essas opções pedem avisos adicionais ao compilador sobre construções potencialmente problemáticas. Não resolvem condições de corrida, deadlocks nem substituem testes e sincronização adequada.",
    "solution": "Falso. Essas opções pedem avisos adicionais ao compilador sobre construções potencialmente problemáticas. Não resolvem condições de corrida, deadlocks nem substituem testes e sincronização adequada.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "V067",
    "type": "tf",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "A localidade temporal ajuda a explicar por que motivo as caches mantêm dados utilizados recentemente.",
    "correct": "V",
    "explanation": "Verdadeiro. Os programas tendem a voltar a aceder, num intervalo relativamente curto, a instruções e dados já usados, como variáveis de um ciclo. Guardar esses valores numa cache rápida reduz o tempo médio de acesso quando são reutilizados.",
    "solution": "Verdadeiro. Os programas tendem a voltar a aceder, num intervalo relativamente curto, a instruções e dados já usados, como variáveis de um ciclo. Guardar esses valores numa cache rápida reduz o tempo médio de acesso quando são reutilizados.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "V068",
    "type": "tf",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "O buddy system gere a substituição de páginas selecionando apenas páginas pertencentes ao processo atualmente em execução.",
    "correct": "F",
    "explanation": "Falso. O buddy system é um método de alocação de blocos de memória que divide e junta regiões de tamanhos relacionados, habitualmente potências de dois. A substituição local de páginas é outra política, relativa à escolha das páginas que saem da memória.",
    "solution": "Falso. O buddy system é um método de alocação de blocos de memória que divide e junta regiões de tamanhos relacionados, habitualmente potências de dois. A substituição local de páginas é outra política, relativa à escolha das páginas que saem da memória.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "V069",
    "type": "tf",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Para garantir exclusão mútua numa secção crítica, duas threads não devem executar simultaneamente operações incompatíveis sobre o mesmo recurso protegido.",
    "correct": "V",
    "explanation": "Verdadeiro. A exclusão mútua assegura no máximo uma execução de cada vez na região crítica relevante. Locks, semáforos e monitores podem implementá-la; é essencial que todos os acessos incompatíveis respeitem a mesma disciplina.",
    "solution": "Verdadeiro. A exclusão mútua assegura no máximo uma execução de cada vez na região crítica relevante. Locks, semáforos e monitores podem implementá-la; é essencial que todos os acessos incompatíveis respeitem a mesma disciplina.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "06 — Concorrência"
  },
  {
    "id": "V070",
    "type": "tf",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "dificil",
    "priority": true,
    "question": "Journaling significa que todos os caminhos de ficheiros são identificados a partir da raiz, começando por '/'.",
    "correct": "F",
    "explanation": "Falso. Isso descreve caminhos absolutos em sistemas Unix. Journaling é uma técnica de sistemas de ficheiros que regista operações ou metadados num diário para ajudar na recuperação de consistência após falhas.",
    "solution": "Falso. Isso descreve caminhos absolutos em sistemas Unix. Journaling é uma técnica de sistemas de ficheiros que regista operações ou metadados num diário para ajudar na recuperação de consistência após falhas.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "V071",
    "type": "tf",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "O program counter é alterado durante a execução para identificar a próxima instrução ou o destino de um desvio.",
    "correct": "V",
    "explanation": "Verdadeiro. O contador de programa integra o contexto da execução; normalmente avança para instruções seguintes, mas saltos e interrupções mudam o fluxo. Guardá-lo numa mudança de contexto permite retomar a thread no ponto adequado.",
    "solution": "Verdadeiro. O contador de programa integra o contexto da execução; normalmente avança para instruções seguintes, mas saltos e interrupções mudam o fluxo. Guardá-lo numa mudança de contexto permite retomar a thread no ponto adequado.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "V072",
    "type": "tf",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "Depois de uma thread ser acordada de wait() numa variável de condição, é sempre seguro continuar sem voltar a testar a condição aguardada.",
    "correct": "F",
    "explanation": "Falso. Entre a sinalização e a retoma, outra thread pode modificar o estado partilhado. Por isso, a espera deve normalmente ocorrer num ciclo while que revalida o predicado quando o monitor ou mutex é novamente adquirido.",
    "solution": "Falso. Entre a sinalização e a retoma, outra thread pode modificar o estado partilhado. Por isso, a espera deve normalmente ocorrer num ciclo while que revalida o predicado quando o monitor ou mutex é novamente adquirido.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "08 — Monitores"
  },
  {
    "id": "V073",
    "type": "tf",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "A proteção de memória pode impedir que um processo em modo utilizador escreva livremente nas páginas de outro processo.",
    "correct": "V",
    "explanation": "Verdadeiro. Os mecanismos de tradução e permissões de memória isolam espaços de endereçamento. A MMU e o kernel colaboram para impedir acessos não autorizados, protegendo a estabilidade e os dados de processos distintos.",
    "solution": "Verdadeiro. Os mecanismos de tradução e permissões de memória isolam espaços de endereçamento. A MMU e o kernel colaboram para impedir acessos não autorizados, protegendo a estabilidade e os dados de processos distintos.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "V074",
    "type": "tf",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "No problema leitores-escritores, cada leitor tem sempre de obter um trinco exclusivo, mesmo que não haja escritores a escrever.",
    "correct": "F",
    "explanation": "Falso. O objetivo é permitir a leitura simultânea quando não existe escrita, mas impedir sobreposição entre uma escrita e acessos incompatíveis. Em flock(), leitores cooperantes podem usar LOCK_SH, enquanto escritores usam LOCK_EX.",
    "solution": "Falso. O objetivo é permitir a leitura simultânea quando não existe escrita, mas impedir sobreposição entre uma escrita e acessos incompatíveis. Em flock(), leitores cooperantes podem usar LOCK_SH, enquanto escritores usam LOCK_EX.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "07 — Sincronização"
  },
  {
    "id": "V075",
    "type": "tf",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "No problema produtor-consumidor, os participantes precisam de coordenar o acesso ao buffer para evitar retirar dados de um buffer vazio ou inserir em posições indisponíveis.",
    "correct": "V",
    "explanation": "Verdadeiro. Um produtor acrescenta itens e um consumidor retira-os. Podem ser usados semáforos para contar posições livres e ocupadas e um mutex para proteger alterações ao buffer partilhado.",
    "solution": "Verdadeiro. Um produtor acrescenta itens e um consumidor retira-os. Podem ser usados semáforos para contar posições livres e ocupadas e um mutex para proteger alterações ao buffer partilhado.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "07 — Sincronização"
  },
  {
    "id": "V076",
    "type": "tf",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "dificil",
    "priority": true,
    "question": "Um mutex permite que vários escritores modifiquem simultaneamente uma mesma variável partilhada sem qualquer coordenação.",
    "correct": "F",
    "explanation": "Falso. Um mutex é um mecanismo de exclusão mútua: apenas quem o detém pode executar a região crítica protegida. A correção depende de todos os acessos incompatíveis respeitarem o mesmo mutex e da libertação adequada após o uso.",
    "solution": "Falso. Um mutex é um mecanismo de exclusão mútua: apenas quem o detém pode executar a região crítica protegida. A correção depende de todos os acessos incompatíveis respeitarem o mesmo mutex e da libertação adequada após o uso.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "07 — Sincronização"
  },
  {
    "id": "V077",
    "type": "tf",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Um hipervisor pode fornecer recursos de hardware virtualizados a várias máquinas virtuais que executam sistemas operativos convidados.",
    "correct": "V",
    "explanation": "Verdadeiro. O hipervisor gere o acesso a CPU, memória e dispositivos físicos e apresenta abstrações virtuais aos sistemas convidados. A virtualização permite isolamento e partilha de recursos, mas também introduz custos e requisitos de gestão.",
    "solution": "Verdadeiro. O hipervisor gere o acesso a CPU, memória e dispositivos físicos e apresenta abstrações virtuais aos sistemas convidados. A virtualização permite isolamento e partilha de recursos, mas também introduz custos e requisitos de gestão.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "V078",
    "type": "tf",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Um semáforo contador permite apenas dois estados, zero e um, tal como um semáforo binário.",
    "correct": "F",
    "explanation": "Falso. Um semáforo contador pode representar várias unidades disponíveis de um recurso, assumindo valores superiores a um. As operações wait e signal atualizam o contador de forma sincronizada, permitindo controlar um conjunto de recursos equivalentes.",
    "solution": "Falso. Um semáforo contador pode representar várias unidades disponíveis de um recurso, assumindo valores superiores a um. As operações wait e signal atualizam o contador de forma sincronizada, permitindo controlar um conjunto de recursos equivalentes.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "07 — Sincronização"
  },
  {
    "id": "V079",
    "type": "tf",
    "topic": "ESCALONAMENTO",
    "difficulty": "dificil",
    "priority": false,
    "question": "O tempo de resposta de uma tarefa pode ser medido desde a chegada até ao instante em que recebe o primeiro serviço do CPU.",
    "correct": "V",
    "explanation": "Verdadeiro. É uma métrica importante em sistemas interativos: avalia quanto demora a começar o atendimento. Não deve ser confundida com o turnaround, que abrange todo o intervalo até à conclusão, nem com o tempo total de espera.",
    "solution": "Verdadeiro. É uma métrica importante em sistemas interativos: avalia quanto demora a começar o atendimento. Não deve ser confundida com o turnaround, que abrange todo o intervalo até à conclusão, nem com o tempo total de espera.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "V080",
    "type": "tf",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Inicializar um semáforo a zero permite que a primeira operação wait avance imediatamente, mesmo que nenhuma thread tenha feito signal.",
    "correct": "F",
    "explanation": "Falso. Um semáforo inicializado a zero não dispõe de unidades para consumir; o wait bloqueia até existir um signal apropriado, salvo condições especiais da API. Por isso, pode ser usado para impor a ordem entre duas tarefas.",
    "solution": "Falso. Um semáforo inicializado a zero não dispõe de unidades para consumir; o wait bloqueia até existir um signal apropriado, salvo condições especiais da API. Por isso, pode ser usado para impor a ordem entre duas tarefas.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "07 — Sincronização"
  },
  {
    "id": "V081",
    "type": "tf",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "A execução de instruções privilegiadas, como certas operações de controlo do hardware, fica normalmente reservada ao modo núcleo.",
    "correct": "V",
    "explanation": "Verdadeiro. A divisão entre modo núcleo e modo utilizador protege o sistema contra operações arbitrárias das aplicações. Quando um programa necessita desses serviços, recorre a chamadas ao sistema que transferem o controlo de forma controlada.",
    "solution": "Verdadeiro. A divisão entre modo núcleo e modo utilizador protege o sistema contra operações arbitrárias das aplicações. Quando um programa necessita desses serviços, recorre a chamadas ao sistema que transferem o controlo de forma controlada.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "V082",
    "type": "tf",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "No algoritmo FIFO de substituição de páginas, o bit de referência é sempre consultado para dar uma segunda oportunidade à página mais antiga.",
    "correct": "F",
    "explanation": "Falso. O FIFO simples remove a página que está há mais tempo na memória, sem considerar diretamente o bit de referência. O Second Chance e o Clock usam esse bit para aproximar a escolha de páginas menos recentemente utilizadas.",
    "solution": "Falso. O FIFO simples remove a página que está há mais tempo na memória, sem considerar diretamente o bit de referência. O Second Chance e o Clock usam esse bit para aproximar a escolha de páginas menos recentemente utilizadas.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "V083",
    "type": "tf",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "A troca de mensagens permite comunicação e coordenação entre processos mesmo quando não partilham diretamente o mesmo espaço de endereçamento.",
    "correct": "V",
    "explanation": "Verdadeiro. Os participantes enviam e recebem dados através de mecanismos de IPC. A comunicação pode ser síncrona ou assíncrona e requer regras sobre filas, ordem e tratamento de mensagens, evitando depender de memória partilhada.",
    "solution": "Verdadeiro. Os participantes enviam e recebem dados através de mecanismos de IPC. A comunicação pode ser síncrona ou assíncrona e requer regras sobre filas, ordem e tratamento de mensagens, evitando depender de memória partilhada.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "06 — Concorrência"
  },
  {
    "id": "V084",
    "type": "tf",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "O spooling consiste em mapear os registos de controlo de um dispositivo para endereços de memória, permitindo aceder-lhes com instruções normais.",
    "correct": "F",
    "explanation": "Falso. Essa técnica é memory-mapped I/O. Spooling coloca trabalhos, como pedidos de impressão, numa fila ou área intermédia para serem processados por um dispositivo partilhado ao ritmo que este suporta.",
    "solution": "Falso. Essa técnica é memory-mapped I/O. Spooling coloca trabalhos, como pedidos de impressão, numa fila ou área intermédia para serem processados por um dispositivo partilhado ao ritmo que este suporta.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "V085",
    "type": "tf",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Next fit retoma a procura de um bloco livre adequado a partir da posição em que a procura anterior terminou.",
    "correct": "V",
    "explanation": "Verdadeiro. É uma variante de first fit que mantém uma posição corrente na lista ou espaço de blocos livres. Pode reduzir alguma procura repetida no início, embora o resultado dependa do padrão de alocações e libertações.",
    "solution": "Verdadeiro. É uma variante de first fit que mantém uma posição corrente na lista ou espaço de blocos livres. Pode reduzir alguma procura repetida no início, embora o resultado dependa do padrão de alocações e libertações.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "V086",
    "type": "tf",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Dois processos que partilham memória ficam automaticamente protegidos contra condições de corrida, dispensando qualquer mecanismo de sincronização.",
    "correct": "F",
    "explanation": "Falso. A memória partilhada facilita a comunicação, mas não garante exclusão mútua. Se processos atualizarem os mesmos dados sem coordenação, o resultado pode depender da ordem de execução; podem ser necessários mutexes ou semáforos.",
    "solution": "Falso. A memória partilhada facilita a comunicação, mas não garante exclusão mútua. Se processos atualizarem os mesmos dados sem coordenação, o resultado pode depender da ordem de execução; podem ser necessários mutexes ou semáforos.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "06 — Concorrência"
  },
  {
    "id": "V087",
    "type": "tf",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "O tempo de espera no escalonamento mede o período em que um processo permanece pronto para executar, mas ainda não recebeu CPU.",
    "correct": "V",
    "explanation": "Verdadeiro. Um processo pode acumular espera em vários intervalos na fila de prontos. Não se incluem normalmente os períodos de bloqueio por E/S, e a métrica ajuda a comparar políticas como FCFS e Round Robin.",
    "solution": "Verdadeiro. Um processo pode acumular espera em vários intervalos na fila de prontos. Não se incluem normalmente os períodos de bloqueio por E/S, e a métrica ajuda a comparar políticas como FCFS e Round Robin.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "V088",
    "type": "tf",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "dificil",
    "priority": true,
    "question": "A shell é uma rotina de tratamento de interrupções que funciona obrigatoriamente dentro do kernel.",
    "correct": "F",
    "explanation": "Falso. A shell é um interpretador de comandos e interface entre o utilizador e o sistema, normalmente executado em modo utilizador. Pode lançar programas, gerir redirecionamentos e pedir serviços ao kernel; as interrupções são tratadas por mecanismos próprios do sistema.",
    "solution": "Falso. A shell é um interpretador de comandos e interface entre o utilizador e o sistema, normalmente executado em modo utilizador. Pode lançar programas, gerir redirecionamentos e pedir serviços ao kernel; as interrupções são tratadas por mecanismos próprios do sistema.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "V089",
    "type": "tf",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Uma espera circular por recursos pode contribuir para deadlock quando cada tarefa detém algo de que outra precisa para continuar.",
    "correct": "V",
    "explanation": "Verdadeiro. Se A espera por um recurso de B e B espera por um recurso de A, nenhuma consegue libertar o que já detém. Ordenar globalmente a aquisição de recursos é uma forma clássica de quebrar essa condição.",
    "solution": "Verdadeiro. Se A espera por um recurso de B e B espera por um recurso de A, nenhuma consegue libertar o que já detém. Ordenar globalmente a aquisição de recursos é uma forma clássica de quebrar essa condição.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "07 — Sincronização"
  },
  {
    "id": "V090",
    "type": "tf",
    "topic": "INTRODUÇÃO A C/POSIX",
    "difficulty": "medio",
    "priority": false,
    "question": "ssize_t é um tipo sem sinal que nunca pode representar valores negativos, pelo que read() não o pode usar para indicar erros.",
    "correct": "F",
    "explanation": "Falso. ssize_t é um tipo inteiro com sinal, adequado a contagens de bytes e à representação de -1 em falhas de read() ou write(). Já size_t é sem sinal e costuma representar dimensões de objetos.",
    "solution": "Falso. ssize_t é um tipo inteiro com sinal, adequado a contagens de bytes e à representação de -1 em falhas de read() ou write(). Já size_t é sem sinal e costuma representar dimensões de objetos.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "05.1 — Introdução à programação em C"
  },
  {
    "id": "V091",
    "type": "tf",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "A localidade espacial sugere que um programa que acede a determinado endereço poderá aceder em breve a endereços próximos.",
    "correct": "V",
    "explanation": "Verdadeiro. A execução sequencial de instruções e o acesso a arrays ilustram este padrão. As caches exploram-no carregando blocos contíguos, para que referências futuras próximas possam ser servidas mais rapidamente.",
    "solution": "Verdadeiro. A execução sequencial de instruções e o acesso a arrays ilustram este padrão. As caches exploram-no carregando blocos contíguos, para que referências futuras próximas possam ser servidas mais rapidamente.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "V092",
    "type": "tf",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Na gestão por partições variáveis, cada pedido é colocado numa partição de tamanho fixo definido antes de o programa arrancar.",
    "correct": "F",
    "explanation": "Falso. Em partições variáveis, o sistema atribui regiões de tamanho adaptado aos pedidos e pode surgir fragmentação externa. As partições fixas são predefinidas e podem desperdiçar espaço dentro de cada partição atribuída.",
    "solution": "Falso. Em partições variáveis, o sistema atribui regiões de tamanho adaptado aos pedidos e pode surgir fragmentação externa. As partições fixas são predefinidas e podem desperdiçar espaço dentro de cada partição atribuída.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "V093",
    "type": "tf",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Um controlador de dispositivo é normalmente hardware que fornece uma interface para operar um periférico, enquanto o driver é software que o gere.",
    "correct": "V",
    "explanation": "Verdadeiro. O controlador disponibiliza registos de comando, estado e dados; o driver interpreta pedidos de E/S e programa esses registos. Distinguir ambos ajuda a compreender o tratamento de interrupções e o funcionamento dos dispositivos.",
    "solution": "Verdadeiro. O controlador disponibiliza registos de comando, estado e dados; o driver interpreta pedidos de E/S e programa esses registos. Distinguir ambos ajuda a compreender o tratamento de interrupções e o funcionamento dos dispositivos.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "V094",
    "type": "tf",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "dificil",
    "priority": false,
    "question": "waitpid() envia SIGKILL ao processo filho e termina-o imediatamente, sem permitir ao pai recolher o estado da sua execução.",
    "correct": "F",
    "explanation": "Falso. waitpid() permite ao processo pai aguardar uma alteração de estado de um filho e recolher a sua terminação. SIGKILL é um sinal diferente, usado para forçar a terminação e que não pode ser intercetado ou ignorado.",
    "solution": "Falso. waitpid() permite ao processo pai aguardar uma alteração de estado de um filho e recolher a sua terminação. SIGKILL é um sinal diferente, usado para forçar a terminação e que não pode ser intercetado ou ignorado.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "V095",
    "type": "tf",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Depois de execve() ter sucesso, o processo continua com o mesmo PID, mas passa a executar uma nova imagem de programa.",
    "correct": "V",
    "explanation": "Verdadeiro. execve() substitui o programa e o espaço de execução do processo atual, sem criar um novo processo. A combinação fork() seguido de execve() é comum quando o pai quer lançar outro programa num filho.",
    "solution": "Verdadeiro. execve() substitui o programa e o espaço de execução do processo atual, sem criar um novo processo. A combinação fork() seguido de execve() é comum quando o pai quer lançar outro programa num filho.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "V096",
    "type": "tf",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Um caminho absoluto em Unix/Linux é identificado relativamente ao diretório corrente e pode começar apenas pelo nome do ficheiro.",
    "correct": "F",
    "explanation": "Falso. Um caminho absoluto começa por '/' e é interpretado a partir da raiz do sistema de ficheiros. Um caminho relativo depende do diretório atual ou de uma referência fornecida por certas chamadas.",
    "solution": "Falso. Um caminho absoluto começa por '/' e é interpretado a partir da raiz do sistema de ficheiros. Um caminho relativo depende do diretório atual ou de uma referência fornecida por certas chamadas.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "V097",
    "type": "tf",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "A memória principal é utilizada para manter instruções e dados necessários à execução dos processos e é normalmente volátil.",
    "correct": "V",
    "explanation": "Verdadeiro. A RAM permite acesso rápido ao conteúdo em uso pelo processador, ao contrário do armazenamento persistente. O gestor de memória coordena a ocupação e a proteção dessas regiões.",
    "solution": "Verdadeiro. A RAM permite acesso rápido ao conteúdo em uso pelo processador, ao contrário do armazenamento persistente. O gestor de memória coordena a ocupação e a proteção dessas regiões.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "V098",
    "type": "tf",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Uma operação de E/S síncrona significa necessariamente que o CPU fica em espera ativa e não pode executar outras tarefas até a transferência terminar.",
    "correct": "F",
    "explanation": "Falso. E/S síncrona significa que a operação só devolve ao chamador quando alcança o ponto de conclusão definido pela interface, mas a tarefa pode ficar bloqueada e o CPU executar outros processos. Espera ativa é apenas uma implementação possível.",
    "solution": "Falso. E/S síncrona significa que a operação só devolve ao chamador quando alcança o ponto de conclusão definido pela interface, mas a tarefa pode ficar bloqueada e o CPU executar outros processos. Espera ativa é apenas uma implementação possível.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "V099",
    "type": "tf",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Se o processo pai terminar antes do filho em Unix/Linux, o filho pode continuar em execução e ser adotado por outro processo.",
    "correct": "V",
    "explanation": "Verdadeiro. O filho fica órfão e é normalmente reatribuído a um processo responsável por recolher os seus estados de terminação, como init ou um subreaper. Não é obrigado a terminar apenas porque o pai terminou.",
    "solution": "Verdadeiro. O filho fica órfão e é normalmente reatribuído a um processo responsável por recolher os seus estados de terminação, como init ou um subreaper. Não é obrigado a terminar apenas porque o pai terminou.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "V100",
    "type": "tf",
    "topic": "CONCORRÊNCIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "IPC é o nome dado exclusivamente ao código que protege uma secção crítica e não inclui qualquer comunicação entre processos.",
    "correct": "F",
    "explanation": "Falso. IPC significa comunicação entre processos e abrange mecanismos como pipes, filas de mensagens e memória partilhada. A sincronização pode fazer parte dessa comunicação, mas a secção crítica é apenas um conceito relacionado com o acesso concorrente a recursos.",
    "solution": "Falso. IPC significa comunicação entre processos e abrange mecanismos como pipes, filas de mensagens e memória partilhada. A sincronização pode fazer parte dessa comunicação, mas a secção crítica é apenas um conceito relacionado com o acesso concorrente a recursos.",
    "rubric": "A escolha V/F correta vale metade; para a cotação completa, justificar a definição ou identificar o erro e corrigi-lo.",
    "source": "06 — Concorrência"
  },
  {
    "id": "D001",
    "type": "open",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "dificil",
    "priority": true,
    "question": "Distingue modo utilizador de modo núcleo e explica a vantagem desta separação.",
    "solution": "No modo utilizador, aplicações executam com privilégios limitados; no modo núcleo, o SO pode realizar instruções privilegiadas. A separação protege o hardware e os recursos contra acessos indevidos.",
    "rubric": "0%: não distingue os modos; 50%: identifica corretamente os privilégios de ambos; 100%: explica também a proteção de hardware e recursos.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "D002",
    "type": "open",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "Explica por que motivo as chamadas ao sistema são necessárias mesmo quando existe uma biblioteca de funções.",
    "solution": "As aplicações não podem executar diretamente operações privilegiadas. Uma biblioteca pode expor uma API, mas o pedido ao núcleo é feito através de uma chamada ao sistema, sob controlo de permissões e argumentos.",
    "rubric": "0%: confunde biblioteca e kernel; 50%: refere que a biblioteca fornece uma API; 100%: explica a transição controlada para uma operação privilegiada.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "D003",
    "type": "open",
    "topic": "INTRODUÇÃO AOS SISTEMAS OPERATIVOS",
    "difficulty": "medio",
    "priority": true,
    "question": "Explica a diferença entre multiprogramação e time sharing.",
    "solution": "A multiprogramação mantém vários programas disponíveis para ocupar o CPU quando um fica bloqueado. O time sharing reparte o tempo do CPU por tarefas, promovendo interatividade e resposta rápida.",
    "rubric": "0%: confunde os objetivos; 50%: distingue gestão do CPU em bloqueios e partilha temporal; 100%: relaciona a partilha de quantum com interatividade.",
    "source": "01 — Introdução aos Sistemas Operativos"
  },
  {
    "id": "D004",
    "type": "open",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Compara polling e interrupções na comunicação com um periférico.",
    "solution": "No polling o CPU consulta repetidamente o estado do dispositivo; com interrupções o controlador avisa quando ocorre um evento. Polling pode ser eficiente para esperas muito curtas; interrupções evitam consultas contínuas.",
    "rubric": "0%: não distingue os mecanismos; 50%: define polling e interrupções; 100%: compara custos de CPU e dá uma consequência prática.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "D005",
    "type": "open",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "Explica como o DMA reduz o trabalho do CPU numa transferência de E/S.",
    "solution": "O CPU prepara a operação, indicando origem, destino e dimensão, e o controlador DMA transfere os dados entre dispositivo e memória. O CPU não precisa copiar cada byte, sendo informado da conclusão.",
    "rubric": "0%: não explica DMA; 50%: indica que o controlador transfere dados sem cópia byte a byte; 100%: descreve configuração, transferência e notificação.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "D006",
    "type": "open",
    "topic": "SISTEMA COMPUTACIONAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Distingue localidade temporal de localidade espacial e relaciona-as com a cache.",
    "solution": "Localidade temporal: dados usados recentemente tendem a voltar a ser usados. Localidade espacial: endereços próximos tendem a ser acedidos. A cache explora ambas para reduzir acessos à RAM.",
    "rubric": "0%: não define localidades; 50%: distingue temporal de espacial; 100%: inclui um exemplo de cada e explica o papel dos blocos de cache.",
    "source": "02 — Sistema Computacional"
  },
  {
    "id": "D007",
    "type": "open",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Compara uma arquitetura monolítica com um microkernel.",
    "solution": "Núcleo monolítico: muitos serviços executam no espaço privilegiado. Microkernel: mantém mecanismos essenciais no núcleo e desloca mais serviços para processos externos. Há diferenças de isolamento, desempenho e complexidade de comunicação.",
    "rubric": "0%: confunde arquiteturas; 50%: identifica onde correm os serviços; 100%: compara isolamento, comunicação e uma consequência de desempenho.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "D008",
    "type": "open",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "medio",
    "priority": true,
    "question": "Distingue hard real-time e soft real-time e dá um exemplo de impacto de falha de prazo.",
    "solution": "Em hard real-time, falhar um prazo constitui falha do sistema; em soft real-time, atrasos ocasionais degradam o serviço mas podem ser tolerados. Ex.: controlo industrial versus multimédia.",
    "rubric": "0%: confunde prazos; 50%: distingue rigidez dos prazos; 100%: fornece exemplo apropriado de falha num sistema de cada tipo.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "D009",
    "type": "open",
    "topic": "ORGANIZAÇÃO DOS SO",
    "difficulty": "dificil",
    "priority": true,
    "question": "Explica a função de um hipervisor e distingue anfitrião e convidado.",
    "solution": "O hipervisor virtualiza recursos para executar máquinas virtuais. O sistema anfitrião fornece a infraestrutura e o convidado é o sistema operativo que corre no ambiente virtualizado.",
    "rubric": "0%: não caracteriza virtualização; 50%: identifica hipervisor e convidado; 100%: explica também os recursos virtuais e o papel do anfitrião.",
    "source": "03 — Organização dos SO"
  },
  {
    "id": "D010",
    "type": "open",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "Explica os estados ready, running e blocked de um processo e exemplifica transições.",
    "solution": "Ready: pronto para receber CPU; running: a executar; blocked: à espera de evento. O escalonador passa de ready para running; uma E/S pode levar de running para blocked; concluída a E/S, regressa a ready.",
    "rubric": "0%: não distingue estados; 50%: descreve os três estados; 100%: explica pelo menos duas transições corretas.",
    "source": "04 — Processos"
  },
  {
    "id": "D011",
    "type": "open",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "Explica o que guarda um PCB e porque é necessário durante uma mudança de contexto.",
    "solution": "O PCB guarda identificador, estado, registos e contexto do processo. O SO salva o estado da tarefa que sai do CPU e recupera o de outra, permitindo retomar a execução corretamente.",
    "rubric": "0%: não define PCB; 50%: enumera elementos de estado/registos; 100%: liga guardar/restaurar à mudança de contexto.",
    "source": "04 — Processos"
  },
  {
    "id": "D012",
    "type": "open",
    "topic": "PROCESSOS",
    "difficulty": "medio",
    "priority": false,
    "question": "Distingue processo e programa e explica a razão de poder haver vários processos do mesmo programa.",
    "solution": "Programa é ficheiro/instruções passivas; processo é instância em execução com estado e recursos. Várias instâncias podem correr o mesmo código, tendo PIDs e estados próprios.",
    "rubric": "0%: equipara processo ao ficheiro; 50%: distingue programa e instância ativa; 100%: explica PIDs, memória e várias instâncias.",
    "source": "04 — Processos"
  },
  {
    "id": "D013",
    "type": "open",
    "topic": "THREADS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Compara processos e threads quanto à memória, robustez e custo de criação.",
    "solution": "Processos têm espaços de endereçamento isolados; threads do mesmo processo partilham memória e recursos, mas têm pilhas e registos próprios. Threads tendem a ser mais leves; uma falha fatal numa thread pode terminar o processo.",
    "rubric": "0%: confunde threads e processos; 50%: compara partilha de memória; 100%: inclui custo de criação, contexto privado e propagação de falhas.",
    "source": "05 — Threads"
  },
  {
    "id": "D014",
    "type": "open",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "Qual é a função de pthread_create e pthread_join numa aplicação com duas threads?",
    "solution": "pthread_create inicia a nova thread com função de entrada e argumento; pthread_join espera pela sua terminação e pode recolher o resultado. O join evita que a thread principal prossiga antes da conclusão exigida.",
    "rubric": "0%: troca criação e espera; 50%: identifica as duas chamadas; 100%: explica o sincronismo e quando os resultados ficam disponíveis.",
    "source": "05 — Threads"
  },
  {
    "id": "D015",
    "type": "open",
    "topic": "THREADS",
    "difficulty": "medio",
    "priority": false,
    "question": "Explica a diferença entre concorrência e paralelismo, considerando um computador com um e dois núcleos.",
    "solution": "Concorrência permite progresso de várias tarefas por alternância; paralelismo executa tarefas simultaneamente em núcleos diferentes. Um único núcleo pode oferecer concorrência sem paralelismo real.",
    "rubric": "0%: trata concorrência como simultaneidade obrigatória; 50%: distingue conceitos; 100%: exemplifica 1 núcleo vs vários núcleos.",
    "source": "05 — Threads"
  },
  {
    "id": "D016",
    "type": "open",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Define race condition e apresenta uma situação em que pode ocorrer.",
    "solution": "Uma race condition surge quando o resultado depende da ordem de acessos concorrentes a dados partilhados. Ex.: duas threads incrementam o mesmo contador sem sincronização e perdem atualizações.",
    "rubric": "0%: não identifica race condition; 50%: descreve dependência de interleaving; 100%: apresenta contador e perda de atualização.",
    "source": "06 — Concorrência"
  },
  {
    "id": "D017",
    "type": "open",
    "topic": "CONCORRÊNCIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Indica as três propriedades clássicas de uma solução de secção crítica e explica cada uma.",
    "solution": "Exclusão mútua: só um fluxo incompatível entra; progresso: não se adia indevidamente a decisão de entrada quando está livre; espera limitada: não ocorre ultrapassagem sem limite para quem espera.",
    "rubric": "0%: omite propriedades; 50%: define exclusão e progresso; 100%: inclui espera limitada com explicação adequada.",
    "source": "06 — Concorrência"
  },
  {
    "id": "D018",
    "type": "open",
    "topic": "CONCORRÊNCIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Distingue deadlock de starvation e indica uma medida de mitigação.",
    "solution": "Deadlock: conjunto de tarefas bloqueado por dependências de espera; starvation: uma tarefa permanece indefinidamente preterida. Ordenar a aquisição de recursos reduz deadlocks; aging pode atenuar starvation.",
    "rubric": "0%: não distingue os problemas; 50%: identifica deadlock e starvation; 100%: apresenta solução de ordenação/aging apropriada.",
    "source": "06 — Concorrência"
  },
  {
    "id": "D019",
    "type": "open",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Explica as operações sem_wait e sem_post num semáforo inicializado a zero.",
    "solution": "sem_wait aguarda até existir unidade disponível e decrementa atomicamente; sem_post acrescenta disponibilidade e pode desbloquear quem espera. Inicialização a zero permite sinalizar a ocorrência futura de um evento.",
    "rubric": "0%: inverte operações; 50%: explica wait e post; 100%: relaciona o valor inicial zero com bloqueio até sinalização.",
    "source": "07 — Sincronização"
  },
  {
    "id": "D020",
    "type": "open",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Descreve uma solução com semáforos para evitar que um consumidor retire dados de um buffer vazio.",
    "solution": "Usa semáforo itens iniciado a zero: produtor coloca dados e faz sem_post(itens); consumidor executa sem_wait(itens) antes de retirar. É necessário proteger separadamente o acesso concorrente ao buffer.",
    "rubric": "0%: deixa o consumidor retirar de buffer vazio; 50%: utiliza contador itens com wait/post; 100%: descreve também proteção do acesso ao buffer.",
    "source": "07 — Sincronização"
  },
  {
    "id": "D021",
    "type": "open",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "dificil",
    "priority": true,
    "question": "Explica como uma ordem fixa de aquisição de dois mutexes ajuda a prevenir deadlock.",
    "solution": "Se todas as threads pedem os mutexes sempre pela mesma ordem, evita-se uma espera circular em que cada uma detém um mutex e espera pelo outro.",
    "rubric": "0%: não identifica espera circular; 50%: impõe mesma ordem de aquisição; 100%: justifica por que essa ordem quebra o ciclo.",
    "source": "07 — Sincronização"
  },
  {
    "id": "D022",
    "type": "open",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Distingue semáforo contador, semáforo binário e mutex.",
    "solution": "Semáforo contador gere várias unidades; binário representa disponibilidade 0/1; mutex expressa posse exclusiva com disciplina de bloquear/desbloquear pelo detentor.",
    "rubric": "0%: confunde os mecanismos; 50%: distingue binário e contador; 100%: explica a propriedade de posse do mutex e dá exemplos.",
    "source": "07 — Sincronização"
  },
  {
    "id": "D023",
    "type": "open",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "O que é rendezvous entre duas threads e como se implementa sem criar deadlock?",
    "solution": "Cada thread assinala a sua chegada num semáforo próprio e depois espera no semáforo da outra. Sinalizar antes de esperar evita que ambas bloqueiem sem produzir sinalização.",
    "rubric": "0%: bloqueia ambas antes de sinalizar; 50%: descreve dois semáforos de chegada; 100%: explica a ordem de sinalização antes da espera.",
    "source": "07 — Sincronização"
  },
  {
    "id": "D024",
    "type": "open",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "Define monitor e explica o papel das variáveis de condição.",
    "solution": "Monitor encapsula dados e operações com exclusão mútua. Variáveis de condição permitem suspender uma thread até haver alteração relevante do estado, evitando espera ocupada.",
    "rubric": "0%: não define monitor; 50%: explica exclusão mútua; 100%: descreve espera/sinalização por condição e libertação do monitor.",
    "source": "08 — Monitores"
  },
  {
    "id": "D025",
    "type": "open",
    "topic": "MONITORES",
    "difficulty": "dificil",
    "priority": false,
    "question": "Por que deve uma condition.wait aparecer num ciclo while e não apenas num if?",
    "solution": "Ao acordar, uma thread pode não encontrar a condição verdadeira: outra thread pode ter alterado o estado ou pode ocorrer despertar espúrio. O while volta a verificar a condição antes de prosseguir.",
    "rubric": "0%: sugere verificar só uma vez; 50%: explica que estado pode mudar; 100%: menciona competição após wake-up e/ou despertares espúrios.",
    "source": "08 — Monitores"
  },
  {
    "id": "D026",
    "type": "open",
    "topic": "MONITORES",
    "difficulty": "medio",
    "priority": false,
    "question": "Explica o problema dos leitores-escritores e qual o acesso que pode ocorrer em simultâneo.",
    "solution": "Vários leitores podem ler dados coerentes simultaneamente; um escritor necessita de acesso exclusivo para atualizar os dados. A coordenação impede a leitura de estados parciais.",
    "rubric": "0%: exige exclusividade para todos; 50%: permite vários leitores; 100%: explica escritor exclusivo e prevenção de leituras parciais.",
    "source": "08 — Monitores"
  },
  {
    "id": "D027",
    "type": "open",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "Compara FCFS com Round Robin, referindo o quantum.",
    "solution": "FCFS atende por ordem de chegada e pode atrasar tarefas curtas atrás de uma longa. Round Robin dá a cada tarefa uma fatia de tempo e preempta ao esgotar o quantum, melhorando a resposta interativa.",
    "rubric": "0%: não distingue políticas; 50%: define FCFS e Round Robin; 100%: explica quantum e consequência na resposta.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "D028",
    "type": "open",
    "topic": "ESCALONAMENTO",
    "difficulty": "medio",
    "priority": false,
    "question": "Distingue tempo de resposta, turnaround time e tempo de espera.",
    "solution": "Resposta: intervalo até ao primeiro atendimento; turnaround: intervalo desde a chegada até terminar; espera: tempo acumulado na fila de prontos sem CPU.",
    "rubric": "0%: confunde métricas; 50%: define duas corretamente; 100%: define resposta, turnaround e espera sem trocas.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "D029",
    "type": "open",
    "topic": "ESCALONAMENTO",
    "difficulty": "dificil",
    "priority": false,
    "question": "Explica como o escalonamento preemptivo difere do não preemptivo.",
    "solution": "No preemptivo o SO pode retirar o CPU a uma tarefa executável, por exemplo no fim do quantum. No não preemptivo a tarefa só larga o CPU ao terminar ou bloquear voluntariamente.",
    "rubric": "0%: não distingue preempção; 50%: define as duas abordagens; 100%: exemplifica retirada por quantum vs bloqueio voluntário.",
    "source": "09 — Escalonamento"
  },
  {
    "id": "D030",
    "type": "open",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Descreve o que acontece depois de fork e antes de exec num esquema pai-filho.",
    "solution": "fork cria o filho com espaço de endereçamento lógico separado (normalmente por copy-on-write); os dois seguem caminhos distintos segundo o retorno. exec substitui a imagem do processo que a invoca sem criar outro processo.",
    "rubric": "0%: confunde fork com exec; 50%: explica criação e retornos de fork; 100%: acrescenta substituição da imagem por exec sem novo PID.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "D031",
    "type": "open",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Para que serve waitpid e o que acontece se um pai nunca recolher o estado de um filho terminado?",
    "solution": "waitpid permite aguardar e recolher o estado de terminação de um filho. Antes da recolha, um filho terminado pode permanecer como zombie.",
    "rubric": "0%: atribui função errada a waitpid; 50%: explica recolha do estado do filho; 100%: relaciona falta de recolha com zombie.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "D032",
    "type": "open",
    "topic": "PROCESSOS UNIX/LINUX",
    "difficulty": "medio",
    "priority": false,
    "question": "Por que é enganador o nome da chamada kill e que restrições tem um utilizador comum?",
    "solution": "kill envia sinais, não significando necessariamente terminar o processo. Um utilizador comum normalmente só pode enviar sinais a processos para os quais tem permissão, em geral com o mesmo UID.",
    "rubric": "0%: afirma que kill mata sempre; 50%: diz que envia sinais; 100%: diferencia tipos de sinais e refere permissões.",
    "source": "10 — Gestão de Processos Unix/Linux"
  },
  {
    "id": "D033",
    "type": "open",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Distingue fragmentação interna e externa com exemplos.",
    "solution": "Interna: espaço desperdiçado dentro de bloco atribuído maior do que o pedido. Externa: blocos livres dispersos que impedem uma alocação contígua apesar de espaço total suficiente.",
    "rubric": "0%: confunde fragmentações; 50%: define interna e externa; 100%: apresenta um exemplo correto de cada.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "D034",
    "type": "open",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Existem blocos livres, nesta ordem: 12 KB, 18 KB, 30 KB e 16 KB. Para um pedido de 15 KB, que bloco escolhem first fit e best fit? Justifica.",
    "solution": "First fit escolhe o primeiro bloco suficiente, 18 KB, porque 12 KB não chega. Best fit escolhe o menor bloco que acomoda o pedido, 16 KB. A ordem importa para first fit, enquanto best fit compara os tamanhos disponíveis.",
    "rubric": "0%: escolhe blocos insuficientes; 50%: aplica corretamente um dos algoritmos; 100%: indica a escolha de ambos e justifica pela ordem/tamanho.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "D035",
    "type": "open",
    "topic": "INTRODUÇÃO À GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Por que é necessária proteção de memória num sistema multiprogramado?",
    "solution": "Vários processos coexistem na RAM, mas não devem poder alterar livremente dados uns dos outros. A proteção por espaços de endereços e permissões evita interferências e melhora isolamento.",
    "rubric": "0%: ignora isolamento; 50%: menciona processos a coexistir; 100%: explica proteção de endereços e permissões.",
    "source": "11 — Introdução à Gestão de Memória"
  },
  {
    "id": "D036",
    "type": "open",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Distingue página e frame numa arquitetura com paginação.",
    "solution": "Página é bloco do endereço virtual; frame (moldura) é bloco físico na RAM. A tabela de páginas e a MMU associam páginas a frames.",
    "rubric": "0%: confunde páginas com frames; 50%: distingue virtual e físico; 100%: relaciona tamanhos, tabela de páginas e tradução.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "D037",
    "type": "open",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "Explica passo a passo como pode ser tratada uma page fault legítima.",
    "solution": "O CPU referencia página ausente, ocorre exceção, o SO valida acesso, obtém frame (eventualmente substitui outra página), carrega a página, atualiza tabela e retoma instrução.",
    "rubric": "0%: não descreve a falta de página; 50%: refere exceção e carregamento; 100%: inclui validação, eventual substituição, atualização e retoma.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "D038",
    "type": "open",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Explica copy-on-write e as suas vantagens na criação de processos com fork.",
    "solution": "Pai e filho partilham inicialmente páginas de leitura. Só quando um escreve numa página surge uma cópia privada. Poupa memória e evita copiar todas as páginas no momento do fork.",
    "rubric": "0%: diz que memória é sempre copiada imediatamente; 50%: explica partilha inicial; 100%: explica cópia na escrita e vantagem.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "D039",
    "type": "open",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Qual é a função da TLB e o que acontece num TLB miss?",
    "solution": "TLB guarda traduções recentes de páginas virtuais para frames, acelerando referências. Num miss procura-se tradução nas tabelas de páginas; miss na TLB não significa necessariamente page fault.",
    "rubric": "0%: confunde TLB miss com page fault; 50%: identifica cache de traduções; 100%: explica consulta à tabela e possibilidade de página residente.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "D040",
    "type": "open",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "O que é thrashing e como se relaciona com o working set?",
    "solution": "Thrashing é atividade excessiva de faltas de páginas e transferências que prejudica trabalho útil. Se os frames disponíveis são insuficientes para o working set, as páginas necessárias são expulsas e recarregadas repetidamente.",
    "rubric": "0%: não explica thrashing; 50%: descreve faltas excessivas; 100%: liga insuficiência de frames ao working set e ao baixo progresso.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "D041",
    "type": "open",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "dificil",
    "priority": false,
    "question": "Compara FIFO, LRU e algoritmo ótimo para substituição de páginas.",
    "solution": "FIFO retira a página mais antiga; LRU a menos recentemente utilizada; ótimo a cujo próximo uso está mais distante no futuro. O ótimo serve de referência teórica, pois requer conhecer o futuro.",
    "rubric": "0%: confunde as três políticas; 50%: distingue FIFO de LRU; 100%: caracteriza algoritmo ótimo e por que não é prático.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "D042",
    "type": "open",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Explica a anomalia de Belady e identifica um algoritmo onde pode ocorrer.",
    "solution": "A anomalia ocorre quando adicionar frames faz aumentar o número de faltas de página para a mesma sequência de referências. Pode ocorrer com FIFO.",
    "rubric": "0%: interpreta ao contrário; 50%: define aumento inesperado de faltas com mais frames; 100%: identifica FIFO e a mesma sequência de referências.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "D043",
    "type": "open",
    "topic": "ALGORITMOS DE GESTÃO DE MEMÓRIA",
    "difficulty": "medio",
    "priority": false,
    "question": "Como funciona a divisão e reunião de blocos no buddy system?",
    "solution": "Os pedidos são arredondados a potências de dois; um bloco maior divide-se sucessivamente em dois buddies até caber o pedido; ao libertar, buddies livres podem ser reunidos.",
    "rubric": "0%: não explica buddy; 50%: refere divisão em potências de dois; 100%: descreve arredondamento e coalescência de buddies livres.",
    "source": "13 — Algoritmos de Gestão de Memória"
  },
  {
    "id": "D044",
    "type": "open",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Distingue E/S programada por polling, E/S por interrupções e DMA.",
    "solution": "Polling faz o CPU consultar o estado; interrupções avisam o CPU do evento; DMA transfere blocos de dados entre periférico e memória sem cópia byte a byte pelo CPU.",
    "rubric": "0%: não distingue métodos; 50%: distingue polling e interrupções; 100%: acrescenta DMA e custos de CPU.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "D045",
    "type": "open",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "dificil",
    "priority": true,
    "question": "Compara dispositivos de bloco com dispositivos de carácter.",
    "solution": "Bloco: acesso por unidades endereçáveis, como disco; carácter: fluxo sequencial de dados, como teclado e impressora, tipicamente sem seek.",
    "rubric": "0%: troca os tipos; 50%: define ambos; 100%: dá exemplos e refere posicionamento por blocos ou fluxo sequencial.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "D046",
    "type": "open",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Para que servem buffers e spooling na gestão de E/S?",
    "solution": "Buffer absorve diferenças de ritmo e permite sobrepor transferências; spooling mantém trabalhos numa fila para processamento posterior por um dispositivo, como uma impressora.",
    "rubric": "0%: confunde técnicas; 50%: explica buffer ou fila de spooling; 100%: distingue ambos e dá exemplo de impressora.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "D047",
    "type": "open",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Por que motivo o SO usa device drivers em vez de controlar todos os dispositivos diretamente da mesma forma?",
    "solution": "Controladores têm características específicas. Os drivers conhecem esse hardware e oferecem ao sistema uma interface relativamente uniforme para operações de E/S.",
    "rubric": "0%: confunde controlador com driver; 50%: identifica hardware específico; 100%: explica tradução dos pedidos genéricos pelo driver.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "D048",
    "type": "open",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Distingue nome de ficheiro, inode e conteúdo dos blocos de dados num sistema Unix.",
    "solution": "Uma entrada de diretoria associa nome ao inode; o inode guarda metadados e referências aos blocos; os blocos guardam os bytes do ficheiro.",
    "rubric": "0%: confunde nome e inode; 50%: associa nome a inode; 100%: identifica metadados e referências aos blocos.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "D049",
    "type": "open",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "dificil",
    "priority": true,
    "question": "Compara hard link com symbolic link.",
    "solution": "Hard link é outro nome para o mesmo inode; symbolic link é um objeto separado que guarda caminho. Um symbolic link pode ficar pendente se o destino desaparecer; um hard link mantém referência ao inode.",
    "rubric": "0%: afirma que ambos contêm caminho; 50%: distingue inode de caminho; 100%: explica comportamento após remover destino.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "D050",
    "type": "open",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Descreve o ciclo open, read ou write, lseek e close.",
    "solution": "open devolve descritor; read/write transferem bytes; lseek altera a posição para ficheiros que suportam seek; close liberta a referência aberta. É necessário verificar retornos.",
    "rubric": "0%: não identifica chamadas; 50%: explica open e read/write; 100%: inclui lseek/close e verificação de erros.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "D051",
    "type": "open",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Explica o objetivo do journaling num sistema de ficheiros.",
    "solution": "O journaling regista operações relevantes antes de as aplicar definitivamente, para facilitar recuperação de consistência após falha. Não substitui backups nem garante impedir perda de todos os dados recentes.",
    "rubric": "0%: confunde journaling com backup; 50%: identifica diário de operações; 100%: explica recuperação de consistência e limites.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "D052",
    "type": "open",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Compara LOCK_SH, LOCK_EX e LOCK_UN no flock.",
    "solution": "LOCK_SH concede leitura partilhada; LOCK_EX exige exclusividade; LOCK_UN liberta um trinco. Vários leitores partilhados coexistem, escritor exclusivo não.",
    "rubric": "0%: confunde locks; 50%: identifica SH e EX; 100%: explica compatibilidade e libertação UN.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "D053",
    "type": "open",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "dificil",
    "priority": false,
    "question": "Por que o escritor não deve usar O_TRUNC antes de obter LOCK_EX?",
    "solution": "O_TRUNC pode apagar o conteúdo assim que open termina, antes de o escritor adquirir exclusividade; um leitor pode observar ficheiro vazio ou parcial. Truncar só após o trinco evita essa janela.",
    "rubric": "0%: ignora o risco de truncagem; 50%: identifica truncagem antes do lock; 100%: explica leitura de estado vazio/parcial e correção da ordem.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "D054",
    "type": "open",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "Explica por que flock em Linux é advisory e indica uma consequência.",
    "solution": "O trinco é cooperativo: só protege leitores e escritores que também pedem o trinco. Um programa que ignore flock pode ler/escrever enquanto outro detém um trinco.",
    "rubric": "0%: trata advisory como obrigatório universal; 50%: explica cooperação entre programas; 100%: dá exemplo de processo que ignora flock.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "D055",
    "type": "open",
    "topic": "TRINCOS DE FICHEIROS",
    "difficulty": "medio",
    "priority": false,
    "question": "O que faz LOCK_NB e como deve um programa reagir a EWOULDBLOCK?",
    "solution": "LOCK_NB evita ficar bloqueado na obtenção de um trinco. EWOULDBLOCK indica que já existe incompatibilidade; o programa pode tratar a espera, tentar depois ou usar chamada bloqueante.",
    "rubric": "0%: desconhece opção; 50%: explica tentativa não bloqueante; 100%: interpreta EWOULDBLOCK e sugere reação.",
    "source": "13.1 — File Locks"
  },
  {
    "id": "D056",
    "type": "open",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "medio",
    "priority": true,
    "question": "Um processo tem 4 KiB por página. Qual o número da página e deslocamento do endereço virtual 12345? Justifica.",
    "solution": "12345 = 3 × 4096 + 57. O número da página é 3 (indexação a partir de zero) e o deslocamento é 57 bytes.",
    "rubric": "0%: não realiza divisão; 50%: acerta página ou deslocamento; 100%: página 3, deslocamento 57 bytes e conta 12345 = 3×4096+57.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "D057",
    "type": "open",
    "topic": "MEMÓRIA VIRTUAL",
    "difficulty": "dificil",
    "priority": true,
    "question": "Explica porque um TLB miss não obriga a consultar o disco.",
    "solution": "Uma tradução ausente da TLB pode estar disponível na tabela de páginas, com a página presente na RAM. É uma consulta de tradução, não necessariamente um page fault nem uma operação de disco.",
    "rubric": "0%: afirma que TLB miss implica disco; 50%: identifica tabela de páginas; 100%: explica presença em RAM e diferença entre miss e page fault.",
    "source": "12 — Memória Virtual"
  },
  {
    "id": "D058",
    "type": "open",
    "topic": "ENTRADAS/SAÍDAS",
    "difficulty": "medio",
    "priority": true,
    "question": "Um disco transfere grandes blocos de dados. Justifica por que DMA pode ser vantajoso.",
    "solution": "O DMA evita que o CPU copie individualmente as unidades; o CPU configura a transferência e pode executar outras tarefas enquanto o controlador transfere dados.",
    "rubric": "0%: não explica vantagem; 50%: refere transferência controlada pelo DMA; 100%: identifica menor cópia pelo CPU e melhor aproveitamento do processador.",
    "source": "14 — Entradas/Saídas"
  },
  {
    "id": "D059",
    "type": "open",
    "topic": "SISTEMAS DE FICHEIROS",
    "difficulty": "medio",
    "priority": true,
    "question": "Porque é que apagar o nome de um ficheiro não implica necessariamente libertar imediatamente os seus dados?",
    "solution": "Um ficheiro pode ter vários hard links ou estar aberto por processos. Só quando deixam de existir referências relevantes é que o sistema pode libertar o inode e os blocos.",
    "rubric": "0%: ignora referências; 50%: identifica links ou descritores abertos; 100%: explica quando inode/blocos podem ser libertados.",
    "source": "15 — Sistemas de Ficheiros"
  },
  {
    "id": "D060",
    "type": "open",
    "topic": "SINCRONIZAÇÃO",
    "difficulty": "medio",
    "priority": true,
    "question": "Explica a diferença entre proteger uma secção crítica com mutex e ordenar tarefas com semáforo inicializado a zero.",
    "solution": "Mutex assegura exclusão mútua no acesso a dados; semáforo a zero permite que uma tarefa espere por uma sinalização de outra, estabelecendo uma ordem de execução.",
    "rubric": "0%: confunde exclusão com ordem; 50%: define mutex e sinalização; 100%: explica que semáforo zero bloqueia até post.",
    "source": "07 — Sincronização"
  },
  {
    "topic": "PROCESSOS UNIX/LINUX",
    "question": "Completa a condição para que apenas o processo filho execute printf.",
    "code": "pid_t pid = fork();\nif ( /* COMPLETAR */ ) {\n    printf(\"filho\\n\");\n}",
    "solution": "pid == 0",
    "rubric": "0%: outra condição; 50%: usa comparação com zero; 100%: escreve pid == 0 e explica os retornos de fork.",
    "id": "C001",
    "type": "code",
    "difficulty": "facil",
    "priority": false,
    "source": "10 — Gestão de Processos Unix/Linux",
    "explanation": "fork() devolve 0 no processo filho; no pai devolve o PID do filho e em falha devolve -1. Comparar pid == 0 garante que apenas o filho executa o printf."
  },
  {
    "topic": "PROCESSOS UNIX/LINUX",
    "question": "Indica a chamada POSIX que deve substituir /* ESPERAR */ para o pai aguardar pelo filho.",
    "code": "pid_t pid = fork();\nif (pid == 0) { _exit(0); }\nif (pid > 0) {\n    /* ESPERAR */\n}",
    "solution": "waitpid(pid, NULL, 0);",
    "rubric": "0%: não espera pelo filho; 50%: identifica waitpid; 100%: usa PID correto, NULL e opções 0.",
    "id": "C002",
    "type": "code",
    "difficulty": "medio",
    "priority": false,
    "source": "10 — Gestão de Processos Unix/Linux",
    "explanation": "waitpid(pid, NULL, 0) faz o pai esperar especificamente por esse filho e recolher a sua terminação. A ordem entre a saída do filho e a continuação do pai deixa de depender apenas do escalonador."
  },
  {
    "topic": "PROCESSOS UNIX/LINUX",
    "question": "Qual a saída deste programa e porquê? Assume que fork tem sucesso.",
    "code": "int x = 1;\npid_t p = fork();\nif (p == 0) { ++x; printf(\"%d\", x); fflush(stdout); _exit(0); }\nwaitpid(p, NULL, 0);\nprintf(\"%d\", x);",
    "solution": "Saída: 21 (sem separador). O filho incrementa a sua cópia de x para 2; fflush(stdout) garante que o carácter é enviado antes de _exit(0), que não descarrega buffers stdio; waitpid() faz o pai esperar e só depois imprimir o seu 1.",
    "rubric": "0%: saída incorreta sem raciocínio; 50%: acerta saída ou independência de x; 100%: explica separação de memória, waitpid e fflush antes de _exit.",
    "id": "C003",
    "type": "code",
    "difficulty": "medio",
    "priority": false,
    "source": "10 — Gestão de Processos Unix/Linux",
    "explanation": "Depois do fork(), pai e filho têm cópias lógicas separadas de x. O filho imprime 2, descarrega stdout com fflush() e chama _exit(); waitpid() obriga o pai a imprimir 1 depois, resultando em 21. Sem fflush(), _exit() poderia descartar a saída em buffer."
  },
  {
    "topic": "PROCESSOS UNIX/LINUX",
    "question": "Completa a linha para obter o PID do processo que está a executar.",
    "code": "#include <unistd.h>\nint main(void) {\n    pid_t pid = /* COMPLETAR */;\n    return pid < 0;\n}",
    "solution": "getpid()",
    "rubric": "0%: não usa a chamada correta; 50%: identifica getpid; 100%: usa getpid() sem argumentos e distingue do pai.",
    "id": "C004",
    "type": "code",
    "difficulty": "facil",
    "priority": false,
    "source": "10 — Gestão de Processos Unix/Linux",
    "explanation": "getpid() consulta o PID do processo que executa esta instrução, enquanto getppid() consulta o PID do pai. A função é declarada em unistd.h e não recebe argumentos; pode ser útil para identificar mensagens de processos criados por fork()."
  },
  {
    "topic": "THREADS",
    "question": "Completa a criação de uma thread que executa trabalhador e recebe o ponteiro para valor.",
    "code": "pthread_t tid;\nint valor = 5;\n/* COMPLETAR */\npthread_join(tid, NULL);",
    "solution": "pthread_create(&tid, NULL, trabalhador, &valor);",
    "rubric": "0%: parâmetros errados; 50%: usa pthread_create e função; 100%: indica os quatro argumentos na ordem certa.",
    "id": "C005",
    "type": "code",
    "difficulty": "medio",
    "priority": false,
    "source": "05 — Threads",
    "explanation": "pthread_create(&tid, NULL, trabalhador, &valor) recebe o endereço do identificador, atributos padrão, a função inicial e o argumento. A thread pode correr antes de a principal fazer join; o valor deve manter-se válido."
  },
  {
    "topic": "THREADS",
    "question": "Completa a instrução que aguarda pela terminação da thread.",
    "code": "pthread_t tid;\npthread_create(&tid, NULL, tarefa, NULL);\n/* COMPLETAR */",
    "solution": "pthread_join(tid, NULL);",
    "rubric": "0%: não sincroniza; 50%: usa pthread_join; 100%: indica tid e NULL na chamada correta.",
    "id": "C006",
    "type": "code",
    "difficulty": "medio",
    "priority": false,
    "source": "05 — Threads",
    "explanation": "pthread_join(tid, NULL) bloqueia a thread chamadora até tid terminar. É uma operação sobre threads, enquanto waitpid aguarda processos filhos."
  },
  {
    "topic": "THREADS",
    "question": "Duas threads incrementam contador. Acrescenta as duas operações de mutex nos locais indicados.",
    "code": "pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;\n/* LOCK */\ncontador++;\n/* UNLOCK */",
    "solution": "pthread_mutex_lock(&m);\ncontador++;\npthread_mutex_unlock(&m);",
    "rubric": "0%: não usa mutex; 50%: identifica lock e unlock; 100%: coloca ambos na ordem e locais corretos, com &m.",
    "id": "C007",
    "type": "code",
    "difficulty": "facil",
    "priority": false,
    "source": "05 — Threads",
    "explanation": "pthread_mutex_lock(&m) entra na região protegida; após contador++, pthread_mutex_unlock(&m) liberta o mutex. Todas as threads têm de usar o mesmo mutex para evitar perda de incrementos."
  },
  {
    "topic": "THREADS",
    "question": "Que declaração permite iniciar um mutex POSIX estático, sem chamar pthread_mutex_init?",
    "code": "pthread_mutex_t mutex = /* COMPLETAR */;",
    "solution": "PTHREAD_MUTEX_INITIALIZER",
    "rubric": "0%: macro incorreta; 50%: identifica inicialização estática; 100%: usa PTHREAD_MUTEX_INITIALIZER corretamente.",
    "id": "C008",
    "type": "code",
    "difficulty": "medio",
    "priority": false,
    "source": "05 — Threads",
    "explanation": "PTHREAD_MUTEX_INITIALIZER permite a inicialização estática de um pthread_mutex_t. Como alternativa existe pthread_mutex_init(), mas a pergunta pede especificamente a macro."
  },
  {
    "topic": "SINCRONIZAÇÃO",
    "question": "Completa a operação que faz o consumidor esperar até haver pelo menos um item.",
    "code": "sem_t itens;\nsem_init(&itens, 0, 0);\n/* CONSUMIDOR: COMPLETAR */\nretirar_item();",
    "solution": "sem_wait(&itens);",
    "rubric": "0%: retirar sem esperar; 50%: identifica sem_wait; 100%: usa sem_wait(&itens) antes da retirada e explica porquê.",
    "id": "C009",
    "type": "code",
    "difficulty": "medio",
    "priority": true,
    "source": "07 — Sincronização",
    "explanation": "O semáforo itens começa a zero, impedindo que o consumidor retire dados até um produtor executar sem_post(&itens). O wait deve preceder a retirada para evitar aceder a um buffer vazio."
  },
  {
    "topic": "SINCRONIZAÇÃO",
    "question": "O produtor colocou um elemento num buffer. Que instrução assinala a disponibilidade ao consumidor?",
    "code": "adicionar_item();\n/* COMPLETAR */",
    "solution": "sem_post(&itens);",
    "rubric": "0%: chamada errada; 50%: identifica sem_post; 100%: usa sem_post(&itens) após adicionar e explica a ordem.",
    "id": "C010",
    "type": "code",
    "difficulty": "facil",
    "priority": true,
    "source": "07 — Sincronização",
    "explanation": "Depois de colocar um item no buffer, sem_post(&itens) assinala uma nova unidade disponível, podendo desbloquear um consumidor. O sinal deve ocorrer depois da inserção efetiva."
  },
  {
    "topic": "SINCRONIZAÇÃO",
    "question": "Completa o valor inicial de semáforo para o padrão de sinalização A antes de B.",
    "code": "sem_t pronto;\nsem_init(&pronto, 0, /* VALOR */);\n/* B: sem_wait(&pronto); */\n/* A: sem_post(&pronto); */",
    "solution": "0",
    "rubric": "0%: valor que permite entrada imediata; 50%: indica zero; 100%: justifica o bloqueio até A sinalizar.",
    "id": "C011",
    "type": "code",
    "difficulty": "medio",
    "priority": true,
    "source": "07 — Sincronização",
    "explanation": "O valor inicial zero mantém a tarefa B bloqueada em sem_wait(&pronto) enquanto A não fizer sem_post(&pronto). É uma técnica de sincronização por evento, não de exclusão mútua."
  },
  {
    "topic": "SINCRONIZAÇÃO",
    "question": "Duas tarefas precisam dos mutexes A e B. Que alteração impede a espera circular básica?",
    "code": "/* T1 */ lock(A); lock(B); ...\n/* T2 */ lock(B); lock(A); ...",
    "solution": "Fazer ambas adquirir na mesma ordem, por exemplo lock(A) e depois lock(B). Libertar no fim.",
    "rubric": "0%: mantém ordem inversa; 50%: reconhece causa; 100%: propõe ordem global idêntica para ambas.",
    "id": "C012",
    "type": "code",
    "difficulty": "medio",
    "priority": true,
    "source": "07 — Sincronização",
    "explanation": "Se T1 espera por B enquanto T2 espera por A, cada uma pode deter um recurso de que a outra precisa. Obrigar ambas a adquirir A antes de B remove a espera circular básica."
  },
  {
    "topic": "TRINCOS DE FICHEIROS",
    "question": "Completa a chamada para obter um trinco partilhado no descritor fd.",
    "code": "int fd = open(\"dados.txt\", O_RDONLY);\n/* COMPLETAR */\nread(fd, buf, sizeof buf);",
    "solution": "flock(fd, LOCK_SH);",
    "rubric": "0%: lock incorreto; 50%: identifica LOCK_SH; 100%: usa flock(fd, LOCK_SH) e explica leitores cooperantes.",
    "id": "C013",
    "type": "code",
    "difficulty": "facil",
    "priority": false,
    "source": "13.1 — File Locks",
    "explanation": "flock(fd, LOCK_SH) solicita trinco partilhado e permite vários leitores, mas é incompatível com escritores que detenham LOCK_EX. O leitor deve adquiri-lo antes de ler e libertá-lo ao terminar."
  },
  {
    "topic": "TRINCOS DE FICHEIROS",
    "question": "Completa o trinco necessário para escrever de forma exclusiva.",
    "code": "int fd = open(\"dados.txt\", O_WRONLY);\nflock(fd, /* COMPLETAR */);\nwrite(fd, buf, n);",
    "solution": "LOCK_EX",
    "rubric": "0%: lock partilhado; 50%: escolhe LOCK_EX; 100%: explica exclusividade e duração do trinco.",
    "id": "C014",
    "type": "code",
    "difficulty": "medio",
    "priority": false,
    "source": "13.1 — File Locks",
    "explanation": "LOCK_EX exige exclusividade relativamente a outros trincos flock incompatíveis. A escrita deve manter o lock até terminar, e a truncagem não pode acontecer antes de o adquirir."
  },
  {
    "topic": "TRINCOS DE FICHEIROS",
    "question": "Que chamada liberta o trinco do descritor antes de close?",
    "code": "flock(fd, LOCK_SH);\n/* leitura */\n/* COMPLETAR */\nclose(fd);",
    "solution": "flock(fd, LOCK_UN);",
    "rubric": "0%: não liberta; 50%: indica LOCK_UN; 100%: usa flock(fd, LOCK_UN) antes de close.",
    "id": "C015",
    "type": "code",
    "difficulty": "medio",
    "priority": false,
    "source": "13.1 — File Locks",
    "explanation": "LOCK_UN liberta um trinco obtido com flock(), permitindo que outros processos avancem. A chamada usa o mesmo descritor protegido."
  },
  {
    "topic": "SISTEMAS DE FICHEIROS",
    "question": "Completa a chamada que abre ficheiro.txt apenas para leitura.",
    "code": "int fd = open(\"ficheiro.txt\", /* COMPLETAR */);",
    "solution": "O_RDONLY",
    "rubric": "0%: usa modo de escrita; 50%: identifica O_RDONLY; 100%: coloca a constante no segundo argumento de open.",
    "id": "C016",
    "type": "code",
    "difficulty": "facil",
    "priority": true,
    "source": "15 — Sistemas de Ficheiros",
    "explanation": "O_RDONLY pede acesso apenas para leitura. Em caso de sucesso, open devolve um descritor a usar em read() e depois close(); em falha devolve -1."
  },
  {
    "topic": "SISTEMAS DE FICHEIROS",
    "question": "Completa lseek para posicionar o descritor no byte 16 a partir do início.",
    "code": "off_t pos = lseek(fd, /* offset */, /* whence */);",
    "solution": "16, SEEK_SET. A chamada completa é lseek(fd, 16, SEEK_SET);, posicionando o descritor 16 bytes após o início do ficheiro.",
    "rubric": "0%: offset e origem errados; 50%: indica 16 ou SEEK_SET; 100%: preenche 16, SEEK_SET na chamada.",
    "id": "C017",
    "type": "code",
    "difficulty": "medio",
    "priority": true,
    "source": "15 — Sistemas de Ficheiros",
    "explanation": "SEEK_SET define o início do ficheiro como origem do offset. O valor 16 posiciona a descrição de ficheiro aberta no byte de índice 16; lseek devolve o offset resultante ou -1 em erro."
  },
  {
    "topic": "SISTEMAS DE FICHEIROS",
    "question": "Um read devolve zero. Explica o significado e corrige a condição de paragem.",
    "code": "ssize_t n = read(fd, buf, 8);\nif (/* COMPLETAR */) break;",
    "solution": "if (n == 0) break; // EOF. Para n < 0, tratar erro separadamente.",
    "rubric": "0%: condição de paragem errada; 50%: testa n == 0; 100%: reconhece EOF e tratamento de n < 0.",
    "id": "C018",
    "type": "code",
    "difficulty": "medio",
    "priority": true,
    "source": "15 — Sistemas de Ficheiros",
    "explanation": "read() devolve 0 quando atinge o fim do fluxo sem dados adicionais. Um retorno -1 indica erro e deve ser tratado separadamente, não confundido com EOF."
  },
  {
    "topic": "INTRODUÇÃO A C/POSIX",
    "question": "Completa a expressão que testa se o utilizador passou exatamente um argumento além do nome do programa.",
    "code": "int main(int argc, char **argv) {\n  if (/* COMPLETAR */) return 2;\n  return 0;\n}",
    "solution": "argc != 2",
    "rubric": "0%: confunde argumentos; 50%: diz argc 2; 100%: escreve argc != 2 e explica argv[0].",
    "id": "C019",
    "type": "code",
    "difficulty": "facil",
    "priority": false,
    "source": "05.1 — Introdução à programação em C",
    "explanation": "argc inclui normalmente o nome do programa em argv[0]. Para receber exatamente um argumento adicional, o total tem de ser 2; por isso, o ramo de erro deve usar argc != 2."
  },
  {
    "topic": "MEMÓRIA VIRTUAL",
    "question": "Uma página tem 4096 bytes. Calcula o número da página e o deslocamento do endereço virtual 8197.",
    "code": "/* página = endereco / 4096; deslocamento = endereco % 4096 */",
    "solution": "Página 2; deslocamento 5 bytes, porque 8197 = 2 × 4096 + 5.",
    "rubric": "0%: quociente/resto errados; 50%: acerta um resultado; 100%: página 2, deslocamento 5 e cálculo correto.",
    "id": "C020",
    "type": "code",
    "difficulty": "medio",
    "priority": true,
    "source": "12 — Memória Virtual",
    "explanation": "O tamanho da página é 4096 bytes; 8197 dividido por 4096 dá quociente inteiro 2 e resto 5. A página tem índice 2, contando de zero, e deslocamento 5 bytes."
  }
];
const TOPIC_SUMMARIES = {
 "INTRODUÇÃO AOS SISTEMAS OPERATIVOS": "Esta é uma área destacada pelo professor para a frequência.\n\nCONCEITOS-CHAVE\n• Sistema operativo: Software que gere os recursos do computador e disponibiliza serviços às aplicações.\n• Kernel: Componente central do sistema operativo que executa operações privilegiadas.\n• Modo utilizador: Modo de execução com privilégios limitados para as aplicações.\n• Modo núcleo: Modo em que se podem executar instruções privilegiadas e controlar o hardware.\n• System call: Mecanismo controlado pelo qual uma aplicação solicita um serviço ao sistema operativo.\n• Shell: Interpretador de comandos que permite ao utilizador interagir com o sistema operativo.\n• Abstração de hardware: Representação lógica uniforme que oculta detalhes físicos dos dispositivos.\n• Multiprogramação: Manutenção de vários programas em memória para aproveitar o CPU quando algum bloqueia.\n• Time sharing: Distribuição do tempo de CPU entre várias tarefas para permitir uso interativo.\n• Interrupção: Evento que desvia o fluxo de execução para uma rotina de tratamento apropriada.\n• Trap: Transferência síncrona de controlo para o núcleo, frequentemente causada por uma chamada ao sistema.\n• Virtualização de recursos: Apresentação de recursos lógicos, como processos e ficheiros, sobre recursos físicos.\n• Fiabilidade do SO: Capacidade de manter o funcionamento correto apesar de erros ou falhas.\n\nFonte: 01 — Introdução aos Sistemas Operativos (material das aulas, 2026/27).",
 "SISTEMA COMPUTACIONAL": "Esta é uma área destacada pelo professor para a frequência.\n\nCONCEITOS-CHAVE\n• Barramento: Canal de comunicação através do qual componentes do sistema trocam dados e sinais.\n• Controlador de dispositivo: Hardware que comanda um periférico e fornece uma interface ao computador.\n• Device driver: Software que comunica com o controlador e apresenta uma interface ao sistema operativo.\n• Program counter: Registo que identifica a próxima instrução a executar.\n• Stack pointer: Registo que aponta para a posição atual do topo da pilha.\n• Ciclo de instrução: Sequência de busca, descodificação e execução de instruções pelo processador.\n• Cache L1: Nível de cache normalmente mais próximo do núcleo e com acesso mais rápido.\n• Localidade temporal: Tendência para voltar a aceder a dados utilizados recentemente.\n• Localidade espacial: Tendência para aceder a endereços próximos dos utilizados recentemente.\n• DMA: Transferência direta entre dispositivo e memória sem o CPU copiar cada unidade de dados.\n• Interrupção de hardware: Notificação originada por um dispositivo ou controlador para chamar a atenção do CPU.\n• Hierarquia de memória: Organização de armazenamento por níveis de velocidade, capacidade e custo.\n• Memória não volátil: Armazenamento que conserva os dados mesmo depois de deixar de receber energia.\n\nFonte: 02 — Sistema Computacional (material das aulas, 2026/27).",
 "ORGANIZAÇÃO DOS SO": "Esta é uma área destacada pelo professor para a frequência.\n\nCONCEITOS-CHAVE\n• Núcleo monolítico: Arquitetura em que muitos serviços do sistema operativo executam no espaço privilegiado.\n• Microkernel: Arquitetura que mantém no núcleo um conjunto reduzido de mecanismos essenciais.\n• SO em camadas: Organização de componentes em níveis com interfaces e responsabilidades distintas.\n• Módulo de kernel: Componente que pode acrescentar funcionalidades ao núcleo sem recompilar todo o sistema.\n• Máquina virtual: Ambiente que apresenta hardware virtualizado a um sistema operativo convidado.\n• Hipervisor: Software responsável por criar e gerir máquinas virtuais.\n• Sistema de tempo real: Sistema cujo funcionamento correto depende também do cumprimento de prazos.\n• Hard real-time: Modelo em que falhar um prazo temporal constitui falha do sistema.\n• Soft real-time: Modelo em que atrasos ocasionais são toleráveis, embora indesejáveis.\n• Sistema embebido: Sistema computacional integrado num equipamento para executar funções específicas.\n• Sistema aberto: Sistema que disponibiliza o código-fonte sob condições de licença próprias.\n• Biblioteca de sistema: Conjunto de funções que oferece às aplicações uma interface para serviços do sistema.\n• Proteção por privilégios: Separação de operações permitidas em função do modo de execução.\n\nFonte: 03 — Organização dos SO (material das aulas, 2026/27).",
 "PROCESSOS": "CONCEITOS-CHAVE\n• Programa: Entidade passiva que contém instruções, normalmente guardada num ficheiro.\n• Processo: Instância ativa de um programa, com estado e recursos de execução.\n• PCB: Estrutura do SO com informação sobre o estado e o contexto de um processo.\n• Estado ready: Estado de processo que pode executar mas aguarda atribuição do CPU.\n• Estado running: Estado de processo cujas instruções estão a ser executadas pelo CPU.\n• Estado blocked: Estado de processo que aguarda a ocorrência de um evento.\n• Estado terminated: Estado de processo cuja execução já terminou.\n• Mudança de contexto: Operação de guardar o estado de uma tarefa e restaurar o estado de outra.\n• Escalonador: Componente que decide qual a tarefa pronta que deve executar a seguir.\n• Pseudoconcorrência: Alternância rápida entre tarefas que dá aparência de simultaneidade num único núcleo.\n• Processo filho: Processo criado por outro processo, designado processo pai.\n• PID: Número que identifica uma tarefa ou processo no sistema.\n• Espaço de endereçamento: Conjunto de endereços de memória que um processo pode referenciar.\n\nFonte: 04 — Processos (material das aulas, 2026/27).",
 "INTRODUÇÃO A C/POSIX": "CONCEITOS-CHAVE\n• main(): Ponto de entrada convencional da execução de um programa C.\n• argc: Número de argumentos recebidos por main, incluindo o nome do programa.\n• argv: Vetor de strings com os argumentos da linha de comandos.\n• printf(): Função de saída formatada para a saída padrão.\n• perror(): Função que apresenta uma mensagem associada ao erro indicado por errno.\n• errno: Variável ou macro de acesso ao código de erro de operações do sistema.\n• Compilação com gcc: Processo de transformar código-fonte C num executável usando o compilador.\n• -Wall -Wextra: Opções do compilador que ativam avisos úteis sobre possíveis problemas no código.\n• return 0 em main: Indicação convencional de que o programa terminou com sucesso.\n• Descritor de ficheiro: Inteiro usado por um processo para identificar uma entrada da sua tabela de ficheiros abertos.\n• ssize_t: Tipo inteiro com sinal usado frequentemente para valores devolvidos por read e write.\n• size_t: Tipo inteiro sem sinal adequado à representação de dimensões de objetos.\n• Cabeçalho .h: Ficheiro que agrupa declarações, macros e interfaces reutilizáveis em C.\n\nFonte: 05.1 — Introdução à programação em C (material das aulas, 2026/27).",
 "THREADS": "CONCEITOS-CHAVE\n• Thread: Fluxo de execução dentro de um processo, com contador de programa e pilha próprios.\n• Pthreads: Interface POSIX para criar e gerir threads.\n• pthread_create(): Função que inicia a execução de uma nova thread.\n• pthread_join(): Função que espera pela terminação de uma thread juntável.\n• pthread_exit(): Função que termina a thread que a invoca.\n• Memória partilhada entre threads: Característica pela qual threads de um processo usam o mesmo espaço de endereços.\n• Pilha por thread: Área de memória própria de cada thread usada nas chamadas e variáveis automáticas.\n• Kernel thread: Thread conhecida e escalonada diretamente pelo núcleo.\n• User thread: Thread gerida em espaço de utilizador, sem necessariamente ter escalonamento individual pelo núcleo.\n• Paralelismo real: Execução simultânea de instruções em núcleos ou processadores distintos.\n• Condição de corrida entre threads: Erro dependente da ordem de acessos concorrentes a dados comuns.\n• Thread detached: Thread cujos recursos são recuperados automaticamente após terminar, sem join.\n• Contexto de thread: Estado privado que inclui registos, contador de programa e pilha.\n\nFonte: 05 — Threads (material das aulas, 2026/27).",
 "CONCORRÊNCIA": "CONCEITOS-CHAVE\n• IPC: Mecanismos que permitem aos processos trocar dados e coordenar ações.\n• Memória partilhada: Região acessível por mais de um processo para comunicação de dados.\n• Troca de mensagens: Modelo de comunicação em que os participantes enviam e recebem mensagens.\n• Race condition: Situação em que o resultado depende da ordem imprevisível de operações concorrentes.\n• Secção crítica: Trecho de código que manipula recursos partilhados e requer coordenação.\n• Exclusão mútua: Propriedade que impede entradas simultâneas incompatíveis numa secção crítica.\n• Busy waiting: Espera por uma condição através de verificações repetidas que consomem CPU.\n• Starvation: Espera indefinida de uma tarefa porque outras continuam a ser favorecidas.\n• Deadlock: Bloqueio permanente de tarefas que aguardam condições ou recursos uns dos outros.\n• Progresso: Propriedade de que uma decisão de entrada numa região crítica livre não é adiada indefinidamente.\n• Espera limitada: Propriedade de existir um limite para as ultrapassagens antes de uma tarefa entrar na região crítica.\n• Atomicidade: Propriedade de uma operação ser observada como indivisível perante concorrência.\n• Operação test-and-set: Instrução atómica que pode ser usada na implementação de exclusão mútua.\n\nFonte: 06 — Concorrência (material das aulas, 2026/27).",
 "SINCRONIZAÇÃO": "Esta é uma área destacada pelo professor para a frequência.\n\nCONCEITOS-CHAVE\n• Semáforo: Objeto de sincronização com contador e operações atómicas de espera e sinalização.\n• sem_wait(): Operação que decrementa o semáforo quando possível ou bloqueia à espera de disponibilidade.\n• sem_post(): Operação que incrementa ou assinala o semáforo, podendo desbloquear uma tarefa.\n• Semáforo binário: Semáforo cujo estado útil se limita habitualmente a zero ou um.\n• Semáforo contador: Semáforo que permite representar várias unidades disponíveis de um recurso.\n• Mutex: Mecanismo de exclusão mútua para proteger uma região crítica.\n• Rendezvous: Padrão em que duas tarefas se sincronizam antes de prosseguirem além de certos pontos.\n• Barreira: Ponto de sincronização onde todas as tarefas do grupo devem chegar antes de avançarem.\n• Produtor-consumidor: Problema de sincronização entre quem acrescenta dados a um buffer e quem os retira.\n• Leitores-escritores: Problema de coordenação entre leituras simultâneas e modificações exclusivas.\n• Inversão de prioridades: Situação em que uma tarefa prioritária espera por recurso detido por outra menos prioritária.\n• Espera circular: Condição de deadlock em que tarefas formam um ciclo de dependências por recursos.\n• Inicialização de semáforo a zero: Configuração útil para sinalização quando uma tarefa deve esperar por um evento futuro.\n\nFonte: 07 — Sincronização (material das aulas, 2026/27).",
 "MONITORES": "CONCEITOS-CHAVE\n• Monitor: Abstração que encapsula estado partilhado e procedimentos protegidos por exclusão mútua.\n• Variável de condição: Mecanismo para esperar até que um estado relevante possa ser satisfeito.\n• condition.wait(): Operação que coloca a tarefa em espera e liberta temporariamente o acesso ao monitor.\n• condition.signal(): Operação que avisa uma tarefa que aguarda numa variável de condição.\n• Reverificar condição após wait: Prática necessária porque a condição pode ter mudado quando a tarefa retoma.\n• Mesa dos filósofos: Problema clássico de sincronização que ilustra bloqueios na obtenção de recursos.\n• Barbeiro adormecido: Problema clássico que modela um prestador de serviço, clientes e espera limitada.\n• Buffer limitado: Estrutura com capacidade fixa que exige coordenação entre produção e consumo.\n• Semântica Mesa: Variante em que a tarefa acordada compete novamente pelo monitor antes de continuar.\n• Semântica Hoare: Variante em que uma sinalização transfere imediatamente o controlo para a tarefa acordada.\n• Monitor Java: Construção associada a synchronized e aos mecanismos wait/notify.\n• Sinalização perdida: Situação que se evita mantendo o estado da condição explicitamente e verificando-o num ciclo.\n• Exclusividade no monitor: Garantia de que somente uma thread executa procedimentos protegidos de cada vez.\n\nFonte: 08 — Monitores (material das aulas, 2026/27).",
 "ESCALONAMENTO": "CONCEITOS-CHAVE\n• FCFS: Algoritmo de escalonamento que serve processos pela ordem de chegada.\n• SJF: Algoritmo que escolhe primeiro o trabalho com menor duração estimada.\n• SRTF: Versão preemptiva de menor trabalho restante.\n• Round Robin: Algoritmo que atribui um quantum de CPU e roda pelos processos prontos.\n• Quantum: Intervalo máximo de execução contínua concedido antes de uma preempção por tempo.\n• Escalonamento preemptivo: Modelo em que o sistema pode retirar o CPU a uma tarefa executável.\n• Escalonamento não preemptivo: Modelo em que a tarefa mantém o CPU até terminar ou bloquear voluntariamente.\n• Throughput: Número de trabalhos concluídos por unidade de tempo.\n• Turnaround time: Tempo desde a chegada de um trabalho até à sua conclusão.\n• Tempo de espera: Tempo total em que um processo permanece pronto sem executar.\n• Tempo de resposta: Intervalo entre a chegada de um pedido e o primeiro atendimento da CPU.\n• Aging: Técnica que aumenta gradualmente a prioridade de tarefas à espera para reduzir starvation.\n• Dispatcher: Mecanismo que efetua a passagem do CPU para a tarefa escolhida pelo escalonador.\n\nFonte: 09 — Escalonamento (material das aulas, 2026/27).",
 "PROCESSOS UNIX/LINUX": "CONCEITOS-CHAVE\n• fork(): Chamada ao sistema que cria um processo filho.\n• execve(): Chamada que substitui a imagem do processo atual por um novo programa.\n• wait(): Operação do pai que espera por uma alteração do estado de um filho e recolhe a sua terminação.\n• waitpid(): Operação que permite esperar por um processo filho específico e recolher o estado.\n• getpid(): Função que devolve o identificador do processo que a invoca.\n• getppid(): Função que devolve o identificador do processo pai.\n• kill(): Chamada ao sistema que envia um sinal a um processo ou grupo de processos.\n• SIGKILL: Sinal cuja ação é terminar o processo e que não pode ser intercetado ou ignorado.\n• SIGTERM: Sinal que solicita a terminação e que pode ser tratado pela aplicação.\n• Zombie: Processo terminado cujo estado de saída ainda não foi recolhido pelo pai.\n• Órfão: Processo cujo pai terminou antes dele, ficando sujeito a adoção por outro processo.\n• Copy-on-write no fork: Técnica que adia a cópia de páginas partilhadas até uma escrita.\n• Exit status: Valor que comunica ao processo pai o resultado da terminação de um filho.\n\nFonte: 10 — Gestão de Processos Unix/Linux (material das aulas, 2026/27).",
 "INTRODUÇÃO À GESTÃO DE MEMÓRIA": "CONCEITOS-CHAVE\n• Memória principal: RAM na qual residem as instruções e os dados em utilização.\n• Memória secundária: Armazenamento persistente, como SSD ou disco, normalmente acedido por blocos.\n• Endereço físico: Localização efetiva na memória principal.\n• Endereço lógico: Endereço gerado pelo processo e sujeito a tradução conforme o esquema de memória.\n• Proteção de memória: Mecanismo que impede acessos não autorizados a regiões de outros processos.\n• Relocação: Capacidade de executar um programa em endereços diferentes dos originalmente previstos.\n• Partição fixa: Divisão da memória em regiões de dimensão previamente determinada.\n• Partição variável: Divisão da memória em regiões adaptadas ao tamanho dos pedidos.\n• Fragmentação interna: Espaço desperdiçado dentro de uma região já alocada.\n• Fragmentação externa: Memória livre dispersa em blocos pequenos, potencialmente insuficientes para um pedido contíguo.\n• Swapping: Transferência de processos ou regiões entre a memória principal e o armazenamento secundário.\n• First fit: Algoritmo que coloca um pedido no primeiro bloco livre suficientemente grande.\n• Best fit: Algoritmo que procura o menor bloco livre onde o pedido caiba.\n\nFonte: 11 — Introdução à Gestão de Memória (material das aulas, 2026/27).",
 "MEMÓRIA VIRTUAL": "Esta é uma área destacada pelo professor para a frequência.\n\nCONCEITOS-CHAVE\n• MMU: Unidade de hardware que traduz endereços virtuais em endereços físicos.\n• Memória virtual: Abstração que separa os endereços usados pelos processos da organização da RAM física.\n• Página: Bloco de dimensão fixa do espaço de endereçamento virtual.\n• Frame: Bloco de dimensão fixa da memória física destinado a receber uma página.\n• Tabela de páginas: Estrutura que associa páginas virtuais a frames físicos e guarda metadados.\n• TLB: Cache de traduções recentes de endereços virtuais para físicos.\n• Page fault: Exceção desencadeada quando uma referência exige intervenção do sistema de memória.\n• Demand paging: Técnica que carrega páginas apenas quando são efetivamente necessárias.\n• Page replacement: Escolha de uma página para expulsar quando é preciso libertar um frame.\n• Copy-on-write: Partilha de páginas de leitura até que uma escrita exija criar uma cópia privada.\n• Thrashing: Degradação em que o sistema gasta demasiado tempo em faltas e transferências de páginas.\n• Working set: Conjunto de páginas utilizadas recentemente por um processo numa janela temporal.\n• Bit dirty: Indicador de que uma página foi alterada e pode precisar de escrita antes da substituição.\n\nFonte: 12 — Memória Virtual (material das aulas, 2026/27).",
 "ALGORITMOS DE GESTÃO DE MEMÓRIA": "CONCEITOS-CHAVE\n• FIFO de páginas: Algoritmo que substitui a página há mais tempo residente segundo a fila de chegada.\n• LRU: Algoritmo que escolhe para substituição a página menos recentemente utilizada.\n• Ótimo de Belady: Algoritmo teórico que expulsa a página cujo próximo uso está mais distante no futuro.\n• Anomalia de Belady: Possibilidade de mais frames provocarem mais falhas de página em certos algoritmos como FIFO.\n• Second chance: Variação de FIFO que consulta o bit de referência antes de expulsar uma página.\n• Clock: Implementação circular de segunda oportunidade para escolher páginas a substituir.\n• Buddy system: Alocador que divide e junta blocos em potências de dois.\n• Worst fit: Algoritmo de alocação que escolhe o maior bloco livre disponível.\n• Next fit: Variante de first fit que retoma a procura a partir da posição anterior.\n• Fragmentação no buddy: Desperdício possível quando um pedido é arredondado para uma potência de dois.\n• Page replacement local: Substituição que escolhe páginas pertencentes ao mesmo processo.\n• Page replacement global: Substituição que pode escolher páginas de diferentes processos.\n• Pré-paginação: Carregamento antecipado de páginas que se prevê virem a ser utilizadas.\n\nFonte: 13 — Algoritmos de Gestão de Memória (material das aulas, 2026/27).",
 "ENTRADAS/SAÍDAS": "Esta é uma área destacada pelo professor para a frequência.\n\nCONCEITOS-CHAVE\n• Dispositivo de bloco: Dispositivo que transfere unidades endereçáveis de dados, como um disco.\n• Dispositivo de carácter: Dispositivo que comunica um fluxo de caracteres, normalmente sem seek.\n• Polling: Consulta repetida do estado de um dispositivo para detetar disponibilidade.\n• E/S orientada a interrupções: Modelo em que o controlador sinaliza ao CPU que um evento ou operação ocorreu.\n• DMA em E/S: Mecanismo para mover dados entre dispositivo e memória com intervenção reduzida do CPU.\n• Buffer: Área temporária usada para absorver diferenças de ritmo entre produtor e consumidor de dados.\n• Spooling: Colocação de trabalhos numa fila para processamento posterior por um dispositivo.\n• Device driver de E/S: Camada de software que apresenta operações uniformes sobre um controlador.\n• E/S síncrona: Operação em que a execução aguarda a conclusão antes de prosseguir no ponto de chamada.\n• E/S assíncrona: Operação que permite prosseguir e receber indicação da conclusão mais tarde.\n• Memory-mapped I/O: Técnica de acesso aos registos do dispositivo através do espaço de endereços de memória.\n• Interrupção de E/S: Evento que informa o sistema de uma mudança de estado de um periférico.\n• Throughput de E/S: Quantidade de dados transferidos por unidade de tempo.\n\nFonte: 14 — Entradas/Saídas (material das aulas, 2026/27).",
 "SISTEMAS DE FICHEIROS": "Esta é uma área destacada pelo professor para a frequência.\n\nCONCEITOS-CHAVE\n• Ficheiro: Abstração de dados persistentes identificados por um nome e metadados.\n• Diretoria: Estrutura que associa nomes a entradas de ficheiros e organiza o espaço de nomes.\n• Inode: Estrutura Unix que guarda metadados do ficheiro e referências aos blocos de dados.\n• Caminho absoluto: Identificação de ficheiro a partir da raiz do sistema de ficheiros.\n• Caminho relativo: Identificação de ficheiro interpretada a partir da diretoria de trabalho atual.\n• Hard link: Outra entrada de diretoria que referencia o mesmo inode de um ficheiro.\n• Symbolic link: Ficheiro especial que contém um caminho para outro objeto.\n• Descritor de ficheiro aberto: Número usado por um processo para referenciar a sua entrada de ficheiro aberta.\n• open(): Chamada que abre um ficheiro e devolve um descritor ou um erro.\n• read(): Chamada que tenta ler bytes de um descritor para um buffer de memória.\n• write(): Chamada que tenta enviar bytes de um buffer para um descritor.\n• lseek(): Chamada que altera a posição de leitura ou escrita de um ficheiro com seek.\n• Journaling: Registo de alterações destinado a facilitar a recuperação de consistência após falhas.\n\nFonte: 15 — Sistemas de Ficheiros (material das aulas, 2026/27).",
 "TRINCOS DE FICHEIROS": "CONCEITOS-CHAVE\n• flock(): Chamada Linux para aplicar e libertar trincos advisory em ficheiros.\n• LOCK_SH: Pedido de trinco partilhado que permite vários leitores simultâneos.\n• LOCK_EX: Pedido de trinco exclusivo que impede outros trincos incompatíveis.\n• LOCK_UN: Pedido que liberta um trinco anteriormente adquirido.\n• LOCK_NB: Modificador que solicita tentativa sem ficar à espera do trinco.\n• EWOULDBLOCK: Erro que indica que uma operação não bloqueante teria de aguardar.\n• Trinco advisory: Mecanismo cooperativo que só protege os acessos de programas que respeitam os trincos.\n• Trinco exclusivo de escrita: Trinco que deve abranger toda a atualização para impedir leituras parciais.\n• Trinco partilhado de leitura: Trinco que permite verificações concorrentes, mas espera por escritores exclusivos.\n• Ordem open-lock-read-unlock-close: Sequência de acesso protegido que obtém o trinco antes de ler o ficheiro.\n• O_TRUNC antes de LOCK_EX: Erro de desenho que pode truncar dados antes da aquisição do trinco exclusivo.\n• Descritor herdado após fork: Descritor que no filho referencia a mesma descrição de ficheiro aberta herdada do pai.\n• flock com LOCK_EX | LOCK_NB: Tentativa de obter exclusividade imediatamente, falhando se houver trincos incompatíveis.\n\nFonte: 13.1 — File Locks (material das aulas, 2026/27)."
};
