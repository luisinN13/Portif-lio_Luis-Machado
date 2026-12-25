/* Dados de Luis Machado — extraídos do PDF do perfil:
   https://www.linkedin.com/in/luis-machado-a4b124327/
   Campos não presentes no perfil ficam vazios de propósito. */

window.PROFILE = {
  name: "Luis Machado",
  highlight: "Machado",
  initials: "LM",
  title: "",
  role: "Compras Indiretos | Técnico em Manutenção e Suporte em Informática | Cursando Engenharia da Computação",
  bio: "",
  avatar: "",            // Adicione "img/home/avatar.jpg" se quiser foto
  favicon: "",           // Gerado automaticamente com as iniciais LM
  accent: "#512BD4",     // Pode trocar pela cor preferida dele
  accentDim: "#9B4F96",
  resumeUrl: "",
  footerYear: 2026,

  socials: [
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/luis-machado-a4b124327/" },
    // { label: "GitHub", icon: "github", url: "https://github.com/usuario" },
    // { label: "E-mail", icon: "email", email: "email@exemplo.com", url: "" },
  ],

  about: {
    label: "Sobre mim",
    title: "",
    paragraphs: [],
    stats: [],
  },

  skillsSection: { label: "Tecnologias", title: "Stack & Ferramentas" },
  skills: [],

  experienceSection: { label: "Carreira", title: "Experiência Profissional" },
  experience: [
    {
      date: "Ago 2025 – Presente (1 ano 5 meses)",
      role: "Compras",
      company: "ELST Consultoria",
      location: "Contagem, Minas Gerais, Brasil",
      bullets: [],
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
    formspree: "",
    email: "",
  },
};
