/* Dados de Luis Machado — baseados no PDF do perfil:
   https://www.linkedin.com/in/luis-machado-a4b124327/
   Edite os campos abaixo; o que ficar vazio não aparece no site. */

window.PROFILE = {
  name: "Luis Machado",
  highlight: "Machado",
  initials: "LM",
  title: "Luis Machado | Compras Indiretos & Suporte em Informática",
  role: "Compras Indiretos | Técnico em Manutenção e Suporte em Informática | Cursando Engenharia da Computação",
  bio: "Atuo com compras indiretos e suporte técnico em manutenção e informática, enquanto curso Engenharia da Computação. Baseado em Contagem, Minas Gerais.",
  avatar: "",            // Ex.: "img/home/avatar.jpg" depois de adicionar a foto
  favicon: "",           // Gerado automaticamente com as iniciais LM
  accent: "#512BD4",     // Pode trocar pela cor preferida dele
  accentDim: "#9B4F96",
<<<<<<< HEAD
  resumeUrl: "",         // ← COLE AQUI O LINK DO CURRÍCULO (Drive/PDF) quando tiver
=======
  resumeUrl: "Curriculo_Luis.pdf",
>>>>>>> 17500bb (Adiciona curriculo e ativa botao de curriculo)
  footerYear: 2026,

  socials: [
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/luis-machado-a4b124327/" },
    { label: "GitHub", icon: "github", url: "https://github.com/luisinN13" },
    // { label: "E-mail", icon: "email", email: "email@exemplo.com", url: "" },
  ],

  about: {
    label: "Sobre mim",
    title: "Entre a *tecnologia* e a *gestão*, construindo minha trajetória",
    paragraphs: [
      "Sou profissional atuante em compras indiretos e suporte técnico em manutenção e informática, com experiência em ambientes corporativos em Contagem, Minas Gerais.",
      "Atualmente curso Engenharia da Computação no Centro Universitário Una, unindo a prática do dia a dia com a formação técnica para seguir evoluindo na área de tecnologia.",
    ],
    stats: [],
  },

  skillsSection: { label: "Tecnologias", title: "Stack & Ferramentas" },
  skills: [],            // Se ele mandar as ferramentas que usa, preenchemos aqui

  experienceSection: { label: "Carreira", title: "Experiência Profissional" },
  experience: [
    {
      date: "Ago 2025 – Presente (1 ano 5 meses)",
      role: "Compras",
      company: "ELST Consultoria",
      location: "Contagem, Minas Gerais, Brasil",
      bullets: [],       // Podemos detalhar as atividades depois com a aprovação dele
    },
    {
      date: "Ago 2023 – Ago 2025 (2 anos 1 mês)",
      role: "Estagiário",
      company: "CNH",
      location: "Contagem, Minas Gerais, Brasil",
      bullets: [],
    },
  ],

  educationSection: { label: "Formação", title: "Formação Acadêmica" },
  education: [
    {
      date: "Ago 2023",
      role: "Graduação em Engenharia de Computação",
      company: "Centro Universitário Una",
      bullets: [],
    },
  ],

  projectsSection: { label: "Trabalhos", title: "Projetos em Destaque" },
  projects: [],         // Sem projetos no perfil: seção oculta automaticamente

  contact: {
    label: "Fale comigo",
    title: "Vamos trabalhar juntos?",
    formspree: "",       // Cole aqui um endpoint do Formspree se quiser o formulário
    email: "",           // Ou o e-mail dele, que aparece como link quando não há formulário
  },
};
