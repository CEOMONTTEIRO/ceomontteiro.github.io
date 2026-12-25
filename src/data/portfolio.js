// Todo o conteúdo do site fica aqui. Para atualizar textos e tecnologias, edite só este arquivo.

export const profile = {
  firstName: "Mateus",
  name: "Mateus Monteiro",
  role: "Desenvolvedor fullstack júnior",
  email: "ceomontteiro@gmail.com",
  github: "https://github.com/CEOMONTTEIRO",
  repository: "https://github.com/CEOMONTTEIRO/ceomontteiro.github.io",
};

export const sections = [
  { id: "sobre", label: "Sobre" },
  { id: "tecnologias", label: "Tecnologias" },
  { id: "projeto", label: "Projeto" },
  { id: "contato", label: "Contato" },
];

export const stack = [
  {
    id: "interface",
    title: "Interface",
    description: "O que a pessoa vê e usa: páginas, componentes e telas que se adaptam a qualquer tamanho.",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    id: "servidor",
    title: "Servidor",
    description: "O que roda por trás: rotas, regras e as APIs que a interface consome.",
    items: ["Node.js", "Express", "Python", "APIs REST"],
  },
  {
    id: "dados",
    title: "Dados",
    description: "Onde a informação fica guardada e como o código conversa com ela.",
    items: ["MongoDB", "Prisma"],
  },
  {
    id: "design",
    title: "Design",
    description: "Fluxos, telas e protótipos, para decidir o caminho antes de escrever código.",
    items: ["Figma", "UI", "UX"],
  },
  {
    id: "versoes",
    title: "Versões",
    description: "Cada mudança registrada, com histórico para voltar atrás quando for preciso.",
    items: ["Git"],
  },
];

export const technologies = stack.flatMap((group) => group.items);

// Contado a partir das listas acima, para o número nunca ficar errado.
export const facts = [
  { value: technologies.length, label: "tecnologias" },
  { value: stack.length, label: "áreas" },
  { value: 1, label: "projeto aberto" },
];

// Adesivos soltos da seção Sobre: posição inicial (em %) e inclinação (em graus).
export const stickers = [
  { text: "React", x: 0, y: 66, tilt: -9, tone: "dark" },
  { text: "JavaScript", x: 66, y: 62, tilt: 7, tone: "light" },
  { text: "Node.js", x: 40, y: 75, tilt: -6, tone: "dark" },
  { text: "Tailwind CSS", x: 3, y: 79, tilt: 5, tone: "light" },
  { text: "Figma", x: 76, y: 80, tilt: 9, tone: "orange" },
  { text: "Python", x: 44, y: 90, tilt: -4, tone: "dark" },
  { text: "MongoDB", x: 1, y: 91, tilt: -7, tone: "orange" },
];
