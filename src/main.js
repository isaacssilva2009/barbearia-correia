
import './style.css'
import { supabase } from './supabase.js'

const servicos = [
  { nome: 'Corte', preco: 30, duracao: 40 },
  { nome: 'Sobrancelha', preco: 5, duracao: 20 },
  { nome: 'Alisamento + Corte', preco: 55, duracao: 60, incluiCorte: true },
  { nome: 'Barba', preco: 10, duracao: 25 },
  { nome: 'Luzes + Corte', preco: 80, duracao: 90, incluiCorte: true },
  { nome: 'Pezinho', preco: 15, duracao: 25 }
]

const app = document.querySelector('#app')

app.innerHTML = `
<section class="acesso" id="tela-acesso">
  <div class="acesso-conteudo">

    <img
      src="/barbearia-correia-icon-512.png"
      alt="Logo Barbearia Correia"
      style="width:150px;height:150px;object-fit:contain;display:block;margin:0 auto 20px;"
    >

    <p class="destaque">SEJA BEM-VINDO</p>
    <h1>BARBEARIA <span>CORREIA</span></h1>
    <p class="descricao">Seu estilo, nossa arte.</p>

    <div class="formulario-acesso">
      <h2>Acesse para agendar</h2>
      <p>Informe seus dados para continuar.</p>

      <form id="form-acesso">
        <label for="nome-cliente">Nome completo</label>
        <input id="nome-cliente" type="text"
          placeholder="Digite seu nome completo" required>

        <label for="telefone-cliente">Telefone</label>
        <input id="telefone-cliente" type="tel"
          placeholder="(11) 99999-9999" required>

        <button type="submit">ENTRAR</button>
      </form>
    </div>

    <div class="informacoes-barbearia">
      <h3>ONDE ESTAMOS</h3>
      <p>Rua Caruru da Bahia, 271</p>
      <p>Vila Helena - São Paulo/SP</p>
      <p>CEP 08180-440</p>
      <a class="botao-mapa"
        href="https://www.google.com/maps/search/?api=1&query=Rua+Caruru+da+Bahia+271+Vila+Helena+Sao+Paulo+SP+08180-440"
        target="_blank" rel="noopener noreferrer">COMO CHEGAR</a>

      <h3>HORÁRIO DE FUNCIONAMENTO</h3>
      <p>Terça a sexta: 14h às 20h</p>
      <p>Sábado: 10h às 20h</p>
      <p>Domingo: 10h às 16h</p>
      <p>Segunda: fechado</p>

      <h3>CONTATO</h3>
      <p>(11) 91368-5643</p>
    </div>
  </div>
</section>

<div id="pagina-agendamento" hidden>
  <header class="topo">
    <h2>BARBEARIA <span>CORREIA</span></h2>
    <p>Seu estilo, nossa arte.</p>
  </header>

  <nav class="etapa-indicador">
    <span id="indicador-servicos" class="etapa-ativa">01 SERVIÇOS</span>
    <span id="indicador-data">02 DATA</span>
    <span id="indicador-horario">03 HORÁRIO</span>
    <span id="indicador-confirmacao">04 CONFIRMAÇÃO</span>
  </nav>

  <main>
    <section id="tela-servicos" class="tela-etapa">
      <section class="inicio">
        <p class="destaque">BEM-VINDO À BARBEARIA CORREIA</p>
        <h1>Seu próximo corte começa aqui.</h1>
        <p class="descricao">
          Qualidade, estilo e atendimento personalizado.
          Escolha os serviços desejados.
        </p>
        <p id="saudacao-cliente"></p>
      </section>

      <section class="lista-servicos">
        <p class="destaque">CUIDAMOS DO SEU VISUAL</p>
        <h2>Nossos serviços</h2>
        <p class="subtitulo">Selecione um ou mais serviços.</p>

        <div class="grade-servicos">
          ${servicos.map((servico, i) => `
            <article class="servico"
              data-preco="${servico.preco}"
              data-duracao="${servico.duracao}"
              data-inclui-corte="${servico.incluiCorte || false}">
              <span class="numero">0${i + 1}</span>
              <h3>${servico.nome}</h3>
              <p>R$ ${servico.preco.toFixed(2).replace('.', ',')}</p>
              <p class="duracao">${
                servico.duracao >= 60
                  ? `${Math.floor(servico.duracao / 60)}h${String(servico.duracao % 60).padStart(2, '0')}`
                  : `${servico.duracao} min`
              }</p>
            </article>
          `).join('')}
        </div>

        <div class="resumo-servicos">
          <p>Total: R$ <span id="total">0,00</span></p>
          <p>Duração: <span id="duracao-total">0 min</span></p>
        </div>

        <button type="button" id="continuar-calendario">
          CONTINUAR
        </button>
      </section>
    </section>

    <section id="tela-calendario" class="tela-etapa" hidden>
      <section class="calendario">
        <p class="destaque">ESCOLHA O MELHOR DIA</p>
        <h2>Agende seu horário</h2>
        <p class="calendario-subtitulo">
          Selecione a data do seu atendimento.
        </p>

        <div class="calendario-caixa">
          <div class="calendario-cabecalho">
            <button type="button" id="mes-anterior">‹</button>
            <h3 id="mes-ano"></h3>
            <button type="button" id="proximo-mes">›</button>
          </div>

          <div class="dias-semana">
            <span>DOM</span><span>SEG</span><span>TER</span>
            <span>QUA</span><span>QUI</span><span>SEX</span><span>SÁB</span>
          </div>

          <div class="dias-calendario" id="dias-calendario"></div>

          <div class="legenda-calendario">
            <span><i class="dia-livre"></i> Atendimento</span>
            <span><i class="dia-fechado"></i> Fechado</span>
          </div>
        </div>

        <p class="data-escolhida" id="data-escolhida">
          Nenhuma data selecionada.
        </p>

        <div class="botoes-etapa">
          <button type="button" class="botao-voltar" id="voltar-servicos">
            VOLTAR
          </button>
          <button type="button" id="continuar-horarios" disabled>
            CONTINUAR
          </button>
        </div>
      </section>
    </section>

    <section id="tela-horarios" class="tela-etapa" hidden>
      <section class="horarios">
        <p class="destaque">SUA AGENDA</p>
        <h2>Escolha seu horário</h2>
        <p class="calendario-subtitulo">
          Selecione o melhor horário para seu atendimento.
        </p>

        <div class="resumo-horario">
          <p><strong>Data:</strong> <span id="resumo-data"></span></p>
          <p><strong>Duração:</strong> <span id="resumo-duracao"></span></p>
        </div>

        <h3 class="titulo-horarios">Horários disponíveis</h3>
        <div class="grade-horarios" id="grade-horarios"></div>

        <p class="horario-escolhido" id="horario-escolhido">
          Nenhum horário selecionado.
        </p>

        <div class="botoes-etapa">
          <button type="button" class="botao-voltar" id="voltar-calendario">
            VOLTAR
          </button>
          <button type="button" id="continuar-confirmacao" disabled>
            CONTINUAR
          </button>
        </div>
      </section>
    </section>

    <section id="tela-confirmacao" class="tela-etapa" hidden>
      <section class="confirmacao">
        <p class="destaque">QUASE LÁ</p>
        <h2>Revise seu agendamento</h2>
        <p class="calendario-subtitulo">
          Confira os dados antes de finalizar.
        </p>

        <div class="cartao-confirmacao">
          <div class="confirmacao-cabecalho">
            <span>BARBEARIA</span>
            <h3>CORREIA</h3>
            <p>Resumo do seu atendimento</p>
          </div>

          <div class="confirmacao-secao">
            <h4>DADOS DO CLIENTE</h4>
            <p id="confirmacao-nome"></p>
            <p id="confirmacao-telefone"></p>
          </div>

          <div class="confirmacao-secao">
            <h4>SERVIÇOS ESCOLHIDOS</h4>
            <div id="confirmacao-servicos"></div>
          </div>

          <div class="confirmacao-secao">
            <h4>DATA E HORÁRIO</h4>
            <p id="confirmacao-data"></p>
            <p id="confirmacao-horario"></p>
          </div>

          <div class="confirmacao-totais">
            <p>Duração: <strong id="confirmacao-duracao"></strong></p>
            <p>Valor total: <strong id="confirmacao-total"></strong></p>
          </div>
        </div>

        <p class="aviso-confirmacao">
          Confira todas as informações antes de continuar.
        </p>

        <div class="botoes-etapa">
          <button type="button" class="botao-voltar" id="voltar-horarios">
            VOLTAR
          </button>
          <button type="button" id="botao-finalizar">
            CONFIRMAR AGENDAMENTO
          </button>
        </div>
      </section>
    </section>

    <footer>© 2027 BARBEARIA CORREIA</footer>
  </main>
</div>
`

// DADOS DO CLIENTE

let nomeCliente = ''
let telefoneCliente = ''

document.querySelector('#form-acesso').addEventListener('submit', evento => {
  evento.preventDefault()

  nomeCliente = document.querySelector('#nome-cliente').value.trim()
  telefoneCliente = document.querySelector('#telefone-cliente').value.trim()

  if (nomeCliente.length < 3 || telefoneCliente.replace(/\D/g, '').length < 10) {
    alert('Confira seu nome e telefone.')
    return
  }

  document.querySelector('#tela-acesso').hidden = true
  document.querySelector('#pagina-agendamento').hidden = false

  document.querySelector('#saudacao-cliente').textContent =
    `Olá, ${nomeCliente}! Escolha seus serviços.`

  window.scrollTo({ top: 0, behavior: 'smooth' })
})

// NAVEGAÇÃO

function abrirEtapa(etapa) {
  document.querySelector('#tela-servicos').hidden = etapa !== 1
  document.querySelector('#tela-calendario').hidden = etapa !== 2
  document.querySelector('#tela-horarios').hidden = etapa !== 3
  document.querySelector('#tela-confirmacao').hidden = etapa !== 4

  document.querySelector('#indicador-servicos')
    .classList.toggle('etapa-ativa', etapa === 1)

  document.querySelector('#indicador-data')
    .classList.toggle('etapa-ativa', etapa === 2)

  document.querySelector('#indicador-horario')
    .classList.toggle('etapa-ativa', etapa === 3)

  document.querySelector('#indicador-confirmacao')
    .classList.toggle('etapa-ativa', etapa === 4)

  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// SERVIÇOS

const cartoes = document.querySelectorAll('.servico')

function formatarDuracao(minutos) {
  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60

  if (horas && resto) return `${horas}h ${resto}min`
  if (horas) return `${horas}h`
  return `${resto} min`
}

function obterDuracaoTotal() {
  return [...document.querySelectorAll('.servico.selecionado')]
    .reduce((soma, item) => soma + Number(item.dataset.duracao), 0)
}

function atualizarTotal() {
  const selecionados = [...document.querySelectorAll('.servico.selecionado')]

  const total = selecionados.reduce(
    (soma, item) => soma + Number(item.dataset.preco), 0
  )

  document.querySelector('#total').textContent =
    total.toFixed(2).replace('.', ',')

  document.querySelector('#duracao-total').textContent =
    formatarDuracao(obterDuracaoTotal())
}

function atualizarBloqueios() {
  const corteSelecionado = document.querySelector(
    '.servico.selecionado[data-preco="30"]'
  )

  const combinadoSelecionado = document.querySelector(
    '.servico.selecionado[data-inclui-corte="true"]'
  )

  cartoes.forEach(cartao => {
    const incluiCorte = cartao.dataset.incluiCorte === 'true'
    const eCorte = cartao.dataset.preco === '30'

    const bloqueado =
      (incluiCorte && corteSelecionado) ||
      (eCorte && combinadoSelecionado)

    cartao.classList.toggle('bloqueado', Boolean(bloqueado))
  })
}

cartoes.forEach(cartao => {
  cartao.addEventListener('click', () => {
    if (cartao.classList.contains('bloqueado')) return

    cartao.classList.toggle('selecionado')
    atualizarTotal()
    atualizarBloqueios()
  })
})

document.querySelector('#continuar-calendario').addEventListener('click', () => {
  if (!document.querySelector('.servico.selecionado')) {
    alert('Escolha pelo menos um serviço para continuar.')
    return
  }

  abrirEtapa(2)
})

document.querySelector('#voltar-servicos').addEventListener('click', () => {
  abrirEtapa(1)
})

// CALENDÁRIO

const hoje = new Date()
hoje.setHours(0, 0, 0, 0)

let mesAtual = new Date(hoje.getFullYear(), hoje.getMonth(), 1)
let dataSelecionada = null
let horarioSelecionado = null

const nomesMeses = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril',
  'Maio', 'Junho', 'Julho', 'Agosto',
  'Setembro', 'Outubro', 'Novembro', 'Dezembro'
]

function renderizarCalendario() {
  const ano = mesAtual.getFullYear()
  const mes = mesAtual.getMonth()

  document.querySelector('#mes-ano').textContent =
    `${nomesMeses[mes]} ${ano}`

  const primeiroDia = new Date(ano, mes, 1).getDay()
  const quantidadeDias = new Date(ano, mes + 1, 0).getDate()

  const areaDias = document.querySelector('#dias-calendario')
  areaDias.innerHTML = ''

  for (let i = 0; i < primeiroDia; i++) {
    const vazio = document.createElement('span')
    vazio.className = 'dia-vazio'
    areaDias.appendChild(vazio)
  }

  for (let dia = 1; dia <= quantidadeDias; dia++) {
    const data = new Date(ano, mes, dia)
    const botao = document.createElement('button')

    botao.type = 'button'
    botao.className = 'dia-calendario'
    botao.textContent = dia

    const passado = data < hoje
    const fechado = data.getDay() === 1

    if (passado || fechado) {
      botao.disabled = true
      botao.classList.add('dia-indisponivel')
    } else {
      botao.dataset.data =
        `${ano}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
    }

    if (dataSelecionada && data.getTime() === dataSelecionada.getTime()) {
      botao.classList.add('dia-selecionado')
    }

    areaDias.appendChild(botao)
  }

  document.querySelector('#mes-anterior').disabled =
    ano === hoje.getFullYear() && mes <= hoje.getMonth()
}

renderizarCalendario()

document.querySelector('#mes-anterior').addEventListener('click', () => {
  mesAtual.setMonth(mesAtual.getMonth() - 1)
  renderizarCalendario()
})

document.querySelector('#proximo-mes').addEventListener('click', () => {
  mesAtual.setMonth(mesAtual.getMonth() + 1)
  renderizarCalendario()
})

document.querySelector('#dias-calendario').addEventListener('click', evento => {
  const botao = evento.target.closest('[data-data]')
  if (!botao) return

  const [ano, mes, dia] = botao.dataset.data.split('-').map(Number)

  dataSelecionada = new Date(ano, mes - 1, dia)
  horarioSelecionado = null

  document.querySelector('#data-escolhida').textContent =
    `Data escolhida: ${dataSelecionada.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })}`

  document.querySelector('#continuar-horarios').disabled = false

  renderizarCalendario()
})

document.querySelector('#continuar-horarios').addEventListener('click', () => {
  if (!dataSelecionada) return

  renderizarHorarios()
  abrirEtapa(3)
})

// HORÁRIOS

function renderizarHorarios() {
  const diaSemana = dataSelecionada.getDay()

  const funcionamento = {
    0: { abertura: 10 * 60, fechamento: 16 * 60 },
    2: { abertura: 14 * 60, fechamento: 20 * 60 },
    3: { abertura: 14 * 60, fechamento: 20 * 60 },
    4: { abertura: 14 * 60, fechamento: 20 * 60 },
    5: { abertura: 14 * 60, fechamento: 20 * 60 },
    6: { abertura: 10 * 60, fechamento: 20 * 60 }
  }

  const expediente = funcionamento[diaSemana]
  const duracao = obterDuracaoTotal()

  document.querySelector('#resumo-data').textContent =
    dataSelecionada.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })

  document.querySelector('#resumo-duracao').textContent =
    formatarDuracao(duracao)

  const grade = document.querySelector('#grade-horarios')
  grade.innerHTML = ''

  for (
    let horario = expediente.abertura;
    horario + duracao <= expediente.fechamento;
    horario += 30
  ) {
    const horas = String(Math.floor(horario / 60)).padStart(2, '0')
    const minutos = String(horario % 60).padStart(2, '0')
    const textoHorario = `${horas}:${minutos}`

    const botao = document.createElement('button')
    botao.type = 'button'
    botao.className = 'horario-opcao'
    botao.textContent = textoHorario
    botao.dataset.horario = textoHorario

    if (horarioSelecionado === textoHorario) {
      botao.classList.add('horario-selecionado')
    }

    grade.appendChild(botao)
  }

  if (grade.children.length === 0) {
    grade.textContent = 'Não há horários disponíveis para essa duração.'
  }

  document.querySelector('#horario-escolhido').textContent =
    horarioSelecionado
      ? `Horário escolhido: ${horarioSelecionado}`
      : 'Nenhum horário selecionado.'

  document.querySelector('#continuar-confirmacao').disabled =
    !horarioSelecionado
}

document.querySelector('#grade-horarios').addEventListener('click', evento => {
  const botao = evento.target.closest('[data-horario]')
  if (!botao) return

  horarioSelecionado = botao.dataset.horario
  renderizarHorarios()
})

document.querySelector('#voltar-calendario').addEventListener('click', () => {
  abrirEtapa(2)
})

document.querySelector('#continuar-confirmacao').addEventListener('click', () => {
  if (!horarioSelecionado) return

  preencherConfirmacao()
  abrirEtapa(4)
})

// CONFIRMAÇÃO

function preencherConfirmacao() {
  const selecionados = [...document.querySelectorAll('.servico.selecionado')]

  const total = selecionados.reduce(
    (soma, item) => soma + Number(item.dataset.preco), 0
  )

  document.querySelector('#confirmacao-nome').textContent = nomeCliente
  document.querySelector('#confirmacao-telefone').textContent = telefoneCliente

  const lista = document.querySelector('#confirmacao-servicos')
  lista.innerHTML = ''

  selecionados.forEach(item => {
    const linha = document.createElement('p')
    linha.textContent =
      `${item.querySelector('h3').textContent} — R$ ${Number(item.dataset.preco).toFixed(2).replace('.', ',')}`
    lista.appendChild(linha)
  })

  document.querySelector('#confirmacao-data').textContent =
    dataSelecionada.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })

  document.querySelector('#confirmacao-horario').textContent =
    `Horário: ${horarioSelecionado}`

  document.querySelector('#confirmacao-duracao').textContent =
    formatarDuracao(obterDuracaoTotal())

  document.querySelector('#confirmacao-total').textContent =
    `R$ ${total.toFixed(2).replace('.', ',')}`
}

document.querySelector('#voltar-horarios').addEventListener('click', () => {
  abrirEtapa(3)
})

// SALVAR AGENDAMENTO NO SUPABASE

document.querySelector('#botao-finalizar').addEventListener('click', async () => {
  const botao = document.querySelector('#botao-finalizar')

  if (!dataSelecionada || !horarioSelecionado) {
    alert('Escolha uma data e um horário.')
    return
  }

  const selecionados = [...document.querySelectorAll('.servico.selecionado')]

  const nomesSelecionados = selecionados.map(item =>
    item.querySelector('h3').textContent
  )

  const dataFormatada = [
    dataSelecionada.getFullYear(),
    String(dataSelecionada.getMonth() + 1).padStart(2, '0'),
    String(dataSelecionada.getDate()).padStart(2, '0')
  ].join('-')

  botao.disabled = true
  botao.textContent = 'SALVANDO AGENDAMENTO...'

  try {
    const { data: servicosBanco, error: erroServicos } = await supabase
      .from('servicos')
      .select('id, nome')
      .in('nome', nomesSelecionados)

    if (erroServicos) throw erroServicos

    if (!servicosBanco || servicosBanco.length !== nomesSelecionados.length) {
      throw new Error('Não foi possível localizar todos os serviços.')
    }

    const idsServicos = servicosBanco.map(servico => servico.id)

    const { data: agendamentoId, error: erroAgendamento } = await supabase
      .rpc('criar_agendamento', {
        p_nome: nomeCliente,
        p_telefone: telefoneCliente,
        p_data: dataFormatada,
        p_horario: `${horarioSelecionado}:00`,
        p_servicos: idsServicos
      })

    if (erroAgendamento) throw erroAgendamento

    console.log('Agendamento salvo:', agendamentoId)

    botao.textContent = 'AGENDAMENTO CONFIRMADO!'

    alert('Seu agendamento foi realizado com sucesso!')

  } catch (erro) {
    console.error('Erro ao agendar:', erro)

    alert('Não foi possível realizar o agendamento: ' + erro.message)

    botao.disabled = false
    botao.textContent = 'CONFIRMAR AGENDAMENTO'
  }
})

// ========================================
// ÁREA ADMINISTRATIVA - BARBEARIA CORREIA
// ========================================

const UID_BARBEARIA = 'aed6204b-07e7-4798-97ef-325aacfc7244'

const linkAdmin = document.createElement('button')

linkAdmin.type = 'button'
linkAdmin.textContent = 'ÁREA ADMINISTRATIVA'
linkAdmin.className = 'link-area-admin'

document.querySelector('.informacoes-barbearia').appendChild(linkAdmin)

const telaAdmin = document.createElement('section')

telaAdmin.id = 'tela-admin'
telaAdmin.hidden = true

telaAdmin.innerHTML = `
  <div class="admin-container">

    <header class="admin-topo">
      <p>BARBEARIA</p>
      <h1>CORREIA</h1>
      <span>PAINEL ADMINISTRATIVO</span>
    </header>

    <section id="admin-login" class="admin-card">
      <h2>Acesso do barbeiro</h2>
      <p>Entre com a conta administrativa.</p>

      <form id="form-admin">
        <label for="admin-email">E-mail</label>
        <input
          id="admin-email"
          type="email"
          placeholder="E-mail da barbearia"
          required
        >

        <label for="admin-senha">Senha</label>
        <input
          id="admin-senha"
          type="password"
          placeholder="Digite sua senha"
          required
        >

        <button type="submit" id="admin-entrar">
          ENTRAR NO PAINEL
        </button>
      </form>

      <p id="admin-erro" class="admin-erro"></p>
    </section>

    <section id="admin-painel" hidden>
      <div class="admin-painel-cabecalho">
        <div>
          <p>GERENCIAMENTO</p>
          <h2>Agendamentos</h2>
        </div>

        <button type="button" id="admin-sair">
          SAIR
        </button>
      </div>

      <button type="button" id="admin-atualizar">
        ATUALIZAR AGENDAMENTOS
      </button>

      <p id="admin-carregando"></p>
      <div id="admin-lista"></div>
    </section>

    <button type="button" id="admin-voltar" class="admin-voltar">
      VOLTAR AO AGENDAMENTO
    </button>

  </div>
`

document.querySelector('#app').appendChild(telaAdmin)

// ESTILOS ADMINISTRATIVOS

const estiloAdmin = document.createElement('style')

estiloAdmin.textContent = `
  .link-area-admin {
    display: block;
    margin: 28px auto 0;
    padding: 10px 18px;
    background: transparent;
    color: #c9a45c;
    border: 1px solid #8c713d;
    border-radius: 5px;
    cursor: pointer;
    letter-spacing: 1px;
    font-size: 11px;
  }

  #tela-admin {
    min-height: 100vh;
    background: #101010;
    color: #f5f0e7;
    padding: 35px 18px;
  }

  .admin-container {
    width: 100%;
    max-width: 850px;
    margin: 0 auto;
  }

  .admin-topo {
    text-align: center;
    margin-bottom: 35px;
  }

  .admin-topo p,
  .admin-painel-cabecalho p {
    color: #c9a45c;
    letter-spacing: 3px;
    font-size: 12px;
  }

  .admin-topo h1 {
    font-size: 34px;
    letter-spacing: 3px;
    margin: 8px 0;
  }

  .admin-topo span {
    color: #aaa;
    font-size: 11px;
    letter-spacing: 2px;
  }

  .admin-card {
    max-width: 430px;
    margin: 0 auto;
    padding: 28px;
    background: #1b1b1b;
    border: 1px solid #393126;
    border-radius: 10px;
  }

  .admin-card h2,
  .admin-painel-cabecalho h2 {
    color: #c9a45c;
  }

  .admin-card label {
    display: block;
    margin: 18px 0 7px;
  }

  .admin-card input {
    width: 100%;
    box-sizing: border-box;
    padding: 13px;
    background: #101010;
    color: white;
    border: 1px solid #51452f;
    border-radius: 5px;
  }

  .admin-card button,
  #admin-atualizar {
    width: 100%;
    margin-top: 22px;
    padding: 14px;
    background: #c9a45c;
    color: #111;
    border: none;
    border-radius: 5px;
    font-weight: bold;
    cursor: pointer;
  }

  .admin-erro {
    color: #ff7777;
    font-size: 13px;
  }

  .admin-painel-cabecalho {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
  }

  #admin-sair {
    padding: 10px 18px;
    background: transparent;
    color: #c9a45c;
    border: 1px solid #8c713d;
    border-radius: 5px;
    cursor: pointer;
  }

  .admin-agendamento {
    margin-top: 18px;
    padding: 20px;
    background: #1b1b1b;
    border: 1px solid #393126;
    border-radius: 8px;
  }

  .admin-agendamento h3 {
    color: #c9a45c;
    margin-top: 0;
  }

  .admin-agendamento p {
    line-height: 1.6;
    overflow-wrap: anywhere;
  }

  .admin-status {
    color: #c9a45c;
    font-weight: bold;
  }

  .admin-acoes {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 15px;
  }

  .admin-acoes button {
    padding: 11px 15px;
    border-radius: 5px;
    border: 1px solid #c9a45c;
    cursor: pointer;
  }

  .admin-confirmar {
    background: #c9a45c;
    color: #111;
  }

  .admin-cancelar {
    background: transparent;
    color: #e5a0a0;
  }

  .admin-voltar {
    display: block;
    margin: 28px auto;
    background: transparent;
    color: #c9a45c;
    border: none;
    cursor: pointer;
  }

  @media (max-width: 500px) {
    .admin-card {
      padding: 20px;
    }

    .admin-painel-cabecalho h2 {
      font-size: 22px;
    }
  }
`

document.head.appendChild(estiloAdmin)

// ABRIR E FECHAR A ÁREA ADMINISTRATIVA

linkAdmin.addEventListener('click', () => {
  document.querySelector('#tela-acesso').hidden = true
  document.querySelector('#pagina-agendamento').hidden = true
  telaAdmin.hidden = false
})

document.querySelector('#admin-voltar').addEventListener('click', () => {
  telaAdmin.hidden = true

  const jaEntrou = Boolean(nomeCliente)

  document.querySelector('#tela-acesso').hidden = jaEntrou
  document.querySelector('#pagina-agendamento').hidden = !jaEntrou
})

// LOGIN ADMINISTRATIVO

document.querySelector('#form-admin').addEventListener('submit', async evento => {
  evento.preventDefault()

  const email = document.querySelector('#admin-email').value.trim()
  const senha = document.querySelector('#admin-senha').value
  const botao = document.querySelector('#admin-entrar')
  const erro = document.querySelector('#admin-erro')

  erro.textContent = ''
  botao.disabled = true
  botao.textContent = 'VERIFICANDO...'

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: senha
    })

    if (error) throw error

    if (data.user.id !== UID_BARBEARIA) {
      await supabase.auth.signOut()
      throw new Error('Esta conta não tem autorização administrativa.')
    }

    document.querySelector('#admin-login').hidden = true
    document.querySelector('#admin-painel').hidden = false

    await carregarAgendamentosAdmin()

  } catch (erroLogin) {
    erro.textContent = erroLogin.message || 'Não foi possível entrar.'
  } finally {
    botao.disabled = false
    botao.textContent = 'ENTRAR NO PAINEL'
  }
})

// BUSCAR AGENDAMENTOS

async function carregarAgendamentosAdmin() {
  const carregando = document.querySelector('#admin-carregando')
  const lista = document.querySelector('#admin-lista')

  carregando.textContent = 'Carregando agendamentos...'
  lista.innerHTML = ''

  try {
    const { data, error } = await supabase
      .from('agendamentos')
      .select(`
        id,
        data,
        horario,
        valor_total,
        status,
        cliente:clientes (
          nome,
          telefone
        ),
        itens:agendamento_servicos (
          preco_unitario,
          servico:servicos (
            nome
          )
        )
      `)
      .order('data', { ascending: true })
      .order('horario', { ascending: true })

    if (error) throw error

    carregando.textContent = ''

    if (!data || data.length === 0) {
      lista.textContent = 'Nenhum agendamento encontrado.'
      return
    }

    data.forEach(agendamento => {
      const cartao = document.createElement('article')
      cartao.className = 'admin-agendamento'

      const titulo = document.createElement('h3')
      titulo.textContent = `Agendamento #${agendamento.id}`

      const cliente = document.createElement('p')
      cliente.textContent =
        `Cliente: ${agendamento.cliente?.nome || 'Não informado'}`

      const telefone = document.createElement('p')
      telefone.textContent =
        `Telefone: ${agendamento.cliente?.telefone || 'Não informado'}`

      const dataTexto = document.createElement('p')
      dataTexto.textContent =
        `Data: ${new Date(`${agendamento.data}T12:00:00`).toLocaleDateString('pt-BR')}`

      const horario = document.createElement('p')
      horario.textContent =
        `Horário: ${String(agendamento.horario).slice(0, 5)}`

      const servicosTexto = document.createElement('p')
      const nomesServicos = (agendamento.itens || [])
        .map(item => item.servico?.nome || 'Serviço')
        .join(', ')

      servicosTexto.textContent = `Serviços: ${nomesServicos || 'Não informado'}`

      const valor = document.createElement('p')
      valor.textContent =
        `Total: R$ ${Number(agendamento.valor_total).toFixed(2).replace('.', ',')}`

      const status = document.createElement('p')
      status.className = 'admin-status'
      status.textContent = `Status: ${agendamento.status}`

      cartao.append(
        titulo,
        cliente,
        telefone,
        dataTexto,
        horario,
        servicosTexto,
        valor,
        status
      )

      const acoes = document.createElement('div')
      acoes.className = 'admin-acoes'

      if (agendamento.status !== 'confirmado' &&
          agendamento.status !== 'cancelado') {

        const confirmar = document.createElement('button')
        confirmar.className = 'admin-confirmar'
        confirmar.textContent = 'CONFIRMAR'

        confirmar.addEventListener('click', () => {
          atualizarStatusAdmin(agendamento.id, 'confirmado')
        })

        acoes.appendChild(confirmar)
      }

      if (agendamento.status !== 'cancelado') {
        const cancelar = document.createElement('button')
        cancelar.className = 'admin-cancelar'
        cancelar.textContent = 'CANCELAR'

        cancelar.addEventListener('click', () => {
          if (confirm('Deseja realmente cancelar este agendamento?')) {
            atualizarStatusAdmin(agendamento.id, 'cancelado')
          }
        })

        acoes.appendChild(cancelar)
      }

      cartao.appendChild(acoes)
      lista.appendChild(cartao)
    })

  } catch (erro) {
    carregando.textContent =
      'Erro ao carregar agendamentos: ' + erro.message
  }
}

// ATUALIZAR STATUS

async function atualizarStatusAdmin(id, novoStatus) {
  try {
    const { error } = await supabase
      .from('agendamentos')
      .update({ status: novoStatus })
      .eq('id', id)

    if (error) throw error

    await carregarAgendamentosAdmin()

  } catch (erro) {
    alert('Não foi possível atualizar: ' + erro.message)
  }
}

// ATUALIZAR LISTA MANUALMENTE

document.querySelector('#admin-atualizar').addEventListener('click', () => {
  carregarAgendamentosAdmin()
})

// SAIR DA CONTA ADMINISTRATIVA

document.querySelector('#admin-sair').addEventListener('click', async () => {
  const { error } = await supabase.auth.signOut()

  if (error) {
    alert('Não foi possível sair: ' + error.message)
    return
  }

  document.querySelector('#admin-painel').hidden = true
  document.querySelector('#admin-login').hidden = false
  document.querySelector('#admin-email').value = ''
  document.querySelector('#admin-senha').value = ''
  document.querySelector('#admin-erro').textContent = ''

  telaAdmin.hidden = true
  document.querySelector('#tela-acesso').hidden = false
  document.querySelector('#pagina-agendamento').hidden = true
})
