// src/components/Skills.tsx
"use client"; // Ainda precisamos disso se o componente tiver interatividade ou estado no futuro,
              // mas para este componente puramente visual, se fosse somente Server Component,
              // o "use client" não seria estritamente necessário APENAS por causa do Tailwind.
              // No entanto, é uma boa prática manter para componentes que *poderiam* se tornar interativos.
              // Para este exemplo, vou manter, pois estamos migrando de um contexto de Client Component.

import React from 'react';

// Dados das habilidades já incluídos no componente
const skillsData = [
  { id: 'react', name: 'React', iconSrc: 'https://cdn.svgporn.com/logos/react.svg', alt: 'React Logo' },
  { id: 'nextjs', name: 'Next.js', iconSrc: 'https://cdn.svgporn.com/logos/nextjs.svg', alt: 'Next.js Logo' },
  { id: 'typescript', name: 'TypeScript', iconSrc: 'https://cdn.svgporn.com/logos/typescript-icon.svg', alt: 'TypeScript Logo' },
  { id: 'javascript', name: 'JavaScript', iconSrc: 'https://cdn.svgporn.com/logos/javascript.svg', alt: 'JavaScript Logo' },
  { id: 'nodejs', name: 'Node.js', iconSrc: 'https://cdn.svgporn.com/logos/nodejs-icon.svg', alt: 'Node.js Logo' },
  { id: 'python', name: 'Python', iconSrc: 'https://cdn.svgporn.com/logos/python.svg', alt: 'Python Logo' },
  { id: 'postgresql', name: 'PostgreSQL', iconSrc: 'https://cdn.svgporn.com/logos/postgresql.svg', alt: 'PostgreSQL Logo' },
  { id: 'mongodb', name: 'MongoDB', iconSrc: 'https://cdn.svgporn.com/logos/mongodb.svg', alt: 'MongoDB Logo' },
  { id: 'git', name: 'Git', iconSrc: 'https://cdn.svgporn.com/logos/git-icon.svg', alt: 'Git Logo' },
  { id: 'docker', name: 'Docker', iconSrc: 'https://cdn.svgporn.com/logos/docker-icon.svg', alt: 'Docker Logo' },
  { id: 'aws', name: 'AWS', iconSrc: 'https://cdn.svgporn.com/logos/aws.svg', alt: 'AWS Logo' },
  { id: 'html', name: 'HTML5', iconSrc: 'https://cdn.svgporn.com/logos/html-5.svg', alt: 'HTML5 Logo' },
  { id: 'css', name: 'CSS3', iconSrc: 'https://cdn.svgporn.com/logos/css-3.svg', alt: 'CSS3 Logo' },
  { id: 'tailwind', name: 'Tailwind CSS', iconSrc: 'https://cdn.svgporn.com/logos/tailwindcss.svg', alt: 'Tailwind CSS Logo' },
];

const Skills: React.FC = () => {
  return (
    <section className="bg-gray-900 text-gray-100 p-8 md:p-12 rounded-xl shadow-2xl mx-auto my-8 max-w-5xl">
      <h2 className="text-center text-5xl font-extrabold text-blue-500 mb-12 tracking-tight">Minhas Habilidades</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 justify-items-center">
        {skillsData.map((skill) => (
          <div
            key={skill.id}
            className="flex flex-col items-center justify-center p-4 bg-gray-800 rounded-lg shadow-lg hover:shadow-xl
                       transform hover:-translate-y-2 transition-all duration-300 ease-in-out cursor-pointer
                       border border-gray-700 hover:border-blue-500 w-full max-w-[180px] text-center"
          >
            <img
              src={skill.iconSrc}
              alt={skill.alt}
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain mb-3 drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"
            />
            <span className="text-base sm:text-lg font-semibold text-gray-50 whitespace-nowrap">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;