// Todo o conteúdo do site fica aqui. Para atualizar textos e tecnologias, edite só este arquivo.

export const profile = {
  firstName: "Mateus",
  name: "Mateus Monteiro",
  email: "ceomontteiro@gmail.com",
  github: "https://github.com/CEOMONTTEIRO",
  repository: "https://github.com/CEOMONTTEIRO/ceomontteiro.github.io",
};

export const sections = [
  { id: "sobre", label: "Sobre" },
  { id: "tecnologias", label: "Tecnologias" },
  { id: "este-site", label: "Este site" },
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

export const siteNotes = [
  {
    title: "Uma fonte, muitas larguras",
    text: "A letra do site é uma fonte variável. Puxar a alça do nome muda um único valor de CSS.",
  },
  {
    title: "Funciona sem mouse",
    text: "A alça, o menu e as listas respondem ao teclado. Quem prefere menos movimento vê o site parado.",
  },
  {
    title: "Publicação automática",
    text: "Cada mudança na branch principal passa pelos testes, gera o site e vai ao ar pelo GitHub Actions.",
  },
];
