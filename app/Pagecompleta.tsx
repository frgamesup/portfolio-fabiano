import Image from "next/image";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHtml5,
  FaCss3Alt,
  FaReact,
} from "react-icons/fa";

import {
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-purple-100 text-gray-900">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-5">
          <h1 className="font-bold text-2xl">
            Fabiano<span className="text-violet-600">.dev</span>
          </h1>

          <div className="flex gap-8 font-medium">
            <a href="#sobre">Sobre</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato">Contato</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 px-6">
          <div className="flex flex-col justify-center">
            <span className="bg-violet-100 text-violet-700 px-4 py-2 rounded-full w-fit">
              👋 Olá, eu sou
            </span>

            <h1 className="text-6xl font-bold mt-6">
              Fabiano Rodrigues
            </h1>

            <h2 className="text-3xl text-violet-600 mt-4 font-semibold">
              Desenvolvedor Front-End & UEFN Creator
            </h2>

            <p className="mt-6 text-lg text-gray-600 max-w-xl">
              Transformo ideias em experiências digitais modernas.
              Apaixonado por tecnologia, desenvolvimento web e criação
              de experiências interativas utilizando UEFN.
            </p>

            <a
              href="#projetos"
              className="mt-8 w-fit bg-violet-600 text-white px-8 py-4 rounded-xl shadow-lg hover:bg-violet-700 transition"
            >
              🚀 Ver Projetos
            </a>

           <div className="flex gap-6 mt-8 text-3xl">
  <a
    href="https://github.com/frgamesup"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-violet-600 transition"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/fabiano-rodrigues-66431640a"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-violet-600 transition"
  >
    <FaLinkedin />
  </a>

  <a
    href="mailto:fr.gamesup@gmail.com"
    className="hover:text-violet-600 transition"
  >
    <FaEnvelope />
  </a>
</div>
          </div>

          <div className="flex justify-center items-center">
  <Image
    src="/profile.jpg"
    alt="Fabiano Rodrigues"
    width={320}
    height={320}
    className="rounded-full shadow-2xl object-cover border-4 border-white"
  />
</div>
        </div>
      </section>

      {/* SOBRE */}
      <section
        id="sobre"
        className="max-w-6xl mx-auto py-20 px-6"
      >
        <h2 className="text-5xl font-bold mb-8">
          Sobre Mim
        </h2>

        <p className="text-xl text-gray-600 leading-10 max-w-4xl">
          Sou estudante de Análise e Desenvolvimento de Sistemas e apaixonado por tecnologia. Tenho foco em desenvolvimento Front-End utilizando HTML, CSS, JavaScript, React, Next.js e Tailwind CSS.

Também desenvolvo experiências interativas utilizando Unreal Editor for Fortnite (UEFN), criando mapas, sistemas e mecânicas personalizadas para a plataforma Fortnite.

Meu objetivo é unir criatividade, design e programação para desenvolver aplicações modernas e experiências digitais de alta qualidade.

        </p>
      </section>

       {/* PROJETOS */}
<section
  id="projetos"
  className="max-w-6xl mx-auto py-20 px-6"
>
  <h2 className="text-5xl font-bold mb-10">
    Projetos
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    {/* Projeto 1 */}
    <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
      <Image
        src="/escape-horror.png"
        alt="Escape Horror"
        width={500}
        height={300}
        className="rounded-xl mb-4"
      />
<div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
  🎮 UEFN / FORTNITE
</div>
      <h3 className="text-2xl font-bold">
        Escape Horror
      </h3>

      <p className="text-gray-600 mt-4">
        Jogo de terror desenvolvido no UEFN para Fortnite com puzzles,
        progressão de fases e mecânicas interativas.
      </p>

      <div className="mt-6 flex gap-3">
        <a
  href="https://fortnite.gg/creator/gamesup"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700"
>
  Ver Projeto
</a>

        <a
          href="https://github.com/frgamesup"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-violet-600 text-violet-600 px-4 py-2 rounded-lg hover:bg-violet-50"
        >
          GitHub
        </a>
      </div>
    </div>

    {/* Projeto 2 */}
    <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
      <Image
        src="/portfolio.png"
        alt="portfolio"
        width={500}
        height={300}
        className="rounded-xl mb-4"
      />
      <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
  🌐 WEB
</div>
  <h3 className="text-2xl font-bold">
    Portfólio Pessoal
  </h3>

  <p className="text-gray-600 mt-4">
    Portfólio responsivo desenvolvido com Next.js e Tailwind CSS
    para apresentar meus projetos, tecnologias, experiência em UEFN
    e trajetória como estudante de ADS.
  </p>
  <div className="mt-6 flex gap-3">
  <a
    href="/"
    className="bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700"
  >
    Ver Site
  </a>

  <a
    href="https://github.com/frgamesup"
    target="_blank"
    rel="noopener noreferrer"
    className="border border-violet-600 text-violet-600 px-4 py-2 rounded-lg hover:bg-violet-50"
  >
    Código Fonte
  </a>
</div>
</div>

    {/* Projeto 3 */}
<div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

  <Image
  src="/agendamento.png"
  alt="Sistema de Agendamento"
  width={500}
  height={300}
  className="rounded-xl mb-4"
/>

  <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
    🚧 EM DESENVOLVIMENTO
  </div>

  <h3 className="text-2xl font-bold">
    Sistema de Agendamento
  </h3>

  <p className="text-gray-600 mt-4">
    Sistema web para gerenciamento de clientes, horários e serviços.
    Projeto desenvolvido com foco em React, Next.js e banco de dados,
    permitindo cadastro, agendamentos e controle de disponibilidade.
  </p>

  <div className="mt-6 flex gap-3">
    <button
      className="bg-gray-300 text-gray-600 px-4 py-2 rounded-lg cursor-not-allowed"
    >
      Em Breve
    </button>

    <a
      href="https://github.com/frgamesup"
      target="_blank"
      rel="noopener noreferrer"
      className="border border-violet-600 text-violet-600 px-4 py-2 rounded-lg hover:bg-violet-50"
    >
      GitHub
    </a>

</div>

</div>

</div>

</section>

         {/* TECNOLOGIAS */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-5xl font-bold mb-10">
          Tecnologias
        </h2>

        <div className="flex flex-wrap gap-5">
          <div className="bg-white shadow-md px-5 py-3 rounded-xl flex items-center gap-2">
            <FaHtml5 /> HTML
          </div>

          <div className="bg-white shadow-md px-5 py-3 rounded-xl flex items-center gap-2">
            <FaCss3Alt /> CSS
          </div>

          <div className="bg-white shadow-md px-5 py-3 rounded-xl flex items-center gap-2">
            <SiJavascript /> JavaScript
          </div>

          <div className="bg-white shadow-md px-5 py-3 rounded-xl flex items-center gap-2">
            <FaReact /> React
          </div>

          <div className="bg-white shadow-md px-5 py-3 rounded-xl flex items-center gap-2">
            <SiNextdotjs /> Next.js
          </div>

          <div className="bg-white shadow-md px-5 py-3 rounded-xl flex items-center gap-2">
            <SiTailwindcss /> Tailwind CSS
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contato"
        className="max-w-6xl mx-auto py-20 px-6"
      >
        <h2 className="text-5xl font-bold mb-8">
          Contato
        </h2>

        <div className="space-y-4 text-xl">
          <p>📧 fr.gamesup@gmail.com</p>
          <p>
    💼 LinkedIn:
    <a
      href="https://www.linkedin.com/in/fabiano-rodrigues-66431640a"
      target="_blank"
      className="text-violet-600 ml-2"
    >
      Meu LinkedIn
    </a>
  </p>
          <p>
  💻 GitHub:
  <a
    href="https://github.com/frgamesup"
    target="_blank"
    className="text-violet-600 ml-2"
  >
    github.com/frgamesup
  </a>
</p>
 <p>
    📱 WhatsApp:
    <a
      href="https://wa.me/5548984972986"
      target="_blank"
      className="text-violet-600 ml-2"
    >
      Falar comigo
    </a>
  </p>

</div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t border-gray-300">
        © 2026 Fabiano Rodrigues
      </footer>
    </main>
  );
}