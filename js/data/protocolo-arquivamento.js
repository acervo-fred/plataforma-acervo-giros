/* Protocolo de Arquivamento — Estrutura de Pastas V3 (aprovada em
   2026-12-02, a mesma do template __PROJETO_TEMPLATE_v3 no servidor e do
   LTO): IN 01–11 (o que chega), OUT 12–18 (o que sai), PROJETOS 19–22
   (o que se trabalha). Numeração contínua, subpasta herda o número do pai.

   Cada item-folha tem estado created/organized/nota guardado no projeto,
   no campo CAMPO_PROTOCOLO (ver getProtocolo/setProtocoloItem em
   js/data/store.js e js/data/firestore.js). Seção sem subpastas (ex.:
   01_BRUTOS) é ela mesma um item-folha, com o id da seção.

   O checklist antigo (12 seções, ids "1.1"…"12.2") fica intocado no campo
   protocoloArquivamento — os ids se repetem com outro significado (o
   antigo "11.2" era Legendada, o novo é Roteiros), por isso campo novo.
   Na primeira leitura ele é convertido pela tabela MAPA_V1_V3. */

export const CAMPO_PROTOCOLO = "protocoloV3";

export const GRUPOS_PROTOCOLO = [
  { id: "IN", desc: "Tudo que chega ao projeto" },
  { id: "OUT", desc: "Tudo que sai do projeto" },
  { id: "PROJETOS", desc: "Arquivos de trabalho dos softwares" },
];

const sec = (grupo, id, pasta, desc, items = []) => ({ grupo, id, pasta, desc, items });
const it = (id, pasta, desc) => ({ id, pasta, ...(desc ? { desc } : {}) });

export const SECOES_PROTOCOLO = [
  sec("IN", "01", "01_BRUTOS", "Material original de câmera + som direto, juntos, por diária (AAMMDD_D01_LOCAL)"),
  sec("IN", "02", "02_PROXIES", "Espelho exato das pastas do 01"),
  sec("IN", "03", "03_ARQUIVOS", "Material de terceiros / licenciado", [
    it("03.1", "03.1_ALTA", "Uma pasta por fonte: FONTE_AAAAMMDD"),
    it("03.2", "03.2_BAIXA_PESQUISA"),
    it("03.3", "03.3_PLANILHA_ARQUIVOS", "Planilha para localizar as fontes no futuro") ]),
  sec("IN", "04", "04_ARTES", "", [
    it("04.1", "04.1_GFX_VIDEOGRAFISMO"),
    it("04.2", "04.2_LETTERINGS_CREDITOS"),
    it("04.3", "04.3_LOGOS_LOUROS"),
    it("04.4", "04.4_CARTAZ") ]),
  sec("IN", "05", "05_VFX", "Planos de VFX recebidos (volta do 12.3)"),
  sec("IN", "06", "06_COR", "Retorno da cor (volta do 12.1)", [
    it("06.1", "06.1_BASE_LIMPA"),
    it("06.2", "06.2_COM_LETREIROS") ]),
  sec("IN", "07", "07_TRILHA", "Volta do 12.2", [
    it("07.1", "07.1_FAIXAS"),
    it("07.2", "07.2_CUE_SHEET") ]),
  sec("IN", "08", "08_MIX", "Volta do 12.2", [
    it("08.1", "08.1_STEREO_2.0"),
    it("08.2", "08.2_SURROUND_5.1"),
    it("08.3", "08.3_STEMS_M&E") ]),
  sec("IN", "09", "09_LEGENDA", ".srt / .stl, uma pasta por idioma (volta do 12.4)"),
  sec("IN", "10", "10_ACESSIBILIDADE", "Volta do 12.5", [
    it("10.1", "10.1_CC"),
    it("10.2", "10.2_LIBRAS"),
    it("10.3", "10.3_AUDIODESCRICAO") ]),
  sec("IN", "11", "11_DOCS", "", [
    it("11.1", "11.1_ODS"),
    it("11.2", "11.2_ROTEIROS"),
    it("11.3", "11.3_AUTORIZACOES_CONTRATOS"),
    it("11.4", "11.4_RELATORIOS", "Loggagem, relatórios de câmera e de som"),
    it("11.5", "11.5_TRANSCRICOES") ]),

  sec("OUT", "12", "12_ENVIOS", "Turnovers para terceiros — cada um volta numa pasta do IN", [
    it("12.1", "12.1_PARA_COR", "Volta em 06_COR"),
    it("12.2", "12.2_PARA_SOM_TRILHA", "Volta em 07_TRILHA / 08_MIX"),
    it("12.3", "12.3_PARA_VFX", "Pulls de VFX — voltam em 05_VFX"),
    it("12.4", "12.4_PARA_LEGENDA", "Volta em 09_LEGENDA"),
    it("12.5", "12.5_PARA_ACESSIBILIDADE", "Volta em 10_ACESSIBILIDADE") ]),
  sec("OUT", "13", "13_APROVACAO", "Cortes com marca d'água, versionados: AAMMDD_V01"),
  sec("OUT", "14", "14_MASTER", "", [
    it("14.1", "14.1_PRORES"),
    it("14.2", "14.2_H264"),
    it("14.3", "14.3_TEXTLESS"),
    it("14.4", "14.4_LEGENDADA") ]),
  sec("OUT", "15", "15_DELIVERY", "Uma pasta por destino (canal, plataforma)"),
  sec("OUT", "16", "16_DCP", ""),
  sec("OUT", "17", "17_DEPOSITO", "", [
    it("17.1", "17.1_CPB"),
    it("17.2", "17.2_CINEMATECA") ]),
  sec("OUT", "18", "18_DIVULGACAO", "", [
    it("18.1", "18.1_TRAILER_TEASER_PROMO"),
    it("18.2", "18.2_MAKING_OF"),
    it("18.3", "18.3_STILLS_FOTOS") ]),

  sec("PROJETOS", "19", "19_EDICAO", "Premiere / Avid / Resolve (edição)"),
  sec("PROJETOS", "20", "20_FINALIZACAO", "Conform, cor, masterização + STILLS de referência"),
  sec("PROJETOS", "21", "21_MOTION", "After Effects, Illustrator etc."),
  sec("PROJETOS", "22", "22_SOM", "Sessões Pro Tools / AAF"),
];

// referência estática — 6 fases do processo (não interativo), texto
// vindo do PDF "Protocolo de Arquivamento" (~/Desktop)
export const FASES_PROCESSO = [
  { titulo: "Levantamento do material", desc: "Identificação de todos os materiais existentes: HDs, pastas em servidores, mídias físicas etc." },
  { titulo: "Organização do material", desc: "Estruturação das pastas conforme o padrão do protocolo." },
  { titulo: "Catalogação dos brutos", desc: "Catalogação completa de todo o material bruto da obra (metadados, descrições, indexação)." },
  { titulo: "Catalogação de material adicional", desc: "Catalogação dos arquivos e materiais complementares (documentos, artes, projetos etc.)." },
  { titulo: "Backup do projeto organizado", desc: "Geração de cópias de segurança do projeto organizado em pelo menos duas mídias diferentes." },
  { titulo: "Arquivamento", desc: "Armazenamento final do projeto em mídia de longo prazo, com identificação e registro no sistema de acervo." },
];

// ids de folha de uma seção: as subpastas, ou a própria seção se não tiver
export function idsFolhaDaSecao(secao) {
  return secao.items.length ? secao.items.map((i) => i.id) : [secao.id];
}

// ids de todo item-folha da árvore inteira
export function idsFolha() {
  return SECOES_PROTOCOLO.flatMap(idsFolhaDaSecao);
}

// checklist zerado — todo projeto novo nasce com isto
export function protocoloZerado() {
  return Object.fromEntries(idsFolha().map((id) => [id, { created: false, organized: false, nota: "" }]));
}

/* ---------- conversão do checklist antigo (V1) para a V3 ----------
   Tabela "De onde veio cada coisa" da proposta V3. Vários itens antigos
   podem cair na mesma pasta nova (ex.: Imagem + Áudio → 01_BRUTOS):
   criada se qualquer um estava criado, organizada só se todos estavam,
   observações juntadas sem repetir. */
const MAPA_V1_V3 = {
  "1.1": "01", "1.2": "01",
  "2.1": "03.1", "2.2": "03.3",
  "3.1": "04.1", "3.2": "04.3", "3.3": "04.4",
  "4.1": "11.1", "4.2": "11.2", "4.3": "11.3", "4.4": "11.4",
  "5.1": "19", "5.2": "20", "5.3": "20",
  "6.1": "06.1", "6.2": "06.2",
  "7.1": "08.1", "7.2": "08.2",
  "8.1": "07.1", "8.2": "07.2",
  "10.1": "10.1", "10.2": "10.2", "10.3": "10.3",
  "11.1.1": "14.1", "11.1.2": "14.2", "11.2": "14.4",
  "11.3": "15", "11.4": "16", "11.5": "17.1",
  "12.1": "18.2", "12.2": "18.1",
};

export function converterProtocoloV1(antigo) {
  const novo = protocoloZerado();
  if (!antigo) return novo;
  const fontes = {};
  for (const [velho, id] of Object.entries(MAPA_V1_V3)) {
    if (antigo[velho]) (fontes[id] ||= []).push(antigo[velho]);
  }
  for (const [id, lista] of Object.entries(fontes)) {
    const notas = [...new Set(lista.map((e) => (e.nota || "").trim()).filter(Boolean))];
    novo[id] = {
      created: lista.some((e) => e.created || e.organized),
      organized: lista.every((e) => e.organized),
      nota: notas.join(" · "),
    };
  }
  return novo;
}

// estado do checklist de um projeto já carregado (sem gravar nada) — usado
// nos percentuais da lista, do projeto e do dashboard
export function protocoloDoProjeto(p) {
  return p[CAMPO_PROTOCOLO] || (p.protocoloArquivamento ? converterProtocoloV1(p.protocoloArquivamento) : {});
}
