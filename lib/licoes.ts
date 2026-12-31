import type { Licao, Slug } from "./tipos";

function licao(
  titulo: string,
  texto: string,
  resumo: string,
  quiz: [string, string[], number, string],
  blocos: [string, string[], string[]],
  desafio: [string, string[], number, string],
): Licao {
  return {
    titulo,
    explicacao: { texto, resumo },
    atividade_quiz: {
      pergunta: quiz[0], opcoes: quiz[1], indice_correto: quiz[2], explicacao_feedback: quiz[3],
    },
    atividade_blocos: { enunciado: blocos[0], ordem_correta: blocos[1], blocos_embaralhados: blocos[2] },
    atividade_desafio: {
      cenario: desafio[0], opcoes: desafio[1], indice_correto: desafio[2], explicacao_feedback: desafio[3],
    },
  };
}

export const LICOES: Record<Slug, Licao[]> = {
  autismo: [
    licao(
      "Autismo: entendendo o espectro",
      "O autismo é uma **condição do neurodesenvolvimento**. Pessoas autistas têm diferentes formas de se comunicar, interagir, aprender e perceber o mundo. **Cada pessoa é única**; não existe um único perfil.",
      "Respeitar as preferências individuais ajuda a criar ambientes mais acolhedores e acessíveis.",
      ["Qual afirmação descreve melhor o espectro autista?", ["Todas as pessoas autistas são iguais.", "Há diferentes características e necessidades de apoio.", "Autismo é uma doença contagiosa."], 1, "O espectro reúne experiências diversas. Conhecer a pessoa e suas preferências é essencial."],
      ["Complete a ideia:", ["Cada", "pessoa", "autista", "é única"], ["é única", "Cada", "autista", "pessoa"]],
      ["Uma pessoa diz que prefere receber instruções por escrito. O que fazer?", ["Respeitar a preferência e combinar instruções claras.", "Insistir apenas em instruções faladas.", "Falar mais alto sem perguntar."], 0, "Ajustes simples na comunicação podem favorecer compreensão e autonomia."],
    ),
    licao(
      "Comunicação e experiências sensoriais",
      "Sons, luzes, cheiros, toque e movimento podem ser percebidos de maneiras diferentes. Algumas pessoas usam fala; outras podem preferir escrita, imagens, gestos ou **comunicação alternativa**.",
      "Perguntar como a pessoa prefere se comunicar é melhor do que presumir suas necessidades.",
      ["Como descobrir uma forma de comunicação mais confortável para alguém?", ["Perguntando e observando suas preferências.", "Presumindo que todos preferem falar.", "Evitando oferecer escolhas."], 0, "A comunicação deve ser acessível e respeitar a forma escolhida pela pessoa."],
      ["Monte uma resposta respeitosa:", ["Perguntar", "do que", "a pessoa", "precisa"], ["a pessoa", "Perguntar", "precisa", "do que"]],
      ["Uma sala está muito barulhenta e alguém demonstra desconforto. Qual atitude ajuda?", ["Oferecer um local mais tranquilo e perguntar do que precisa.", "Dizer que precisa se acostumar.", "Aumentar o volume para competir com o ruído."], 0, "Reduzir barreiras sensoriais e oferecer escolhas pode tornar o ambiente mais acessível."],
    ),
    licao(
      "Apoios e inclusão",
      "**Inclusão é remover barreiras** para que cada pessoa participe com dignidade. Rotinas previsíveis, instruções objetivas e tempo para processar informações podem ajudar — sempre considerando a preferência individual.",
      "A inclusão acontece quando barreiras são removidas e a pessoa pode participar com autonomia.",
      ["Qual é uma prática inclusiva?", ["Oferecer apoio conforme a necessidade da pessoa.", "Decidir tudo pela pessoa.", "Usar a mesma estratégia para todos, sem perguntar."], 0, "Apoio individualizado respeita autonomia e necessidades específicas."],
      ["Complete:", ["Incluir", "é também", "remover", "barreiras"], ["remover", "Incluir", "barreiras", "é também"]],
      ["Uma atividade tem instruções longas e confusas. O que pode melhorar o acesso?", ["Dividir em passos claros e verificar se a pessoa quer apoio.", "Retirar a pessoa da atividade.", "Não explicar para evitar perguntas."], 0, "Instruções claras e oferta de apoio ampliam a participação sem retirar autonomia."],
    ),
  ],
  tdah: [
    licao(
      "TDAH: entendendo a condição",
      "O TDAH é uma **condição do neurodesenvolvimento** relacionada a padrões persistentes de desatenção e/ou hiperatividade e impulsividade. As experiências variam e **não definem o valor ou a capacidade** de ninguém.",
      "O diagnóstico não define a pessoa: cada experiência com TDAH é individual.",
      ["Qual frase sobre TDAH é correta?", ["É falta de esforço.", "É uma condição do neurodesenvolvimento com experiências variadas.", "Todas as pessoas têm exatamente os mesmos desafios."], 1, "O TDAH não é falha moral, e suas características podem aparecer de formas diferentes."],
      ["Complete a frase:", ["TDAH", "não define", "o valor", "da pessoa"], ["o valor", "TDAH", "da pessoa", "não define"]],
      ["Um colega com TDAH esqueceu uma etapa da tarefa. Qual resposta é mais útil?", ["Combinar lembretes e dividir a tarefa em etapas.", "Chamá-lo de preguiçoso.", "Retirar toda a responsabilidade sem conversar."], 0, "Estratégias práticas podem apoiar a organização sem julgamento."],
    ),
    licao(
      "Atenção e funções executivas",
      "Planejar, iniciar tarefas, organizar materiais e estimar o tempo são habilidades chamadas **funções executivas**. Elas podem exigir esforço extra para algumas pessoas com TDAH; apoios visuais e etapas curtas podem ajudar.",
      "Dividir uma tarefa em passos curtos e visíveis pode facilitar o planejamento.",
      ["O que pode ajudar a organizar uma tarefa extensa?", ["Uma lista de passos curtos e visíveis.", "Esconder o prazo.", "Dar várias instruções ao mesmo tempo."], 0, "Dividir tarefas e tornar os próximos passos visíveis reduz a sobrecarga."],
      ["Organize a estratégia:", ["Anotar", "os passos", "e marcar", "o que foi feito"], ["o que foi feito", "Anotar", "e marcar", "os passos"]],
      ["Há uma atividade com prazo próximo. Qual apoio é razoável?", ["Definir pequenas metas e combinar lembretes.", "Esperar até o último minuto para começar.", "Acrescentar tarefas sem priorizar."], 0, "Metas menores e lembretes combinados ajudam no planejamento."],
    ),
    licao(
      "Estratégias e apoios",
      "Pausas combinadas, ambiente com menos distrações, instruções objetivas e ferramentas de organização podem ser úteis. **O que funciona varia**: converse com a pessoa e ajuste a estratégia.",
      "Estratégias de apoio funcionam melhor quando são combinadas e ajustadas com a pessoa.",
      ["Como escolher uma estratégia de apoio?", ["Testar com a pessoa e ajustar conforme funciona.", "Impor a mesma solução para todos.", "Evitar conversar sobre preferências."], 0, "A estratégia deve ser colaborativa e revisada conforme a experiência da pessoa."],
      ["Complete:", ["Apoio", "bom", "é combinado", "com a pessoa"], ["com a pessoa", "Apoio", "é combinado", "bom"]],
      ["Uma pessoa diz que se concentra melhor com pausas curtas. O que fazer?", ["Combinar pausas e avaliar se estão ajudando.", "Proibir qualquer pausa.", "Interpretar a pausa como desinteresse."], 0, "Pausas planejadas podem apoiar foco e bem-estar; vale observar junto o resultado."],
    ),
  ],
  "sindrome-de-down": [
    licao(
      "Síndrome de Down: conhecendo",
      "A síndrome de Down é uma **condição genética associada à presença de uma cópia extra do cromossomo 21**. Não é uma doença. Pessoas com síndrome de Down têm personalidade, interesses e habilidades próprios.",
      "A síndrome de Down não resume a pessoa, seus interesses, personalidade ou habilidades.",
      ["O que é importante lembrar?", ["A síndrome de Down é uma doença contagiosa.", "Cada pessoa tem características e interesses próprios.", "Todas as pessoas têm as mesmas habilidades."], 1, "A pessoa vem antes de qualquer rótulo; suas experiências e habilidades são individuais."],
      ["Complete:", ["Pessoa", "antes", "do", "diagnóstico"], ["do", "Pessoa", "diagnóstico", "antes"]],
      ["Ao conhecer alguém com síndrome de Down, como agir?", ["Falar diretamente com a pessoa e conhecê-la.", "Falar sempre com o acompanhante.", "Presumir do que ela gosta."], 0, "Trate a pessoa com respeito, converse diretamente e não presuma suas preferências."],
    ),
    licao(
      "Desenvolvimento e aprendizagem",
      "O desenvolvimento e a aprendizagem seguem **ritmos individuais**. Explicações claras, demonstrações, repetição quando desejada e tempo para praticar podem apoiar a aprendizagem, sem limitar expectativas.",
      "Instruções claras, demonstrações e tempo para praticar podem apoiar a aprendizagem.",
      ["Qual abordagem pode apoiar a aprendizagem?", ["Oferecer instruções claras e tempo para praticar.", "Fazer tudo pela pessoa.", "Presumir que não consegue aprender."], 0, "Apoio adequado e oportunidades reais favorecem aprendizagem e participação."],
      ["Monte uma sequência:", ["Explicar", "a tarefa", "e praticar", "em conjunto"], ["em conjunto", "Explicar", "e praticar", "a tarefa"]],
      ["Uma instrução não ficou clara. O que pode ajudar?", ["Explicar de outro jeito e perguntar se ficou compreensível.", "Repetir mais rápido.", "Concluir que a pessoa não consegue."], 0, "Adaptar a comunicação e checar a compreensão é uma forma respeitosa de apoiar."],
    ),
    licao(
      "Autonomia e inclusão",
      "**Autonomia cresce quando a pessoa pode fazer escolhas**, participar de decisões e receber apenas o apoio necessário. Acessibilidade beneficia a participação na escola, no trabalho e na comunidade.",
      "Oferecer escolhas e apoio sem substituir a pessoa fortalece sua autonomia.",
      ["O que favorece a autonomia?", ["Oferecer escolhas e respeitar a decisão da pessoa.", "Decidir sempre por ela.", "Impedir que tente tarefas novas."], 0, "Apoiar não significa substituir: escolhas e oportunidades fortalecem a autonomia."],
      ["Complete:", ["Apoiar", "sem", "tirar", "autonomia"], ["tirar", "Apoiar", "autonomia", "sem"]],
      ["Uma pessoa quer tentar uma tarefa antes de receber ajuda. O que fazer?", ["Dar tempo para tentar e oferecer ajuda se for desejada.", "Fazer a tarefa imediatamente por ela.", "Dizer que é melhor não tentar."], 0, "Respeitar o tempo e oferecer ajuda sem impor preserva participação e autonomia."],
    ),
  ],
};
