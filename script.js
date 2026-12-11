const IMG={
  "ru1": "assets/ru-recarga-1-restaurante.jpg",
  "ru2": "assets/ru-recarga-2-valor.jpg",
  "ru3": "assets/ru-recarga-3-pagamento.jpg",
  "ru4": "assets/ru-recarga-4-confirmacao.jpg",
  "ca31": "assets/conecta-home.jpg",
  "ca32": "assets/conecta-explorar-pecas.jpg",
  "ca33": "assets/conecta-detalhe-peca.jpg",
  "ca34": "assets/conecta-falar-com-artesao.jpg",
  "ca22": "assets/conecta-feiras-eventos.jpg",
  "teA": "assets/teatro-home.jpg",
  "teC": "assets/teatro-detalhe-peca.jpg"
};
const LI="https://www.linkedin.com/in/cristiane-cloe-516b632ba/";
const phone=k=>`<figure><div class="phone"><img src="${IMG[k]}" alt=""></div></figure>`;
const shot=(k,cap,alt)=>`<figure><div class="phone"><img src="${IMG[k]}" alt="${alt||cap}"></div><figcaption>${cap}</figcaption></figure>`;
const slot=(t,txt)=>`<div class="slot"><b>Espaço para o seu Figma</b><p>${t}</p><p>${txt}</p></div>`;
const dec=(a,b,why)=>`<div class="dec"><div><em>${a}</em><strong>${b}</strong></div><span>${why}</span></div>`;

const CASES=[
{id:"ru",title:"Recarga do cartão do RU no app da UFMA",short:"Recarga do RU",kicker:"Desafio 1 · Individual",color:"var(--c-ru)",
 tags:["Problem framing","Ideação","UI Design","Protótipo"],
 sum:"Estudantes precisam ir ao guichê para colocar saldo no cartão do RU. Propus recarga por Pix dentro do app que eles já usam.",
 cover:`<div class="phone"><img src="${IMG.ru2}" alt=""></div><div class="phone"><img src="${IMG.ru3}" alt=""></div>`,
 lead:"O app da UFMA já mostra saldo, extrato e cardápio, mas não deixa recarregar. Desenhei um módulo de recarga integrado ao fluxo existente.",
 facts:[["Papel","Pesquisa, ideação e UI"],["Tipo","Melhoria incremental"],["Entrega","Protótipo de 4 telas"],["Contexto","Trilhas Inova-MA"]],
 steps:[
 ["Contexto e problema",`<p>O aplicativo oficial da UFMA centraliza informações das refeições: consulta de saldo em tempo real, histórico e extrato, e cardápio do dia. Falta uma peça: <strong>não existe recarga de saldo pelo app</strong>.</p>
 <p>Escolhi essa experiência porque ela faz parte da rotina diária. Sem recarga online, o aluno enfrenta filas presenciais longas, justamente nos horários de pico.</p>
 <div class="callout">“Como podemos facilitar a recarga do cartão do RU para que os estudantes adicionem saldo sem enfrentar filas presenciais?”<small>PERGUNTA DE UX</small></div>`],
 ["Usuários e pesquisa",`<p>O usuário é o estudante da UFMA que precisa de saldo para acessar o RU. Hoje ele é obrigado a se deslocar até o guichê físico. Mapeei a rotina dele e as principais dificuldades:</p>
 <div class="cols"><div class="box"><h4>Deslocamento obrigatório</h4><p>Ir até o guichê só para adicionar saldo.</p></div><div class="box"><h4>Filas em horário de pico</h4><p>A espera se soma à fila do próprio restaurante.</p></div><div class="box"><h4>Longo tempo de espera</h4><p>Tempo tirado do intervalo entre as aulas.</p></div><div class="box"><h4>Risco de atraso</h4><p>Aulas da tarde e estágio ficam em risco.</p></div></div>
 <p class="note">Base do caso: análise da experiência existente e mapa da jornada do estudante. Não houve entrevistas formais neste desafio.</p>`],
 ["Descobertas",`<div class="cols">
 <div class="box"><div class="num">1</div><h4>A lacuna é de canal, não de produto</h4><p>O app já cobre consulta, extrato e cardápio. O pagamento é a única etapa que força o aluno a sair do digital.</p></div>
 <div class="box"><div class="num">2</div><h4>Quem tem Pix é forçado ao físico</h4><p>Estudantes com meios digitais acabam em atendimento presencial, o que cria gargalo.</p></div>
 <div class="box"><div class="num">3</div><h4>A fila tem efeito em cadeia</h4><p>Perder tempo na recarga empurra o almoço e atrasa o resto do dia.</p></div></div>
 <div class="callout">“Eu só preciso colocar saldo no meu cartão, mas preciso enfrentar uma fila para fazer algo que poderia ser resolvido em segundos pelo aplicativo.”<small>PONTO DE VISTA DO ESTUDANTE</small></div>`],
 ["Processo e ideação",`<p>Comecei pela jornada de frustração e fechei o problema em um POV. Depois comparei três caminhos antes de escolher.</p>
 <div class="journey"><div>Ir ao local de recarga</div><div>Entrar na fila e esperar atendimento</div><div>Encarar a fila do RU para almoçar</div><div>Correr para a aula ou o estágio</div></div>
 <div class="tbl"><table><thead><tr><th>Ideia</th><th>Como funciona</th><th>Veredito</th></tr></thead><tbody>
 <tr><td><strong>Recarga pelo aplicativo</strong></td><td>Botão “Recarregar Cartão” na aba de refeições. Valor, Pix ou cartão, confirmação.</td><td>Escolhida</td></tr>
 <tr><td>Recarga rápida por Pix</td><td>Atalhos de valor com um clique (R$ 10, 20, 30, 40).</td><td>Incorporada como atalhos de valor</td></tr>
 <tr><td>Recarga + alerta de saldo</td><td>Notificação automática quando o saldo fica crítico.</td><td>Fica como evolução</td></tr></tbody></table></div>
 <p style="margin-top:1rem"><strong>Fluxo final:</strong> Área de refeições → Escolha do valor → Pagamento → Confirmação.</p>`],
 ["Decisões de design",`<div class="decisions">
 ${dec("Arquitetura","Módulo dentro da aba Restaurante","O aluno já conhece Cardápio, Saldo e Extrato. Aproveitar essa estrutura elimina o download de outro app e a curva de aprendizado.")}
 ${dec("Valores","Quatro atalhos mais “Outro valor”","Valores pré-definidos reduzem digitação e aceleram o caso mais comum, e o campo livre cobre os demais.")}
 ${dec("Pagamento","Pix instantâneo em primeiro lugar","Aprovação imediata combina com quem tem pouco tempo. Cartão de crédito segue como alternativa.")}
 ${dec("Expectativa","Aviso fixo sobre dinheiro no guichê","Mostrar na tela de valor que recargas em dinheiro são só no guichê evita frustração e deixa claro que os dois canais coexistem.")}
 ${dec("Feedback","Confirmação com novo saldo","Tela final com valor adicionado, forma de pagamento e novo saldo dá certeza de que a operação funcionou.")}
 ${dec("Consistência","Cor, barra inferior e cartões do app atual","O protótipo mantém a identidade e a navegação do app da UFMA, para parecer uma evolução natural.")}
 </div>
 <div class="tbl"><table><thead><tr><th>Forma de pagamento</th><th>Canal</th></tr></thead><tbody><tr><td>Pix</td><td>Aplicativo (digital)</td></tr><tr><td>Cartão</td><td>Aplicativo (digital)</td></tr><tr><td>Dinheiro</td><td>Guichê presencial (físico)</td></tr></tbody></table></div>`],
 ["Solução final e resultados",`<p>Quatro telas completam a jornada digital: o aluno passa a consultar, acompanhar e recarregar em um só lugar.</p>
 <div class="shots">${shot("ru1","1 · Restaurante")}${shot("ru2","2 · Valor")}${shot("ru3","3 · Pagamento")}${shot("ru4","4 · Confirmação")}</div>
 <div class="slot"><b>Protótipo no Figma</b><p>Protótipo navegável da recarga do cartão do RU.</p><a class="btn small" href="https://www.figma.com/proto/BCjpZUcnkJN6eu53jJhHAX/Recarga-RU-1?node-id=3-2&starting-point-node-id=3%3A2&show-proto-sidebar=1" target="_blank" rel="noopener">Abrir protótipo navegável ↗</a></div>
 <h4 style="margin-top:2rem;font-size:1.2rem">Benefícios esperados</h4>
 <div class="cols"><div class="box"><h4>Para o estudante</h4><p>Menos tempo em fila, recarga em segundos via Pix, autonomia para recarregar antes de sair e mais pontualidade.</p></div><div class="box"><h4>Para o app UFMA</h4><p>Jornada de ponta a ponta no mesmo produto, modernização e menos demanda na tesouraria do RU.</p></div></div>
 <p class="note">Os benefícios são projeções do desenho. O protótipo ainda não foi testado com estudantes.</p>
 <h4 style="margin-top:2rem;font-size:1.2rem">O que aprendi</h4>
 <ul style="margin-top:.6rem"><li>Boa experiência não exige criar algo do zero: uma pequena mudança em um fluxo existente pode resolver uma dor real.</li><li>Observar a rotina mostra onde tarefas simples viram esperas desnecessárias.</li></ul>
 <h4 style="margin-top:1.5rem;font-size:1.2rem">Próximos passos sugeridos</h4>
 <ul style="margin-top:.6rem"><li>Testar o fluxo com 5 estudantes e medir o tempo até a confirmação.</li><li>Prototipar o alerta de saldo baixo.</li></ul>`]
 ]},

{id:"te",title:"Agenda Cultural: teatro em São Luís",short:"Agenda Cultural",kicker:"Desafio 2 · Dupla",color:"var(--c-te)",
 tags:["UX Research","Personas","Requisitos","UI Design"],
 sum:"Pesquisa com 17 pessoas mostrou que a falta de divulgação afasta o público do teatro. Propus um site que reúne a programação em um só lugar.",
 cover:`<div class="browser"><img src="${IMG.teA}" alt="" style="object-fit:cover;object-position:top;height:200px"></div>`,
 lead:"Quem quer ir ao teatro em São Luís descobre as peças por acaso, em um story. Pesquisei o problema e projetei um site que centraliza datas, preços, local e link oficial de compra.",
 facts:[["Papel","Pesquisa, personas e requisitos"],["Equipe","Dupla (Grupo 34)"],["Método","Questionário online, 17 respostas"],["Entrega","Escopo, requisitos e site"]],
 steps:[
 ["Contexto e problema",`<p>A pergunta que guiou o trabalho foi: <strong>como facilitar a descoberta de peças e a experiência de ir ao teatro em São Luís?</strong></p>
 <p>Escolhemos como público quem assiste ou gostaria de assistir a peças. Queríamos entender como as pessoas ficam sabendo das peças, como compram ingressos e o que as impede de ir.</p>
 <div class="callout">A falta de divulgação é uma das principais barreiras: 52,9% dos respondentes a apontaram como motivo para deixar de ir.<small>PESQUISA COM 17 PARTICIPANTES</small></div>`],
 ["Usuários e pesquisa",`<p>Método: questionário online anônimo, com cerca de 2 minutos de duração e 17 participantes. Depois sintetizamos o perfil em duas personas.</p>
 <div class="cols"><div class="box"><div class="num">47,1%</div><p>Nunca assistiram a uma peça de teatro em São Luís.</p></div><div class="box"><div class="num">76,5%</div><p>Descobrem espetáculos pelo Instagram (13 pessoas).</p></div><div class="box"><div class="num">62,5%</div><p>Buscam ingressos em sites. Outros 43,8% usam bilheterias físicas.</p></div></div>
 <h4 style="margin-top:1.75rem">Motivos para deixar de ir ao teatro</h4>
 <div class="bars" role="img" aria-label="Gráfico de barras dos motivos para não ir ao teatro">
 <div class="bar"><span>Falta de divulgação</span><i style="--w:52.9%"></i><b>52,9%</b></div>
 <div class="bar"><span>Preço</span><i style="--w:41.2%"></i><b>41,2%</b></div>
 <div class="bar"><span>Horário</span><i style="--w:35.3%"></i><b>35,3%</b></div>
 <div class="bar"><span>Transporte</span><i style="--w:23.5%"></i><b>23,5%</b></div>
 <div class="bar"><span>Insegurança</span><i style="--w:17.6%"></i><b>17,6%</b></div></div>
 <h4 style="margin-top:1.75rem">Personas</h4>
 <div class="cols"><div class="box"><h4>Fernanda Oliveira, 23</h4><p>Estuda História, faz estágio e tem orçamento apertado. Descobre peças por acaso, em stories. Só vai quando se organiza com antecedência e sabe que o ingresso cabe no bolso.</p></div>
 <div class="box"><h4>Marcos Antônio, 24</h4><p>Professor de português, mora longe do centro e depende de ônibus ou aplicativo. Só decide ir com horário, endereço, preço e o link certo de compra em mãos.</p></div></div>`],
 ["Descobertas",`<ul>
 <li><strong>A informação existe, mas está espalhada.</strong> Fica em perfis de rede social e chega perto demais da data, ou incompleta.</li>
 <li><strong>Preço e horário decidem.</strong> Quem tem pouco tempo e dinheiro avalia os dois antes de qualquer coisa.</li>
 <li><strong>Falta saber onde comprar.</strong> Achar o site correto de compra é um obstáculo em si.</li>
 <li><strong>Chegar ao teatro pesa.</strong> Distância e transporte entram na conta de quem mora longe.</li></ul>
 <div class="callout">“Se eu encontrasse a programação completa com facilidade, conseguiria me organizar melhor para ir ao teatro.”<small>NECESSIDADE EXPRESSA NA PESQUISA</small></div>`],
 ["Processo e ideação",`<p>Transformei a descoberta em oportunidade e depois em escopo, antes de qualquer tela.</p>
 <p><strong>Oportunidade:</strong> uma solução digital que reúna informações atualizadas dos espetáculos, facilite o acesso aos detalhes e leve aos canais oficiais de compra.</p>
 <div class="cols"><div class="box"><h4>Dentro do escopo</h4><p>Lista de peças, datas, horários, locais e preços, sinopse, classificação, busca, filtros, links oficiais e compartilhamento.</p></div><div class="box"><h4>Fora do escopo</h4><p>Venda e reserva de ingressos, avaliações, outras categorias culturais e área para produtores.</p></div></div>
 <div class="tbl"><table><thead><tr><th>Requisito</th><th>Descrição</th></tr></thead><tbody>
 <tr><td>RF01 Listar</td><td>Peças em cartaz e próximas apresentações.</td></tr>
 <tr><td>RF02 Informar</td><td>Datas, horários, locais, preços e sinopses.</td></tr>
 <tr><td>RF03 Filtrar</td><td>Por data, localização e faixa de preço.</td></tr>
 <tr><td>RF04 Direcionar</td><td>Links dos canais oficiais de compra.</td></tr>
 <tr><td>RF05 Compartilhar</td><td>Programação em redes e mensageiros.</td></tr>
 <tr><td>RNF01–04</td><td>Usabilidade, acessibilidade (texto legível, bom contraste), atualização e responsividade.</td></tr></tbody></table></div>
 <p style="margin-top:1rem"><strong>Fluxo de uso:</strong> Descobrir → Filtrar → Consultar → Comprar no canal oficial.</p>`],
 ["Decisões de design",`<div class="decisions">
 ${dec("Escopo","Não vender ingresso","Centralizamos a informação e deixamos a venda nos canais oficiais. Isso reduz risco e mantém o foco no problema da descoberta.")}
 ${dec("Transparência","Aviso antes do link externo","“Você será direcionado para um site externo. Não vendemos nem reservamos ingressos.” Evita a dúvida sobre onde a compra acontece.")}
 ${dec("Planejamento","Bloco “Planeje sua chegada”","Responde à barreira de transporte do Marcos: dicas de ônibus, aplicativo e antecedência na própria página da peça.")}
 ${dec("Filtros","Data, teatro, preço e gênero visíveis","Filtros no topo e etiquetas removíveis (“Fim de semana ×”, “Até R$ 40 ×”) tratam preço e horário, os dois fatores de decisão da pesquisa.")}
 ${dec("Hierarquia","Data grande ao lado de cada peça","A data é a primeira coisa que a persona procura, então ela ganha destaque antes do título.")}
 ${dec("Estilo","Fundo escuro, serifa e acento ferrugem","Evoca o clima de palco e cortina. Botão de compra em cor sólida e bordas simples mantêm contraste e leitura.")}
 </div>`],
 ["Solução final e resultados",`<p>O site reúne a programação em um só lugar: página inicial com destaque da semana, listagem com filtros, página de detalhe da peça com datas, valores, local, como chegar e botão para o canal oficial.</p>
 <figure class="wide"><div class="browser"><img src="${IMG.teA}" alt="Página inicial do site Agenda Cultural"></div><figcaption>Página inicial · destaque da semana, filtros e programação</figcaption></figure>
 <figure class="wide"><div class="browser"><img src="${IMG.teC}" alt="Página de detalhe do espetáculo"></div><figcaption>Página da peça · datas, valores, local e canal oficial</figcaption></figure>
 <div class="slot"><b>Protótipo no Figma</b><p>Protótipo navegável do site Agenda Cultural. Programação e imagens são ilustrativas.</p><a class="btn small" href="https://www.figma.com/proto/fOcFFQjymjfyJH7STu1Tgv/Site-Teatro-1?node-id=3-15&p=f&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A9&show-proto-sidebar=1" target="_blank" rel="noopener">Abrir protótipo navegável ↗</a></div>
 <p class="note">Resultado esperado: reduzir as barreiras de divulgação insuficiente e de informação dispersa. Ainda não houve teste de usabilidade.</p>
 <h4 style="margin-top:1.75rem;font-size:1.2rem">Aprendizados e próximos passos</h4>
 <ul style="margin-top:.6rem"><li>Uma pergunta de pesquisa clara ajuda a cortar escopo sem perder o essencial.</li><li>Próximo passo: validar filtros e a página de detalhe com pessoas como as personas.</li></ul>`]
 ]},

{id:"ca",title:"Conecta Artesãos",short:"Conecta Artesãos",kicker:"Desafio 3 · Equipe de 4",color:"var(--c-ca)",
 tags:["UX Flow","Identidade","UI Design","Acessibilidade"],
 sum:"Plataforma mobile que aproxima consumidores e artesãos maranhenses, com perfis, galeria de peças, feiras e contato direto por WhatsApp.",
 cover:`<div class="phone"><img src="${IMG.ca31}" alt=""></div><div class="phone"><img src="${IMG.ca33}" alt=""></div>`,
 lead:"Faltava um lugar único para encontrar artesanato do Maranhão, ver preço e falar com quem faz. Em equipe, transformamos a pesquisa do Desafio 2 em uma plataforma com identidade própria.",
 facts:[["Meu papel","Experiência e fluxo de navegação"],["Equipe","Cristiane, Giulia, Iasmin e Samuel"],["Base","Pesquisa com 12 pessoas"],["Entrega","Protótipo navegável no Figma"]],
 steps:[
 ["Contexto e problema",`<p>O artesanato maranhense circula por canais dispersos. A ausência de um ambiente centralizado <strong>dificulta o acesso às peças e a conexão entre consumidores e artesãos</strong>.</p>
 <p>O público envolve moradores locais, turistas, consumidores de artesanato e os próprios artesãos.</p>
 <div class="callout">Criar um espaço digital simples e acessível que facilite descoberta, divulgação e comercialização do artesanato maranhense, aproximando artesãos e consumidores.<small>OBJETIVO DA SOLUÇÃO</small></div>`],
 ["Usuários e pesquisa",`<p>Partimos da pesquisa do Desafio 2, feita no Google Forms com <strong>12 participantes</strong>. Dela saíram as necessidades que orientaram o produto:</p>
 <div class="cols"><div class="box"><h4>Acesso fácil aos produtos</h4></div><div class="box"><h4>Transparência nos preços</h4></div><div class="box"><h4>Localização dos artesãos</h4></div><div class="box"><h4>Contato direto</h4></div><div class="box"><h4>Divulgação de feiras</h4></div><div class="box"><h4>Segurança nas negociações</h4></div></div>`],
 ["Descobertas",`<ul>
 <li><strong>As dores pedem três respostas:</strong> onde encontrar, quanto custa e quando acontecem as feiras.</li>
 <li><strong>A compra é direta.</strong> Como cliente e artesão negociam entre si, a plataforma precisa conectar, não intermediar.</li>
 <li><strong>Segurança é parte da experiência,</strong> não um detalhe jurídico.</li></ul>`],
 ["Processo e ideação",`<p>Dividimos o trabalho por etapa para que cada decisão de interface se ligasse a um problema da pesquisa. <strong>Minha parte foi organizar a jornada e o fluxo de navegação entre telas.</strong></p>
 <div class="tbl"><table><thead><tr><th>Quem</th><th>Responsabilidade</th></tr></thead><tbody>
 <tr><td>Iasmin</td><td>Pesquisa, análise, público, necessidades e problema</td></tr>
 <tr><td>Giulia</td><td>Proposta, objetivos e funcionalidades</td></tr>
 <tr><td><strong>Cristiane</strong></td><td><strong>Experiência do usuário e fluxo de navegação</strong></td></tr>
 <tr><td>Samuel</td><td>Identidade visual, interfaces, protótipo no Figma e slides</td></tr></tbody></table></div>
 <p style="margin-top:1rem">O fluxo organizou a jornada do primeiro acesso à descoberta de peças e foi separado em grupos de tela. Depois reorganizamos o mapa para tirar cruzamentos e dar caminhos claros.</p>
 <div class="cols"><div class="box"><h4>01 · Acesso e cadastro</h4><p>Login, recuperação de senha e cadastro em passos curtos, com escolha de perfil: comprar, ser artesão ou os dois.</p></div><div class="box"><h4>02 · Descoberta e artesãos</h4><p>Home, peças com filtros, detalhe da peça, perfil do artesão, feiras e contato.</p></div></div>
 <p style="margin-top:1rem"><strong>Funcionalidades:</strong> página inicial, galeria de peças, perfil do artesão, contato por WhatsApp, calendário de feiras, busca com filtros e avisos de segurança.</p>`],
 ["Decisões de design",`<div class="decisions">
 ${dec("Contato","WhatsApp com mensagem pronta","Como a negociação é direta, o botão “Falar com artesão” abre uma conversa com assunto sugerido (disponibilidade, medidas, material, entrega).")}
 ${dec("Cadastro","Passos curtos e perfil por intenção","Três passos para artesão e dois para cliente. Perguntar “como você quer usar” evita pedir dados que a pessoa não precisa.")}
 ${dec("Identidade","Palha trançada e urucum","O símbolo “CA” é desenhado em palha trançada. A paleta usa palha clara, marrom do barro, vermelho urucum, amarelo e verde.")}
 ${dec("Tipografia","Josefin Sans, Literata e Caveat","Títulos geométricos, textos legíveis em serifa e um toque manuscrito para o lado feito à mão.")}
 ${dec("Confiança","Preço na vitrine, feiras e localização","Cada peça mostra valor. O perfil indica onde encontrar o ateliê e a próxima feira.")}
 ${dec("Acessibilidade","Letra maior e menor, alto contraste, modo escuro","Opções de leitura para públicos diversos, em um público que inclui artesãos de várias idades.")}
 </div>`],
 ["Solução final e resultados",`<p>Telas principais: Home, Explorar peças com filtros, Detalhe da peça, Perfil do artesão e Feiras e eventos, as que respondem às dores da pesquisa.</p>
 <div class="shots">${shot("ca31","Home")}${shot("ca32","Explorar peças")}${shot("ca33","Detalhe da peça")}${shot("ca34","Falar com artesão")}${shot("ca22","Feiras e eventos")}</div>
 <div class="slot"><b>Protótipo no Figma</b><p>Design da interface e protótipo navegável do grupo.</p>
 <a class="btn small" href="https://www.figma.com/design/76xAq0NXN0ein8J6KaghAD/Conecta-artes%C3%A3os?node-id=50-148&p=f" target="_blank" rel="noopener">Abrir design no Figma ↗</a>
 <a class="btn small" href="https://www.figma.com/proto/76xAq0NXN0ein8J6KaghAD/Conecta-artes%C3%A3os?node-id=104-3619&starting-point-node-id=108%3A4711&show-proto-sidebar=1" target="_blank" rel="noopener">Abrir protótipo navegável ↗</a></div>
 <p class="note">O protótipo tem cerca de 79 telas e estados. Ainda não houve teste com artesãos e consumidores.</p>
 <h4 style="margin-top:1.75rem;font-size:1.2rem">Aprendizados e próximos passos</h4>
 <ul style="margin-top:.6rem"><li>Trabalhar em equipe exige um fluxo bem desenhado, porque ele é o contrato entre pesquisa e interface.</li><li>Próximos passos: testar com artesãos e validar os avisos de segurança e o calendário de feiras.</li></ul>`]
 ]}
];

/* ---------- cards ---------- */
const grid=document.getElementById('grid');
grid.innerHTML=CASES.map(c=>`<button class="card" style="--case:${c.color}" data-id="${c.id}" aria-label="Abrir estudo de caso: ${c.title}">
 <div class="cover">${c.cover}</div>
 <div class="body"><span class="meta">${c.kicker}</span><h3>${c.title}</h3><div class="tags">${c.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><p>${c.sum}</p><span class="open">Ler estudo de caso <span>→</span></span></div></button>`).join('');
document.querySelectorAll('[data-img]').forEach(i=>i.src=IMG[i.dataset.img]);

/* ---------- reader ---------- */
const dlg=document.getElementById('reader'),body=document.getElementById('r-body'),scroller=document.getElementById('r-scroll'),prog=document.getElementById('progress');
let cur=null,lastFocus=null,obs=null;
function openCase(id,push=true){
  const c=CASES.find(x=>x.id===id); if(!c) return; cur=c; lastFocus=document.activeElement;
  dlg.style.setProperty('--case',c.color);
  document.getElementById('r-title').innerHTML=`<small>${c.kicker}</small>${c.title}`;
  const ix=CASES.indexOf(c),nx=CASES[(ix+1)%CASES.length];
  body.innerHTML=`<nav class="rail" aria-label="Etapas do estudo de caso">${c.steps.map((s,i)=>`<a href="#s${i}" data-i="${i}">${s[0]}</a>`).join('')}</nav>
  <article><header class="case-hero"><div class="tags">${c.tags.map(t=>`<span class="tag" style="--case:${c.color}">${t}</span>`).join('')}</div><h2>${c.title}</h2><p class="lead">${c.lead}</p>
  <dl class="facts-row">${c.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl></header>
  ${c.steps.map((s,i)=>`<section class="step" id="s${i}"><div class="k">Etapa ${i+1} de ${c.steps.length}</div><h3>${s[0]}</h3>${s[1]}</section>`).join('')}
  <div class="next"><button class="btn" id="r-close2">← Voltar aos projetos</button><button class="btn primary" data-next="${nx.id}">Próximo: ${nx.short} →</button></div></article>`;
  if(!dlg.open) dlg.showModal();
  scroller.scrollTop=0; prog.style.transform='scaleX(0)';
  document.documentElement.style.overflow='hidden';
  if(push){try{history.replaceState(null,'','#caso-'+id)}catch(e){location.hash='caso-'+id}}
  body.querySelectorAll('.rail a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.getElementById('s'+a.dataset.i).scrollIntoView({behavior:'smooth'})}));
  body.querySelector('[data-next]').addEventListener('click',e=>openCase(e.currentTarget.dataset.next));
  body.querySelector('#r-close2').addEventListener('click',closeCase);
  if(obs)obs.disconnect();
  obs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){body.querySelectorAll('.rail a').forEach(a=>a.classList.toggle('on',a.dataset.i===en.target.id.slice(1)))}}),{root:scroller,rootMargin:'-20% 0px -70% 0px'});
  body.querySelectorAll('.step').forEach(s=>obs.observe(s));
}
function closeCase(){ if(dlg.open)dlg.close(); }
dlg.addEventListener('close',()=>{document.documentElement.style.overflow='';cur=null;try{history.replaceState(null,'','#projetos')}catch(e){}; if(lastFocus&&lastFocus.focus)lastFocus.focus()});
document.getElementById('r-close').addEventListener('click',closeCase);
scroller.addEventListener('scroll',()=>{const m=scroller.scrollHeight-scroller.clientHeight;prog.style.transform=`scaleX(${m>0?Math.min(1,scroller.scrollTop/m):0})`},{passive:true});
grid.addEventListener('click',e=>{const b=e.target.closest('.card');if(b)openCase(b.dataset.id)});
window.addEventListener('hashchange',()=>{const m=location.hash.match(/^#caso-(\w+)/);if(m&&(!cur||cur.id!==m[1]))openCase(m[1],false)});
{const m=location.hash.match(/^#caso-(\w+)/);if(m)openCase(m[1],false)}

/* ---------- theme ---------- */
const root=document.documentElement;
document.getElementById('theme').addEventListener('click',()=>{
  const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme=dark?'light':'dark';
});
