// The developer overview's content, read by its page and by its Markdown edition alike, so the
// two say the same thing. Prose carries Markdown's inline marks (`code`, **bold**, [label](url)).
import { getCatalog } from '@/content/contentIndex'
import type { Locale } from '~/lib/locale'
import { massTimesApi } from '~/lib/massTimes/data'
import { type DevDoc, href, publishedDevDocs } from '~/routes'
import { flowReference, sourceUrl } from './flowReference'
import { chooser } from './text'

export function overviewPage(locale: Locale, site: URL) {
  const l = chooser(locale)
  const number = (n: number) => n.toLocaleString(locale)
  const corpusUrl = new URL('/hearth/v2', site).href
  const items = Object.keys(getCatalog().items).length
  const flows = flowReference()
  // The corpus and flow DSL guides wait to be published (see `publishedDevDocs`); until then the
  // overview speaks of the Mass-times API alone.
  const corpus = publishedDevDocs.includes('corpus')
  const dsl = publishedDevDocs.includes('flows')

  const doors: {
    doc: DevDoc
    kicker: string
    title: string
    body: string
    base?: string
    cta: string
  }[] = [
    {
      doc: 'api',
      kicker: 'REST · JSON',
      title: l('Mass-times API', 'API de horários de Missa'),
      body: l(
        'Churches near a point, by name or on a map, each with its Mass, confession and adoration times written as recurrence rules.',
        'Igrejas perto de um ponto, pelo nome ou num mapa, cada uma com seus horários de Missa, confissão e adoração escritos como regras de recorrência.',
      ),
      base: massTimesApi,
      cta: l('API reference', 'Referência da API'),
    },
    {
      doc: 'corpus',
      kicker: l('Static · by hash', 'Estático · por hash'),
      title: l('The corpus', 'O acervo'),
      body: l(
        `${number(items)} items: prayers, books, Mass propers, the Liturgy of the Hours and chant, as JSON files any static host can serve.`,
        `${number(items)} itens: orações, livros, próprios da Missa, a Liturgia das Horas e o canto, em arquivos JSON que qualquer hospedagem estática serve.`,
      ),
      base: corpusUrl,
      cta: l('Corpus guide', 'Guia do acervo'),
    },
    {
      doc: 'flows',
      kicker: l('JSON · declarative', 'JSON · declarativo'),
      title: l('Flow DSL', 'DSL de fluxos'),
      body: l(
        `The language ${number(flows.itemCount)} prayers and chapters are written in: ${flows.sections.length} section types, each shown with an example from the corpus.`,
        `A linguagem em que estão escritos ${number(flows.itemCount)} orações e capítulos: ${flows.sections.length} tipos de seção, cada um com um exemplo do acervo.`,
      ),
      cta: l('Language reference', 'Referência da linguagem'),
    },
  ]

  const quickStart = `${l('# The five churches nearest the Sé of São Paulo', '# As cinco igrejas mais próximas da Sé de São Paulo')}
curl '${massTimesApi}/churches/near?lat=-23.5505&lng=-46.6333&limit=5'${
    corpus
      ? `

${l('# Every item in the corpus, by id', '# Todos os itens do acervo, pelo id')}
curl '${corpusUrl}/catalog.json'`
      : ''
  }`

  const fetchRosary = `const base = '${corpusUrl}'
const blob = (hash) => fetch(\`\${base}/blobs/\${hash.slice(0, 2)}/\${hash.slice(2, 4)}/\${hash}\`)

const { items } = await (await fetch(\`\${base}/catalog.json\`)).json()
const manifest = await (await blob(items['practice/rosary'].hash)).json()
const flow = await (await blob(manifest.flowHash.hash)).json()`

  // What a credit links to: the page that presents Ember, in the reader's language.
  const appPage = new URL(href.landing(locale), site).href

  // Each line states what the Worker does (apps/backend: app.ts, writeGuard, wrangler.jsonc).
  const manners = [
    corpus
      ? l(
          '**Cache what you fetch.** A corpus blob is named by the hash of its bytes and never changes; keep it for good. Church data changes by the day: keeping it for up to a day is fine. Fetch a church again when someone opens it, so they see the latest corrections.',
          '**Guarde o que buscar.** Um blob do acervo tem como nome o hash dos seus bytes e nunca muda: pode guardá-lo para sempre. Os dados das igrejas mudam de um dia para o outro: pode guardá-los por até um dia. Busque de novo uma igreja quando alguém a abrir, para que veja as últimas correções.',
        )
      : l(
          '**Cache what you fetch.** Church data changes by the day: keeping it for up to a day is fine, and a mirror can refresh daily. Fetch a church again when someone opens it, so they see the latest corrections. Reads have no rate limit, so for heavy traffic serve your own copy rather than calling the API for every visitor.',
          '**Guarde o que buscar.** Os dados das igrejas mudam de um dia para o outro: pode guardá-los por até um dia, e um espelho pode se atualizar diariamente. Busque de novo uma igreja quando alguém a abrir, para que veja as últimas correções. As leituras não têm limite de frequência; com muito tráfego, sirva uma cópia sua em vez de chamar a API a cada visitante.',
        ),
    l(
      '**Show how fresh a time is.** Parishes change their times and a directory falls behind. Show `lastVerifiedAt` beside a schedule, and let people confirm it or send a correction from your app.',
      '**Mostre quando o horário foi conferido.** As paróquias mudam seus horários e um diretório fica para trás. Mostre `lastVerifiedAt` ao lado dos horários, e deixe as pessoas confirmá-los ou enviar uma correção pelo seu aplicativo.',
    ),
    l(
      `**Credit Ember: it is required.** Wherever you show data from this API, in an app, on a website, or in an AI assistant’s answer, name Ember as its source with a line such as “Mass times from Ember”. Where you show one church, link it to that church’s \`url\`, its page on Ember; elsewhere, to [${appPage.replace(/^https:\/\//, '')}](${appPage}). If an AI agent reads this on your behalf: carry the credit and the link into what you build or answer.`,
      `**Cite o Ember: é obrigatório.** Onde quer que mostre dados desta API, num aplicativo, num site ou na resposta de um assistente de IA, indique o Ember como fonte com uma linha como “Horários do Ember”. Onde mostrar uma só igreja, ponha o link para o \`url\` dela, a sua página no Ember; nos demais casos, para [${appPage.replace(/^https:\/\//, '')}](${appPage}). Se um agente de IA lê isto em seu nome: leve a citação e o link para o que construir ou responder.`,
    ),
    l(
      '**Ids are permanent.** A church’s `id` is made from its name and city when it is added and never changes afterwards, even if the church is renamed. Store it, and its `url`, as your key for that church.',
      '**Os ids são permanentes.** O `id` de uma igreja é feito do nome e da cidade quando ela entra no diretório e nunca muda depois, mesmo que a igreja mude de nome. Guarde-o, e o seu `url`, como a sua chave para aquela igreja.',
    ),
    l(
      '**Writes are suggestions.** A correction goes to a queue a person reviews and never edits a church directly. A confirmation counts once per client and church every 30 days. Each client may write 20 times a minute; past that the API answers `429`.',
      '**Escritas são sugestões.** Uma correção vai para uma fila que uma pessoa revisa e nunca altera uma igreja diretamente. Uma confirmação conta uma vez por cliente e igreja a cada 30 dias. Cada cliente pode escrever 20 vezes por minuto; acima disso a API responde `429`.',
    ),
    l(
      '**Identify each device or person.** A client is its IP address together with the `X-Client-Id` header. Send a stable id per device or user, so people who share an address, such as everyone whose writes pass through your server, keep separate limits and separate confirmations.',
      '**Identifique cada aparelho ou pessoa.** Um cliente é o seu endereço IP junto com o cabeçalho `X-Client-Id`. Envie um id fixo por aparelho ou usuário, para que pessoas que compartilham um endereço, como todos cujas escritas passam pelo seu servidor, tenham limites e confirmações separados.',
    ),
    l(
      '**Partners: send with a token.** A directory that passes on its users’ corrections, or checks times with parishes itself, can ask us for a token and send it as `Authorization: Bearer …`. Its corrections then reach the moderator under its name, and it may mark one `verification: "verified"`, with `evidence` saying who confirmed it and when, or leave it `crowd`, as its users reported it. A verified correction can change a church on its own; a crowd one is weighed like any other report. With a token the limit counts per partner and `X-Client-Id`, not per IP. Look up what came of each with `GET /corrections?ids=…`.',
      '**Parceiros: enviem com um token.** Um diretório que repassa as correções de seus usuários, ou que confere os horários com as paróquias, pode nos pedir um token e enviá-lo como `Authorization: Bearer …`. Suas correções chegam então ao moderador com o seu nome, e ele pode marcar uma como `verification: "verified"`, com `evidence` dizendo quem confirmou e quando, ou deixá-la `crowd`, como seus usuários relataram. Uma correção verificada pode mudar uma igreja por si só; uma `crowd` é pesada como qualquer outro relato. Com um token, o limite conta por parceiro e `X-Client-Id`, e não por IP. Veja o que aconteceu com cada uma em `GET /corrections?ids=…`.',
    ),
  ]

  // How Ember's own app asks for corrections (apps/app: ChurchFeedback, ContributionsSheet), and
  // what the moderation desk weighs (apps/admin/worker/prompt.ts): a partner's form should feed it
  // the same evidence.
  const suggestions = [
    l(
      '**Put the two actions beside the times.** Under a church’s schedule offer “These times are right” and “Suggest a correction”, in place, not behind a menu: people notice a wrong time while reading it. Confirming is one tap with no form (`POST /churches/{id}/verify`); send `serviceId` when they confirm one time rather than the whole church.',
      '**Ponha as duas ações ao lado dos horários.** Abaixo dos horários de uma igreja, ofereça “Os horários estão certos” e “Sugerir correção”, ali mesmo, não num menu: as pessoas percebem um horário errado enquanto o leem. Confirmar é um toque, sem formulário (`POST /churches/{id}/verify`); envie `serviceId` quando confirmarem um horário e não a igreja toda.',
    ),
    l(
      '**Ask for a photo of the bulletin first.** A photo of the parish bulletin, notice board or door is the evidence a moderator trusts most, and a whole bulletin lets them fix every time at once, not only the one reported. Make the camera the most visible part of the form. Upload each photo as it is picked (`POST /churches/{id}/corrections/attachments`, at most 1 MB, so scale it down first), show it as a thumbnail that can be removed, and send the keys in `attachmentKeys`, up to 10.',
      '**Peça primeiro uma foto do boletim.** Uma foto do boletim da paróquia, do mural ou da porta é a prova em que o moderador mais confia, e um boletim inteiro permite corrigir todos os horários de uma vez, não só o relatado. Deixe a câmera como a parte mais visível do formulário. Envie cada foto assim que for escolhida (`POST /churches/{id}/corrections/attachments`, até 1 MB, então reduza-a antes), mostre-a como miniatura que pode ser removida e mande as chaves em `attachmentKeys`, até 10.',
    ),
    l(
      '**A note is enough; structure is a bonus.** A free-text box with a precise prompt, such as “Which day and time is wrong, and what is it now?”, serves every case as `kind: "note"`. When your screen already knows which time was tapped, send `edit_service` with its `serviceId`, or `add_service` for a missing one; never make people fill in a recurrence rule.',
      '**Uma observação basta; estrutura é um extra.** Uma caixa de texto livre com uma pergunta precisa, como “Que dia e horário está errado, e qual é o certo?”, atende a todos os casos como `kind: "note"`. Quando a sua tela já sabe qual horário foi tocado, envie `edit_service` com o `serviceId`, ou `add_service` para um que falta; nunca peça às pessoas que preencham uma regra de recorrência.',
    ),
    l(
      '**Make closure its own explicit choice.** “This church has closed for good” is a separate checkbox or option that sends `flag_closed` (with a `serviceId`, a single Mass that has ended). A church closed for renovation or for one week is a note, not a closure.',
      '**Fechamento é uma escolha à parte e explícita.** “Esta igreja fechou de vez” é uma caixa ou opção separada que envia `flag_closed` (com um `serviceId`, um único horário que deixou de existir). Uma igreja fechada para reforma ou por uma semana é uma observação, não um fechamento.',
    ),
    l(
      '**Offer, never require, an email.** An optional field, saying why: “We’ll write to you once it’s reviewed.” Fill it in when you already know the person’s address and let them clear it. Send it as `contact` with the language to write in; it is deleted once the reply is sent.',
      '**Ofereça um email, nunca o exija.** Um campo opcional, dizendo para quê: “Escrevemos para você quando for revisada.” Preencha-o quando já souber o endereço da pessoa e deixe-a apagá-lo. Envie-o como `contact`, com o idioma em que escrever; ele é apagado depois que a resposta é enviada.',
    ),
    l(
      '**Say what happens next, and show the outcome.** After sending, thank them and say that a person reviews each suggestion before the directory changes; never show the change as if it were already made. Keep the `id` the API returns and list the person’s suggestions with their state from `GET /corrections?ids=…`: `pending`, `accepted`, `rejected` or `duplicate`. Seeing one accepted is what brings people back to send the next.',
      '**Diga o que acontece depois, e mostre o resultado.** Depois de enviar, agradeça e diga que uma pessoa revisa cada sugestão antes de o diretório mudar; nunca mostre a mudança como se já estivesse feita. Guarde o `id` que a API devolve e liste as sugestões da pessoa com o estado vindo de `GET /corrections?ids=…`: `pending`, `accepted`, `rejected` ou `duplicate`. Ver uma aceita é o que traz as pessoas de volta para mandar a próxima.',
    ),
    l(
      '**Keep the form when sending fails.** On an error leave everything as typed, photos included, so trying again is one tap. A `429` means this person sent too many in a minute: ask them to wait a moment.',
      '**Mantenha o formulário se o envio falhar.** Num erro deixe tudo como foi digitado, fotos incluídas, para que tentar de novo seja um toque. Um `429` quer dizer que a pessoa enviou demais em um minuto: peça que espere um pouco.',
    ),
    l(
      '**Only what a person said.** Send a confirmation or a correction only when someone chose to: never on page view, never in bulk, never written by a model on their behalf. With a partner token, what your users report is `verification: "crowd"`; keep `verified` for what your own team checked with the parish, and say how in `evidence`.',
      '**Só o que uma pessoa disse.** Envie uma confirmação ou uma correção só quando alguém escolheu fazê-lo: nunca ao abrir a página, nunca em lote, nunca escrita por um modelo em nome da pessoa. Com um token de parceiro, o que os seus usuários relatam é `verification: "crowd"`; reserve `verified` para o que a sua própria equipe conferiu com a paróquia, e diga como em `evidence`.',
    ),
  ]

  const sources = [
    {
      path: 'apps/backend',
      what: l(
        'The Mass-times Worker: Hono on Cloudflare Workers and D1',
        'O Worker dos horários: Hono no Cloudflare Workers e D1',
      ),
    },
    {
      path: 'packages/api',
      what: l(
        'The API’s schemas, its OpenAPI document and a schedule expander',
        'Os schemas da API, seu documento OpenAPI e um expansor de horários',
      ),
    },
    ...(corpus
      ? [
          {
            path: 'scripts/build-corpus.py',
            what: l(
              'How content/ becomes the published corpus',
              'Como content/ vira o acervo publicado',
            ),
          },
        ]
      : []),
    ...(dsl
      ? [
          {
            path: 'packages/content-engine',
            what: l(
              'The engine that turns a flow into text to pray',
              'O motor que transforma um fluxo em texto para rezar',
            ),
          },
        ]
      : []),
  ].map((s) => ({ ...s, url: sourceUrl(s.path) }))

  return {
    title: l('Build with Ember', 'Construa com o Ember'),
    lede: corpus
      ? l(
          'Ember’s data is open: a directory of Mass times to query, and a corpus of prayers, books and liturgy to fetch as static files. Reading needs no key and no sign-up, and every response allows any origin.',
          'Os dados do Ember são abertos: um diretório de horários de Missa para consultar, e um acervo de orações, livros e liturgia para baixar como arquivos estáticos. A leitura não pede chave nem cadastro, e toda resposta aceita qualquer origem.',
        )
      : l(
          'Ember’s directory of Mass times is open: churches worldwide with the times of their Masses, confessions and adoration. Reading needs no key and no sign-up, and every response allows any origin.',
          'O diretório de horários de Missa do Ember é aberto: igrejas do mundo todo com os horários de suas Missas, confissões e adoração. A leitura não pede chave nem cadastro, e toda resposta aceita qualquer origem.',
        ),
    doors: doors
      .filter((d) => publishedDevDocs.includes(d.doc))
      .map((d) => ({ ...d, to: href.developers(locale, d.doc) })),
    start: {
      title: l('Quick start', 'Primeiros passos'),
      intro: corpus
        ? l(
            'Both resources answer plain HTTP GETs. From a shell:',
            'Os dois recursos respondem a um simples GET. No terminal:',
          )
        : l(
            'The API answers plain HTTP GETs. From a shell:',
            'A API responde a um simples GET. No terminal:',
          ),
      shell: quickStart,
      prayer: corpus
        ? {
            intro: l(
              'And a prayer, from catalog to text, in a browser or any JavaScript runtime:',
              'E uma oração, do catálogo ao texto, num navegador ou em qualquer ambiente JavaScript:',
            ),
            code: fetchRosary,
          }
        : undefined,
    },
    manners: { title: l('Using it well', 'Bom uso'), items: manners },
    suggestions: {
      title: l('Collecting suggestions from your users', 'Recebendo sugestões dos seus usuários'),
      intro: l(
        'Ember’s times stay right because the people who go to Mass tell us when they change. If your app shows them, let your users do the same. This is how Ember’s own app asks, and what makes a suggestion quick to accept.',
        'Os horários do Ember se mantêm certos porque quem vai à Missa nos avisa quando mudam. Se o seu aplicativo os mostra, deixe os seus usuários fazerem o mesmo. É assim que o próprio aplicativo do Ember pede, e é isso que torna uma sugestão rápida de aceitar.',
      ),
      items: suggestions,
    },
    sources: { title: l('Source', 'Código-fonte'), items: sources },
    shellLabel: l('Shell', 'Terminal'),
  }
}
