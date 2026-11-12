// Edite os textos, perguntas e respostas aqui. Assim o conteúdo fica separado da lógica do jogo.
const chapters = [
  {
    kicker: "PRÓLOGO",
    title: "Dois lugares, uma conexão",
    subtitle: "Às vezes, as melhores histórias começam sem avisar.",
    icon: "💻",
    text: "Em lugares diferentes do Brasil, São Paulo e São Bento, duas rotinas se cruzaram por causa do trabalho. A gente trabalhava remotamente na Accenture, e tudo começou quando eu pedia sua ajuda com algumas coisas. Você sempre me ajudava de prontidão.\\n\\nNaquele momento eu não imaginava que uma conversa de trabalho poderia abrir caminho para tantas lembranças bonitas.",
    extra: "Uma dúvida aqui, uma conversa ali… e, sem perceber, a gente começou a construir algo nosso.",
    quiz: {
      question: "Onde nossas primeiras conversas começaram?",
      options: ["Em uma viagem", "No trabalho", "Em uma festa de São João"],
      answer: 1,
      success: "Acertou, Bombom! Nossa história começou no trabalho. ♥"
    }
  },
  {
    kicker: "CAPÍTULO 01 · JUNHO",
    title: "O convite que mudou tudo",
    subtitle: "São João, Paraíba — nosso primeiro encontro.",
    icon: "🎏",
    text: "Em junho, durante o São João da Paraíba, você me chamou para passar uma semana aí, na sua casa, em São Bento. Foi quando finalmente saímos das telas e nos encontramos pessoalmente.\\n\\nVieram as festas de São João, os peixes na casa da sua irmã e tantos momentos que fizeram aquela semana ser maravilhosa.",
    extra: "Mas existe uma lembrança que guardo com um carinho especial: as cinco horas de carro de João Pessoa até São Bento. A gente passou o caminho inteiro conversando e rindo. Cinco horas que pareceram muito menos.",
    quiz: {
      question: "Qual foi uma das lembranças mais especiais daquela viagem?",
      options: ["As cinco horas conversando e rindo no carro", "Uma partida de videogame", "Uma tarde inteira no shopping"],
      answer: 0,
      success: "Isso! Eu repetiria aquelas cinco horas sem pensar duas vezes. ♥"
    }
  },
  {
    kicker: "CAPÍTULO 02 · AGOSTO",
    title: "Dessa vez, foi você quem me chamou",
    subtitle: "Ouro Preto — mais uma cidade, mais lembranças.",
    icon: "🏘️",
    text: "Em agosto, você estava de férias e foi para Ouro Preto, em Minas Gerais. E me chamou para ir também.\\n\\nFoi mais uma oportunidade de estar perto, conhecer um lugar novo e perceber como até os momentos mais simples ficam especiais quando estamos juntos.",
    extra: "A distância continuava existindo no mapa, mas cada encontro fazia ela parecer menor.",
    quiz: {
      question: "Para qual cidade você me chamou nas suas férias de agosto?",
      options: ["Belo Horizonte", "Ouro Preto", "São Bento"],
      answer: 1,
      success: "Ouro Preto! Mais um capítulo que eu guardo com carinho. ♥"
    }
  },
  {
    kicker: "CAPÍTULO 03 · OUTUBRO",
    title: "Um mês de aventuras",
    subtitle: "Chapada Diamantina — paisagens que viraram lembranças.",
    icon: "🏞️",
    text: "Em outubro, tivemos a alegria de passar um mês juntos. E que mês! Fomos conhecer a Chapada Diamantina, encaramos a trilha da Fumacinha e descobrimos lugares incríveis.\\n\\nA Gruta Azul também entrou para a nossa coleção de memórias. Cada paisagem parecia guardar um pedacinho daquele tempo que tivemos juntos.",
    extra: "Não era só sobre conhecer lugares bonitos. Era sobre ter você ali para dividir cada descoberta.",
    quiz: {
      question: "Qual trilha fizemos na Chapada Diamantina?",
      options: ["Trilha do Ouro", "Trilha da Fumacinha", "Trilha do Sol"],
      answer: 1,
      success: "A Fumacinha! Uma aventura e tanto para guardar na memória. ♥"
    }
  },
  {
    kicker: "CAPÍTULO 04 · SERRA DOURADA",
    title: "Um pedacinho do meu mundo",
    subtitle: "Conhecer minha família foi uma parte especial dessa história.",
    icon: "🏡",
    text: "Depois de tantas descobertas, também fomos para Serra Dourada, para você conhecer minha família.\\n\\nFoi especial poder dividir com você um pedacinho da minha vida, das minhas raízes e das pessoas que fazem parte da minha história.",
    extra: "Aos poucos, a gente não conhece apenas novos lugares. Também conhece os mundos um do outro.",
    quiz: {
      question: "O que você foi conhecer comigo em Serra Dourada?",
      options: ["Meu trabalho", "Minha família", "Minha faculdade"],
      answer: 1,
      success: "Minha família! E foi muito bom ter você conhecendo esse lado da minha vida. ♥"
    }
  },
  {
    kicker: "CAPÍTULO FINAL",
    title: "Ainda temos o mundo inteiro",
    subtitle: "E eu quero descobrir muitos outros lugares ao seu lado.",
    icon: "🌌",
    text: "Quando olho para trás, vejo muito mais do que cidades e viagens. Vejo conversas que começaram por acaso, convites, reencontros, risadas e momentos que se tornaram importantes para mim.\\n\\nA nossa história ainda está sendo escrita. Ainda existem estradas para percorrer, lugares para conhecer, planos para realizar e muitos aniversários para comemorar.",
    extra: "Obrigado por fazer parte dessa aventura, Bombom. Agora, chegou a hora de abrir sua surpresa final.",
    quiz: null
  }
];
