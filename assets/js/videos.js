/* ==========================================================
   PORTFÓLIO. Edite só este arquivo para adicionar vídeos.

   1. Coloque em assets/videos/ o .mp4 (vertical 9:16) e uma capa .jpg
   2. Coloque em assets/videos/previews/ um trecho curto sem som (opcional)
   3. Adicione o vídeo na lista VIDEOS

   A aba de um segmento só aparece quando ele tem pelo menos um vídeo.
   ========================================================== */

const WHATSAPP = "5562996821664";
const INSTAGRAM = "kayke.hs";

/* Abas, na ordem em que aparecem. A primeira é a que abre por padrão. */
const SEGMENTOS = [
  { id: "marcas",     nome: "Marcas Famosas" },
  { id: "motion", nome: "Motion com IA" },
  { id: "aplicativos", nome: "Aplicativos" },
  { id: "tecnologia", nome: "Tecnologia" },
  { id: "educacao",   nome: "Educação" },
  { id: "agencias",   nome: "Agências" },
  { id: "servicos",   nome: "Serviços Gerais" },
  { id: "comercio",   nome: "Comércio e Varejo" },
  { id: "imobiliario", nome: "Imobiliário" },
  { id: "fitness",    nome: "Fitness" },
];

const V = (arquivo) => ({
  video: `assets/videos/${arquivo}.mp4`,
  capa: `assets/videos/${arquivo}.jpg`,
  previa: `assets/videos/previews/${arquivo}.mp4`,
});

const VIDEOS = [
  { segmento: "servicos", cliente: "Juliano Pinturas", servico: "Pintura residencial e predial", ...V("servicos-pintura") },
  { segmento: "servicos", cliente: "TBM Diesel", servico: "Injeção eletrônica diesel", ...V("servicos-tbm-diesel") },
  { segmento: "servicos", cliente: "WJ Empilhadeira", servico: "Manutenção de empilhadeiras", ...V("servicos-empilhadeira") },

  { segmento: "comercio", cliente: "Drogarias Medclass", servico: "Pedidos pelo WhatsApp", ...V("comercio-medclass") },
  { segmento: "comercio", cliente: "Real Cestas", servico: "Cestas de Natal", ...V("comercio-real-cestas") },
  { segmento: "comercio", cliente: "Real Cestas", servico: "Natal, ainda dá tempo", ...V("comercio-real-cestas-natal") },
  { segmento: "comercio", cliente: "Driver Shopping", servico: "Celulares para motoristas de app", ...V("comercio-driver-shopping-celulares") },
  { segmento: "comercio", cliente: "Driver Shopping", servico: "Renda extra para motoristas", ...V("comercio-driver-shopping-renda-extra") },

  { segmento: "imobiliario", cliente: "Allan Alves", servico: "Financiamento imobiliário", ...V("imobiliario-allan-alves") },

  { segmento: "aplicativos", cliente: "TOUT", servico: "Lançamento de aplicativo", ...V("app-tout") },
  { segmento: "aplicativos", cliente: "CoopGo", servico: "App de corrida em Goiás", ...V("app-coopgo") },
  { segmento: "aplicativos", cliente: "Sobra+", servico: "App de controle de gastos", ...V("app-sobra-mais") },

  { segmento: "tecnologia", cliente: "Kronic Host", servico: "Hospedagem VPS no Brasil", ...V("tecnologia-kronic-host") },
  { segmento: "tecnologia", cliente: "Nomadix", servico: "eSIM para viagens internacionais", ...V("tecnologia-nomadix") },

  { segmento: "marcas", cliente: "Apple Music", servico: "Interface em motion", ...V("marcas-apple-music") },
  { segmento: "marcas", cliente: "Havaianas", servico: "Comercial em motion", ...V("marcas-havaianas") },
  { segmento: "marcas", cliente: "iFood", servico: "Black Friday", ...V("marcas-ifood") },
  { segmento: "marcas", cliente: "Spotify", servico: "Retrospectiva Wrapped 2026", ...V("marcas-spotify-wrapped") },
  { segmento: "marcas", cliente: "Nubank", servico: "Conta digital, cartão e Pix", ...V("marcas-nubank") },
  { segmento: "marcas", cliente: "Mercado Livre", servico: "Compras e entregas", ...V("marcas-mercado-livre") },
  { segmento: "marcas", cliente: "Mercado Pago", servico: "Conta que rende e maquininha", ...V("marcas-mercado-pago") },
  { segmento: "marcas", cliente: "Meta Muse", servico: "Agente de IA que faz por você", ...V("marcas-meta-muse") },
  { segmento: "marcas", cliente: "Google Drive", servico: "Interface em motion", ...V("marcas-google-drive") },
  { segmento: "motion", cliente: "Motion feito com IA", servico: "Vídeo escrito no Claude", ...V("motion-feito-com-ia") },
  { segmento: "motion", cliente: "Billie Jean", servico: "Motion com música", ...V("motion-billie-jean") },
  { segmento: "motion", cliente: "Xerex", servico: "Meme em motion", ...V("motion-xerex") },

  { segmento: "educacao", cliente: "Wayfluency", servico: "Curso de inglês online", ...V("educacao-wayfluency") },

  { segmento: "agencias", cliente: "RYVO", servico: "Estúdio criativo", ...V("agencias-ryvo") },

  { segmento: "fitness", cliente: "Junior Reis", servico: "Consultoria fitness", ...V("fitness-junior-reis") },
];
