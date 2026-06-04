/* Lista do Bebê e da Mamãe
   Frontend estático + Supabase
*/

const SUPABASE_URL = "https://acnnehnefjsidcjyvycw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_N_CLRnxG7T9LwypIwG4z0w_NF28O_mZ";
const FAMILY_KEY = "manoel-2026";
const TABLE_NAME = "baby_items";

const DEFAULT_ITEMS = [
  {
    "source_id": "std-001",
    "title": "Berço seguro ou mini berço",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Priorizar colchão firme e berço sem itens soltos para dormir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-002",
    "title": "Colchão firme no tamanho exato do berço",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Sem vãos laterais e com boa densidade.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-003",
    "title": "Lençóis com elástico",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "2 a 3",
    "notes": "Ter reserva para trocas rápidas.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-004",
    "title": "Protetor impermeável de colchão",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "2",
    "notes": "Ajuda muito em vazamentos e regurgitação.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-005",
    "title": "Cômoda ou gaveteiro",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Para organizar roupas, fraldas e higiene.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-006",
    "title": "Trocador firme",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Pode ser em cima da cômoda, desde que seguro.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-007",
    "title": "Lixeira com tampa",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Para fraldas e algodões.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-008",
    "title": "Cesto de roupa suja do bebê",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Separar roupas do bebê facilita a rotina.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-009",
    "title": "Luz noturna ou abajur fraco",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda nas trocas e mamadas da madrugada.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-010",
    "title": "Cortina ou blackout",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda nas sonecas durante o dia.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-011",
    "title": "Poltrona de amamentação",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Conforto para mãe e bebê nas mamadas.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-012",
    "title": "Babá eletrônica",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Boa para acompanhar sonecas à distância.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-013",
    "title": "Termômetro de ambiente",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda a controlar calor/frio do quarto.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-014",
    "title": "Saco de dormir próprio para bebê",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 a 2",
    "notes": "Alternativa mais segura que coberta solta.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-015",
    "title": "Móbile decorativo",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Bonito para estímulo visual, com atenção à fixação.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-016",
    "title": "Nome do bebê na parede",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Decorativo e afetivo.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-017",
    "title": "Papel de parede ou adesivo",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Opcional para deixar o quarto mais especial.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-018",
    "title": "Máquina de ruído branco",
    "person": "bebê",
    "category": "Quarto e sono",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Pode ajudar algumas famílias, mas não é indispensável.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-019",
    "title": "Bodies RN",
    "person": "bebê",
    "category": "Roupas",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "4 a 6",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-020",
    "title": "Calças/mijões RN",
    "person": "bebê",
    "category": "Roupas",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "4 a 6",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-021",
    "title": "Macacões RN",
    "person": "bebê",
    "category": "Roupas",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "4 a 6",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-022",
    "title": "Casaquinhos RN",
    "person": "bebê",
    "category": "Roupas",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "2",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-023",
    "title": "Meias RN",
    "person": "bebê",
    "category": "Roupas",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "4 pares",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-024",
    "title": "Touca para saída",
    "person": "bebê",
    "category": "Roupas",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 a 2",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-025",
    "title": "Mantas",
    "person": "bebê",
    "category": "Roupas",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "2",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-026",
    "title": "Cueiros leves",
    "person": "bebê",
    "category": "Roupas",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "2",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-027",
    "title": "Saída de maternidade",
    "person": "bebê",
    "category": "Roupas",
    "phase": "maternidade",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-028",
    "title": "Bodies P",
    "person": "bebê",
    "category": "Roupas",
    "phase": "0-3 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "6 a 8",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-029",
    "title": "Calças P",
    "person": "bebê",
    "category": "Roupas",
    "phase": "0-3 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "6",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-030",
    "title": "Macacões P",
    "person": "bebê",
    "category": "Roupas",
    "phase": "0-3 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "6",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-031",
    "title": "Casaquinhos P",
    "person": "bebê",
    "category": "Roupas",
    "phase": "0-3 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "2 a 3",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-032",
    "title": "Pijamas M",
    "person": "bebê",
    "category": "Roupas",
    "phase": "3-6 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "3",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-033",
    "title": "Bodies M",
    "person": "bebê",
    "category": "Roupas",
    "phase": "3-6 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "8",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-034",
    "title": "Babadores simples",
    "person": "bebê",
    "category": "Roupas",
    "phase": "3-6 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "4 a 6",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-035",
    "title": "Roupas de passeio",
    "person": "bebê",
    "category": "Roupas",
    "phase": "3-6 meses",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "3",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-036",
    "title": "Roupas para engatinhar",
    "person": "bebê",
    "category": "Roupas",
    "phase": "9-12 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "4 a 6",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-037",
    "title": "Meias antiderrapantes",
    "person": "bebê",
    "category": "Roupas",
    "phase": "9-12 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "3 pares",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-038",
    "title": "Look de mesversário",
    "person": "bebê",
    "category": "Roupas",
    "phase": "todos",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "opcional",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-039",
    "title": "Sapatos de passeio",
    "person": "bebê",
    "category": "Roupas",
    "phase": "6-9 meses",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1 par",
    "notes": "Priorizar peças confortáveis, fáceis de lavar e abrir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-040",
    "title": "Fraldas descartáveis RN",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "2 a 4 pacotes",
    "notes": "Comprar poucos pacotes; bebê pode perder rápido.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-041",
    "title": "Fraldas descartáveis P",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "mais pacotes",
    "notes": "Tamanho usado por mais tempo que RN.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-042",
    "title": "Fraldas M",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "depois",
    "notes": "Melhor comprar conforme crescimento.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-043",
    "title": "Pomada preventiva de assadura",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 a 2",
    "notes": "Ter uma no quarto e outra na bolsa.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-044",
    "title": "Algodão",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 pacote",
    "notes": "Muito usado no RN com água morna.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-045",
    "title": "Lenço umedecido hipoalergênico",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "2 pacotes",
    "notes": "Pode facilitar fora de casa.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-046",
    "title": "Garrafa térmica para água morna",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Facilita trocas no RN.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-047",
    "title": "Trocador portátil",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Para passeios e maternidade.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-048",
    "title": "Saquinhos para roupa suja",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 rolo",
    "notes": "Indispensável fora de casa.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-049",
    "title": "Porta-fraldas",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda na organização do quarto.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-050",
    "title": "Lixeira antiodor",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Conforto extra, mas não indispensável.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-051",
    "title": "Aquecedor de lenço umedecido",
    "person": "bebê",
    "category": "Fraldas e troca",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Supérfluo, mas algumas famílias gostam.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-052",
    "title": "Banheira",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Escolher uma estável e fácil de limpar.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-053",
    "title": "Suporte para banheira",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda muito a preservar as costas.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-054",
    "title": "Sabonete líquido próprio para bebê",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Produto suave, sem exagero de perfume.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-055",
    "title": "Shampoo suave",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Pode ser comprado conforme necessidade.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-056",
    "title": "Toalhas com capuz",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "3",
    "notes": "Ter reserva para lavagem.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-057",
    "title": "Toalhas-fralda",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "2 a 3",
    "notes": "Maciez extra para RN.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-058",
    "title": "Escova ou pente macio",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Para higiene e cuidado do couro cabeludo.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-059",
    "title": "Cortador ou tesourinha de unha",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Unhas crescem rápido.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-060",
    "title": "Termômetro para água",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Dá segurança no começo.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-061",
    "title": "Hastes flexíveis próprias para bebê",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 caixa",
    "notes": "Usar apenas externamente.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-062",
    "title": "Sabão líquido para roupa de bebê",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Preferir opções suaves.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-063",
    "title": "Rede ou assento de banho para RN",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda na segurança durante o banho.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-064",
    "title": "Ofurô de bebê",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Pode relaxar, mas não é indispensável.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-065",
    "title": "Kit higiene decorativo",
    "person": "bebê",
    "category": "Banho e higiene",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Bonito no quarto, mas opcional.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-066",
    "title": "Sutiãs de amamentação",
    "person": "mãe",
    "category": "Alimentação e amamentação",
    "phase": "pós-parto",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "2 a 4",
    "notes": "Facilita muito no dia a dia.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-067",
    "title": "Absorventes de seio",
    "person": "mãe",
    "category": "Alimentação e amamentação",
    "phase": "pós-parto",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 caixa",
    "notes": "Útil em vazamentos de leite.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-068",
    "title": "Almofada de amamentação",
    "person": "mãe",
    "category": "Alimentação e amamentação",
    "phase": "pós-parto",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda postura da mãe e encaixe do bebê.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-069",
    "title": "Garrafa de água para a mãe",
    "person": "mãe",
    "category": "Alimentação e amamentação",
    "phase": "pós-parto",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Amamentar dá muita sede.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-070",
    "title": "Lanches rápidos para a mãe",
    "person": "mãe",
    "category": "Alimentação e amamentação",
    "phase": "pós-parto",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "estoque",
    "notes": "Ajuda nas madrugadas e puerpério.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-071",
    "title": "Pomada de lanolina",
    "person": "mãe",
    "category": "Alimentação e amamentação",
    "phase": "pós-parto",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Usar se houver fissura, conforme orientação.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-072",
    "title": "Coletor de leite",
    "person": "mãe",
    "category": "Alimentação e amamentação",
    "phase": "pós-parto",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Pode ajudar a aproveitar vazamentos.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-073",
    "title": "Bomba tira-leite",
    "person": "mãe",
    "category": "Alimentação e amamentação",
    "phase": "pós-parto",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Melhor decidir após ver necessidade.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-074",
    "title": "Sacos ou potes para armazenar leite",
    "person": "mãe",
    "category": "Alimentação e amamentação",
    "phase": "pós-parto",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1 kit",
    "notes": "Só se for ordenhar e armazenar.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-075",
    "title": "Mamadeiras",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "0-3 meses",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "2",
    "notes": "Comprar se realmente for necessário.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-076",
    "title": "Escova para mamadeira",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "0-3 meses",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Necessária se usar mamadeira.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-077",
    "title": "Esterilizador",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "0-3 meses",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Conforto, mas dá para esterilizar de outras formas.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-078",
    "title": "Dosador de fórmula",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "0-3 meses",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Só se usar fórmula.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-079",
    "title": "Cadeirão de alimentação",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "6-9 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Entra na introdução alimentar.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-080",
    "title": "Babadores impermeáveis",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "6-9 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "3 a 5",
    "notes": "Introdução alimentar faz sujeira.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-081",
    "title": "Pratinhos",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "6-9 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "2",
    "notes": "Preferir fáceis de lavar.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-082",
    "title": "Colheres de silicone",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "6-9 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "2 a 3",
    "notes": "Macios para a gengiva.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-083",
    "title": "Copo de transição ou copo aberto pequeno",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "6-9 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 a 2",
    "notes": "Para treinar água.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-084",
    "title": "Potes para congelar porções",
    "person": "bebê",
    "category": "Alimentação e amamentação",
    "phase": "6-9 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 kit",
    "notes": "Facilita rotina alimentar.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-085",
    "title": "Tapete lavável para baixo do cadeirão",
    "person": "casa",
    "category": "Alimentação e amamentação",
    "phase": "6-9 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Salva o chão.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-086",
    "title": "Processador de papinha",
    "person": "casa",
    "category": "Alimentação e amamentação",
    "phase": "6-9 meses",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Opcional, a comida pode ser amassada.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-087",
    "title": "Termômetro digital",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Item básico da farmacinha.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-088",
    "title": "Soro fisiológico",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Muito usado na higiene nasal, conforme orientação.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-089",
    "title": "Conta-gotas ou seringa dosadora",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda a dosar itens prescritos.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-090",
    "title": "Aspirador nasal simples",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Usar com cuidado e orientação.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-091",
    "title": "Gaze estéril",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 pacote",
    "notes": "Útil para higiene e pequenos cuidados.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-092",
    "title": "Álcool 70%",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Usar no coto umbilical se orientado pela maternidade.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-093",
    "title": "Curativos pequenos",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 caixa",
    "notes": "Para pequenas eventualidades.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-094",
    "title": "Nebulizador",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Melhor comprar se pediatra indicar.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-095",
    "title": "Organizador de documentos de saúde",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Guardar caderneta, exames e receitas.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-096",
    "title": "Vitamina D",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Somente conforme prescrição do pediatra.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-097",
    "title": "Antitérmico",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Somente conforme prescrição e dose pediátrica.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-098",
    "title": "Repelente infantil",
    "person": "bebê",
    "category": "Farmacinha e saúde",
    "phase": "RN",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ver idade mínima e orientação médica.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-099",
    "title": "Bebê conforto certificado",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Instalar antes da maternidade.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-100",
    "title": "Base do bebê conforto",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Se o modelo permitir, facilita encaixe.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-101",
    "title": "Carrinho",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Escolher conforme rotina e porta-malas.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-102",
    "title": "Bolsa maternidade ou mochila",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Para maternidade e passeios.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-103",
    "title": "Bolsa térmica",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Útil para leite, água ou papinha.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-104",
    "title": "Sling ou canguru ergonômico",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda muito na vida real.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-105",
    "title": "Capa de chuva para carrinho",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Boa para passeios.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-106",
    "title": "Mosquiteiro para carrinho",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Bem preso e ventilado.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-107",
    "title": "Espelho de carro para bebê",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda a ver o bebê no banco traseiro.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-108",
    "title": "Berço portátil",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Bom se vocês viajarem ou visitarem família.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-109",
    "title": "Mala personalizada",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Bonita para maternidade e fotos.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-110",
    "title": "Porta-documentos do bebê",
    "person": "bebê",
    "category": "Passeio e carro",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Organização extra.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-111",
    "title": "Protetores de tomada",
    "person": "casa",
    "category": "Segurança da casa",
    "phase": "6-9 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 kit",
    "notes": "Comprar antes de engatinhar.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-112",
    "title": "Travas para gavetas",
    "person": "casa",
    "category": "Segurança da casa",
    "phase": "6-9 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 kit",
    "notes": "Evita acidentes.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-113",
    "title": "Travas para armários",
    "person": "casa",
    "category": "Segurança da casa",
    "phase": "6-9 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 kit",
    "notes": "Principalmente produtos de limpeza.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-114",
    "title": "Portão de segurança para escada",
    "person": "casa",
    "category": "Segurança da casa",
    "phase": "6-9 meses",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Se houver escada.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-115",
    "title": "Protetor de quina",
    "person": "casa",
    "category": "Segurança da casa",
    "phase": "6-9 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 kit",
    "notes": "Bom para mesa e móveis baixos.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-116",
    "title": "Tapete antiderrapante",
    "person": "casa",
    "category": "Segurança da casa",
    "phase": "6-9 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda em áreas de banho e circulação.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-117",
    "title": "Cercadinho",
    "person": "casa",
    "category": "Segurança da casa",
    "phase": "6-9 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Ajuda em momentos supervisionados.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-118",
    "title": "Monitor de respiração",
    "person": "casa",
    "category": "Segurança da casa",
    "phase": "RN",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Opcional e pode gerar ansiedade.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-119",
    "title": "Tapete de atividades",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "0-3 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Para estímulos e tempo de barriga supervisionado.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-120",
    "title": "Livrinhos preto e branco",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "0-3 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "2",
    "notes": "Boa estimulação visual inicial.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-121",
    "title": "Chocalho leve",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "3-6 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Estimula pegar e ouvir.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-122",
    "title": "Mordedores",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "3-6 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "2",
    "notes": "Ajudam na fase oral e dentição.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-123",
    "title": "Livros de banho",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "6-9 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 a 2",
    "notes": "Resistentes e divertidos.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-124",
    "title": "Copos empilháveis",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "6-9 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 kit",
    "notes": "Brinquedo simples e ótimo.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-125",
    "title": "Blocos grandes",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "9-12 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 kit",
    "notes": "Estimula coordenação.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-126",
    "title": "Andador de empurrar",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "9-12 meses",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Melhor que andador de sentar.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-127",
    "title": "Mesa de atividades",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "9-12 meses",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Legal, mas não indispensável.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-128",
    "title": "Piscina de bolinhas",
    "person": "bebê",
    "category": "Desenvolvimento e brinquedos",
    "phase": "9-12 meses",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Divertida, mas ocupa espaço.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-129",
    "title": "Absorvente pós-parto",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 a 2 pacotes",
    "notes": "Item de maternidade e pós-parto.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-130",
    "title": "Calcinhas confortáveis",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "4 a 6",
    "notes": "Preferir cintura alta e conforto.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-131",
    "title": "Pijamas com abertura",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "2 a 3",
    "notes": "Facilitam amamentação.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-132",
    "title": "Chinelo confortável",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Maternidade e casa.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-133",
    "title": "Necessaire da mãe",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Itens de higiene pessoal.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-134",
    "title": "Cinta pós-parto",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Somente se a mãe quiser e o médico liberar.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-135",
    "title": "Almofada para sentar",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "comprar depois",
    "status": "não definido",
    "quantity": "1",
    "notes": "Pode ajudar após parto normal, se houver dor.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-136",
    "title": "Compressas quente/fria",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 kit",
    "notes": "Podem ajudar no seio e desconfortos.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-137",
    "title": "Comidas congeladas para o puerpério",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "estoque",
    "notes": "Ajuda muito na rotina da casa.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-138",
    "title": "Ajuda com faxina",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "combinar",
    "notes": "Rede de apoio prática vale ouro.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-139",
    "title": "Diário da maternidade",
    "person": "mãe",
    "category": "Pós-parto da mãe",
    "phase": "pós-parto",
    "priority": "mimo",
    "status": "não definido",
    "quantity": "1",
    "notes": "Para memórias e registros.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-140",
    "title": "Documentos da mãe",
    "person": "mãe",
    "category": "Mala maternidade",
    "phase": "maternidade",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 pasta",
    "notes": "RG, cartão pré-natal, exames e documentos do plano/SUS.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-141",
    "title": "Cartão pré-natal",
    "person": "mãe",
    "category": "Mala maternidade",
    "phase": "maternidade",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Levar junto na maternidade.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-142",
    "title": "Plano de parto",
    "person": "mãe",
    "category": "Mala maternidade",
    "phase": "maternidade",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1",
    "notes": "Se vocês optarem por fazer.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-143",
    "title": "Trocas completas do bebê",
    "person": "bebê",
    "category": "Mala maternidade",
    "phase": "maternidade",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "4 a 6",
    "notes": "Separar por saquinhos identificados.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-144",
    "title": "Fraldas RN para maternidade",
    "person": "bebê",
    "category": "Mala maternidade",
    "phase": "maternidade",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1 pacote",
    "notes": "Ver se a maternidade fornece.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-145",
    "title": "Manta para saída",
    "person": "bebê",
    "category": "Mala maternidade",
    "phase": "maternidade",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Conforme clima.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-146",
    "title": "Carregador de celular",
    "person": "pai",
    "category": "Mala maternidade",
    "phase": "maternidade",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Não esquecer.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-147",
    "title": "Roupa do acompanhante",
    "person": "pai",
    "category": "Mala maternidade",
    "phase": "maternidade",
    "priority": "muito útil",
    "status": "não definido",
    "quantity": "1 troca",
    "notes": "Para pernoite ou longa espera.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-148",
    "title": "Bebê conforto instalado no carro",
    "person": "pai",
    "category": "Mala maternidade",
    "phase": "maternidade",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Conferir antes da alta.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-149",
    "title": "Certidão de nascimento",
    "person": "bebê",
    "category": "Documentos e direitos",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Providenciar após o nascimento.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-150",
    "title": "CPF do bebê",
    "person": "bebê",
    "category": "Documentos e direitos",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Pode ser emitido junto em muitos cartórios.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-151",
    "title": "Cartão SUS",
    "person": "bebê",
    "category": "Documentos e direitos",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Importante para atendimento e vacinas.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-152",
    "title": "Caderneta da Criança",
    "person": "bebê",
    "category": "Documentos e direitos",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Receber na maternidade e levar nas consultas.",
    "is_custom": false,
    "is_active": true
  },
  {
    "source_id": "std-153",
    "title": "Calendário de vacinação",
    "person": "bebê",
    "category": "Documentos e direitos",
    "phase": "RN",
    "priority": "essencial",
    "status": "não definido",
    "quantity": "1",
    "notes": "Acompanhar pela caderneta.",
    "is_custom": false,
    "is_active": true
  }
];

const state = {
  client: null,
  items: [],
  filteredItems: [],
  filters: { search: "", person: "", category: "", phase: "", priority: "", status: "" },
  isOnline: false,
};

const els = {};

document.addEventListener("DOMContentLoaded", async () => {
  bindElements();
  bindEvents();
  setupSupabase();
  await loadItems();
});

function bindElements() {
  els.syncDot = document.getElementById("syncDot");
  els.syncTitle = document.getElementById("syncTitle");
  els.syncText = document.getElementById("syncText");
  els.statTotal = document.getElementById("statTotal");
  els.statWant = document.getElementById("statWant");
  els.statHave = document.getElementById("statHave");
  els.statMaybe = document.getElementById("statMaybe");
  els.statPending = document.getElementById("statPending");
  els.searchInput = document.getElementById("searchInput");
  els.personFilter = document.getElementById("personFilter");
  els.categoryFilter = document.getElementById("categoryFilter");
  els.phaseFilter = document.getElementById("phaseFilter");
  els.priorityFilter = document.getElementById("priorityFilter");
  els.statusFilter = document.getElementById("statusFilter");
  els.btnClearFilters = document.getElementById("btnClearFilters");
  els.itemsGrid = document.getElementById("itemsGrid");
  els.itemTemplate = document.getElementById("itemTemplate");
  els.resultCount = document.getElementById("resultCount");
  els.emptyState = document.getElementById("emptyState");
  els.btnAddItem = document.getElementById("btnAddItem");
  els.btnExportCsv = document.getElementById("btnExportCsv");
  els.btnPrint = document.getElementById("btnPrint");
  els.itemModal = document.getElementById("itemModal");
  els.itemForm = document.getElementById("itemForm");
  els.btnCloseModal = document.getElementById("btnCloseModal");
  els.btnCancelModal = document.getElementById("btnCancelModal");
  els.newTitle = document.getElementById("newTitle");
  els.newPerson = document.getElementById("newPerson");
  els.newCategory = document.getElementById("newCategory");
  els.newPhase = document.getElementById("newPhase");
  els.newPriority = document.getElementById("newPriority");
  els.newStatus = document.getElementById("newStatus");
  els.newQuantity = document.getElementById("newQuantity");
  els.newNotes = document.getElementById("newNotes");
}

function bindEvents() {
  els.searchInput.addEventListener("input", () => { state.filters.search = els.searchInput.value.trim().toLowerCase(); applyFilters(); });
  [[els.personFilter, "person"], [els.categoryFilter, "category"], [els.phaseFilter, "phase"], [els.priorityFilter, "priority"], [els.statusFilter, "status"]].forEach(([element, key]) => {
    element.addEventListener("change", () => { state.filters[key] = element.value; applyFilters(); });
  });
  els.btnClearFilters.addEventListener("click", clearFilters);
  els.btnPrint.addEventListener("click", () => window.print());
  els.btnExportCsv.addEventListener("click", exportCsv);
  els.btnAddItem.addEventListener("click", openModal);
  els.btnCloseModal.addEventListener("click", closeModal);
  els.btnCancelModal.addEventListener("click", closeModal);
  els.itemForm.addEventListener("submit", handleAddItem);
}

function setupSupabase() {
  if (!window.supabase) {
    setSyncState("error", "Biblioteca Supabase não carregou", "Confira sua internet ou o CDN no index.html.");
    return;
  }
  state.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

async function loadItems() {
  try {
    setSyncState("loading", "Conectando...", "Buscando dados no Supabase.");
    const { data, error } = await state.client
      .from(TABLE_NAME)
      .select("*")
      .eq("family_key", FAMILY_KEY)
      .order("created_at", { ascending: true });
    if (error) throw error;
    if (!data || data.length === 0) {
      await seedDefaultItems();
      return loadItems();
    }
    state.items = normalizeItems(data).filter((item) => item.is_active !== false);
    state.isOnline = true;
    setSyncState("ok", "Salvo na nuvem", "Alterações sincronizadas com o Supabase.");
    populateFilters();
    applyFilters();
  } catch (error) {
    console.error(error);
    state.items = getLocalFallbackItems();
    state.isOnline = false;
    setSyncState("error", "Modo local", "Não consegui acessar o Supabase. Confira se o SQL foi criado e se a chave está correta.");
    populateFilters();
    applyFilters();
  }
}

async function seedDefaultItems() {
  const payload = DEFAULT_ITEMS.map((item) => ({ ...item, family_key: FAMILY_KEY }));
  const { error } = await state.client.from(TABLE_NAME).insert(payload);
  if (error) throw error;
}

function normalizeItems(rows) {
  return rows.map((row) => ({
    id: row.id, family_key: row.family_key || FAMILY_KEY, source_id: row.source_id,
    title: row.title || "", person: row.person || "bebê", category: row.category || "Geral",
    phase: row.phase || "todos", priority: row.priority || "muito útil", status: row.status || "não definido",
    quantity: row.quantity || "", notes: row.notes || "", is_custom: Boolean(row.is_custom),
    is_active: row.is_active !== false, created_at: row.created_at, updated_at: row.updated_at,
  }));
}

function getLocalFallbackItems() {
  return DEFAULT_ITEMS.map((item, index) => ({ id: item.source_id || `local-${index}`, family_key: FAMILY_KEY, ...item }));
}

function setSyncState(mode, title, text) {
  els.syncDot.classList.remove("ok", "error");
  if (mode === "ok") els.syncDot.classList.add("ok");
  if (mode === "error") els.syncDot.classList.add("error");
  els.syncTitle.textContent = title;
  els.syncText.textContent = text;
}

function populateFilters() {
  fillSelect(els.personFilter, uniqueValues("person"));
  fillSelect(els.categoryFilter, uniqueValues("category"));
  fillSelect(els.phaseFilter, uniqueValues("phase"));
  fillSelect(els.priorityFilter, uniqueValues("priority"));
  fillSelect(els.statusFilter, ["não definido", "queremos", "talvez", "não queremos", "já temos", "ganhamos"]);
}

function uniqueValues(key) {
  return [...new Set(state.items.map((item) => item[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function fillSelect(select, values) {
  const firstLabel = select.id === "statusFilter" ? "Todos" : "Todas";
  const current = select.value;
  select.innerHTML = `<option value="">${firstLabel}</option>`;
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = capitalize(value);
    select.appendChild(option);
  });
  select.value = current;
}

function applyFilters() {
  const search = state.filters.search;
  state.filteredItems = state.items.filter((item) => {
    const matchesSearch = !search || [item.title, item.category, item.phase, item.priority, item.status, item.notes].join(" ").toLowerCase().includes(search);
    return matchesSearch &&
      (!state.filters.person || item.person === state.filters.person) &&
      (!state.filters.category || item.category === state.filters.category) &&
      (!state.filters.phase || item.phase === state.filters.phase) &&
      (!state.filters.priority || item.priority === state.filters.priority) &&
      (!state.filters.status || item.status === state.filters.status);
  });
  renderStats();
  renderItems();
}

function renderStats() {
  const active = state.items;
  els.statTotal.textContent = active.length;
  els.statWant.textContent = countByStatus("queremos");
  els.statHave.textContent = countByStatus("já temos") + countByStatus("ganhamos");
  els.statMaybe.textContent = countByStatus("talvez");
  els.statPending.textContent = countByStatus("não definido");
}

function countByStatus(status) {
  return state.items.filter((item) => item.status === status).length;
}

function renderItems() {
  els.itemsGrid.innerHTML = "";
  els.resultCount.textContent = `${state.filteredItems.length} item(ns) exibidos de ${state.items.length}`;
  els.emptyState.classList.toggle("hidden", state.filteredItems.length > 0);
  state.filteredItems.forEach((item) => {
    const node = els.itemTemplate.content.firstElementChild.cloneNode(true);
    const meta = node.querySelector(".item-meta");
    const title = node.querySelector(".item-title");
    const description = node.querySelector(".item-description");
    const pill = node.querySelector(".priority-pill");
    const statusSelect = node.querySelector(".status-select");
    const quantityInput = node.querySelector(".quantity-input");
    const notesInput = node.querySelector(".notes-input");
    const deleteButton = node.querySelector(".delete-button");

    meta.textContent = `${capitalize(item.person)} • ${item.category} • ${item.phase}`;
    title.textContent = item.title;
    description.textContent = item.notes || "Sem observação inicial.";
    pill.textContent = capitalize(item.priority);
    pill.className = `priority-pill ${priorityClass(item.priority)}`;
    statusSelect.value = item.status || "não definido";
    quantityInput.value = item.quantity || "";
    notesInput.value = item.notes || "";

    statusSelect.addEventListener("change", () => updateItem(item.id, { status: statusSelect.value }));
    quantityInput.addEventListener("input", debounce(() => updateItem(item.id, { quantity: quantityInput.value.trim() }), 500));
    notesInput.addEventListener("input", debounce(() => updateItem(item.id, { notes: notesInput.value.trim() }), 600));
    deleteButton.addEventListener("click", () => handleRemoveItem(item));
    els.itemsGrid.appendChild(node);
  });
}

async function updateItem(id, changes) {
  const item = state.items.find((candidate) => candidate.id === id);
  if (!item) return;
  Object.assign(item, changes);
  applyFilters();
  if (!state.isOnline) return;
  try {
    setSyncState("loading", "Salvando...", "Enviando alteração para o Supabase.");
    const { error } = await state.client.from(TABLE_NAME).update(changes).eq("id", id).eq("family_key", FAMILY_KEY);
    if (error) throw error;
    setSyncState("ok", "Salvo na nuvem", "Alterações sincronizadas com o Supabase.");
  } catch (error) {
    console.error(error);
    setSyncState("error", "Erro ao salvar", "Confira as políticas RLS e a conexão.");
  }
}

function openModal() {
  els.itemForm.reset();
  els.itemModal.showModal();
  setTimeout(() => els.newTitle.focus(), 50);
}

function closeModal() { els.itemModal.close(); }

async function handleAddItem(event) {
  event.preventDefault();
  const payload = {
    family_key: FAMILY_KEY, source_id: null, title: els.newTitle.value.trim(), person: els.newPerson.value,
    category: normalizeLabel(els.newCategory.value), phase: els.newPhase.value, priority: els.newPriority.value,
    status: els.newStatus.value, quantity: els.newQuantity.value.trim(), notes: els.newNotes.value.trim(),
    is_custom: true, is_active: true,
  };
  if (!payload.title) return;
  try {
    setSyncState("loading", "Salvando item...", "Adicionando item novo na lista.");
    if (state.isOnline) {
      const { data, error } = await state.client.from(TABLE_NAME).insert(payload).select().single();
      if (error) throw error;
      state.items.push(normalizeItems([data])[0]);
    } else {
      state.items.push({ id: `local-${Date.now()}`, created_at: new Date().toISOString(), updated_at: new Date().toISOString(), ...payload });
    }
    closeModal();
    populateFilters();
    applyFilters();
    setSyncState("ok", "Item salvo", "O novo item foi adicionado à lista.");
  } catch (error) {
    console.error(error);
    setSyncState("error", "Erro ao adicionar", "Confira se a tabela foi criada corretamente.");
  }
}

async function handleRemoveItem(item) {
  const message = item.is_custom ? `Remover "${item.title}" da lista?` : `Remover "${item.title}" da visualização? Ele é item padrão e será apenas arquivado.`;
  if (!confirm(message)) return;
  try {
    setSyncState("loading", "Removendo...", "Atualizando lista.");
    if (state.isOnline) {
      if (item.is_custom) {
        const { error } = await state.client.from(TABLE_NAME).delete().eq("id", item.id).eq("family_key", FAMILY_KEY);
        if (error) throw error;
      } else {
        const { error } = await state.client.from(TABLE_NAME).update({ is_active: false }).eq("id", item.id).eq("family_key", FAMILY_KEY);
        if (error) throw error;
      }
    }
    state.items = state.items.filter((candidate) => candidate.id !== item.id);
    populateFilters();
    applyFilters();
    setSyncState("ok", "Lista atualizada", "Item removido.");
  } catch (error) {
    console.error(error);
    setSyncState("error", "Erro ao remover", "Confira as políticas RLS.");
  }
}

function clearFilters() {
  state.filters = { search: "", person: "", category: "", phase: "", priority: "", status: "" };
  els.searchInput.value = ""; els.personFilter.value = ""; els.categoryFilter.value = ""; els.phaseFilter.value = ""; els.priorityFilter.value = ""; els.statusFilter.value = "";
  applyFilters();
}

function exportCsv() {
  const rows = [
    ["Item", "Pessoa", "Categoria", "Fase", "Prioridade", "Status", "Quantidade", "Observação"],
    ...state.items.map((item) => [item.title, item.person, item.category, item.phase, item.priority, item.status, item.quantity, item.notes]),
  ];
  const csv = rows.map((row) => row.map(csvEscape).join(";")).join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `lista-bebe-mamae-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function csvEscape(value) {
  const stringValue = String(value ?? "");
  if (/[;"\n]/.test(stringValue)) return `"${stringValue.replaceAll('"', '""')}"`;
  return stringValue;
}

function priorityClass(priority) {
  const normalized = removeAccents(priority.toLowerCase()).replaceAll(" ", "-");
  if (normalized === "muito-util") return "priority-muito-util";
  if (normalized === "comprar-depois") return "priority-comprar-depois";
  if (normalized === "mimo") return "priority-mimo";
  return "priority-essencial";
}

function normalizeLabel(value) {
  const cleaned = value.trim();
  if (!cleaned) return "Geral";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function capitalize(value) {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function removeAccents(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function debounce(callback, wait) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => callback(...args), wait);
  };
}
