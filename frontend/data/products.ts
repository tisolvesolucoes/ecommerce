import type { Product } from "@/types/product";

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "MacBook Pro 14",
    price: 14999.99,
    description:
      "Notebook profissional com chip M3 Pro, 18GB de memória unificada e 512GB de armazenamento SSD.",
    category: "Eletrônicos",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "2",
    name: "iPhone 15 Pro",
    price: 8499.0,
    description:
      "Smartphone com chip A17 Pro, câmera de 48MP e design em titânio.",
    category: "Eletrônicos",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "3",
    name: "Cadeira Ergonômica",
    price: 1299.9,
    description:
      "Cadeira de escritório com suporte lombar ajustável e apoio de braços 4D.",
    category: "Móveis",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "4",
    name: "Monitor 27 4K",
    price: 2899.0,
    description:
      "Monitor IPS com resolução 4K, HDR400 e taxa de atualização de 144Hz.",
    category: "Eletrônicos",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "5",
    name: "Mesa Standing Desk",
    price: 1899.0,
    description:
      "Mesa com ajuste elétrico de altura, memória de posições e tampo em MDF.",
    category: "Móveis",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "6",
    name: "Teclado Mecânico",
    price: 599.9,
    description:
      "Teclado mecânico RGB com switches tácteis e construção em alumínio.",
    category: "Periféricos",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "7",
    name: "Mouse Wireless",
    price: 349.9,
    description:
      "Mouse ergonômico sem fio com sensor de alta precisão e bateria recarregável.",
    category: "Periféricos",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "8",
    name: "Webcam 4K",
    price: 799.0,
    description:
      "Webcam com resolução 4K, autofoco e correção de iluminação HDR.",
    category: "Periféricos",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "9",
    name: "Headset Pro",
    price: 1199.0,
    description:
      "Headset com cancelamento de ruído ativo, microfone destacável e áudio espacial.",
    category: "Áudio",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "10",
    name: "Caixa de Som Bluetooth",
    price: 449.9,
    description:
      "Caixa de som portátil à prova d'água com 20h de bateria e graves potentes.",
    category: "Áudio",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "11",
    name: "Mochila para Notebook",
    price: 299.9,
    description:
      "Mochila resistente à água com compartimento acolchoado para notebook de até 17 polegadas.",
    category: "Acessórios",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
  {
    id: "12",
    name: "Hub USB-C",
    price: 249.9,
    description:
      "Hub 7 em 1 com HDMI 4K, USB-A, USB-C PD, leitor de cartões e ethernet.",
    category: "Acessórios",
    imageUrl: "/placeholder.svg?height=200&width=200",
  },
];

export const categories = [
  "Eletrônicos",
  "Móveis",
  "Periféricos",
  "Áudio",
  "Acessórios",
];
