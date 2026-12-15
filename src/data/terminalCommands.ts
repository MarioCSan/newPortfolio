import { Language } from './translations'

export interface TerminalCommands {
  help: string[]
  about: string[]
  skills: string[]
  projects: string[]
  contact: string[]
  ls: string[]
  whoami: string[]
  themes: string[]
}

export const terminalCommands: Record<Language, TerminalCommands> = {
  es: {
    help: [
      '> Comandos disponibles:',
      '  about    - Sobre Mario',
      '  skills   - Skills técnicos',
      '  projects - Proyectos destacados',
      '  contact  - Información de contacto',
      '  themes   - Cambiar tema 🎨',
      '  synth    - Activar modo synthwave ✨',
      '  base     - Volver al tema base',
      '  clear    - Limpiar terminal',
      '  ls       - Listar comandos',
      '  whoami   - Usuario actual',
      '  reset    - Reiniciar terminal',
    ],
    about: [
      '> Mario Canales Sánchez',
      '> Ingeniero Backend & Arquitecto Cloud',
      '> Construyendo sistemas robustos y escalables con .NET y Azure',
      '> 5+ años de experiencia',
      '> La lógica es hermosa ✨',
    ],
    skills: [
      '> Backend & Cloud: .NET 8/9, C#, Azure Services, Docker, Microservices',
      '> Bases de datos: SQL Server, PostgreSQL, CosmosDB, Azure Blob Storage, Entity Framework',
      '> Frontend: React, JavaScript',
      '> DevOps: CI/CD, Git, Azure DevOps',
    ],
    projects: [
      '> Trading en Mercados de Predicción - 4000+ eventos diarios, queries <500ms',
      '> Video Travel Manager - streaming de vídeo autohospedado con .NET 8',
      '> Gestión Fundae - buscador de 1500+ cursos en <0,5 s',
    ],
    contact: [
      '> Email: canalessanchezmario@gmail.com',
      '> GitHub: github.com/MarioCSan',
      '> LinkedIn: linkedin.com/in/mariocsan',
    ],
    ls: [
      'about',
      'skills',
      'projects',
      'contact',
      'themes',
      'synth',
      'base',
      'help',
      'clear',
      'whoami',
      'reset',
    ],
    whoami: [
      '$ whoami',
      'mario@portfolio:~$',
    ],
    themes: [
      '> Temas disponibles:',
      '  1) light   - Tema claro (blanco & azul)',
      '  2) dark    - Tema oscuro (gris & azul)',
      '  3) synth   - Modo synthwave (magenta & cyan)',
      '  4) barbie  - Modo Barbie (rosa & magenta) 💖',
      '  5) obi     - Obi-Wan Kenobi (azul & oro) ⚔️',
      '',
      '> Uso: themes [número o nombre]',
      '> Ejemplo: themes 5 o themes obi',
    ],
  },
  en: {
    help: [
      '> Available commands:',
      '  about    - Learn about Mario',
      '  skills   - Technical skills',
      '  projects - Featured projects',
      '  contact  - Contact information',
      '  themes   - Change theme 🎨',
      '  synth    - Toggle synthwave mode ✨',
      '  base     - Return to base theme',
      '  clear    - Clear terminal',
      '  ls       - List commands',
      '  whoami   - Current user',
      '  reset    - Reset terminal',
    ],
    about: [
      '> Mario Canales Sánchez',
      '> Backend Engineer & Cloud Architect',
      '> Building robust, scalable systems with .NET and Azure',
      '> 5+ years of experience',
      '> Logic is beautiful ✨',
    ],
    skills: [
      '> Backend & Cloud: .NET 8/9, C#, Azure Services, Docker, Microservices',
      '> Databases: SQL Server, PostgreSQL, CosmosDB, Azure Blob Storage, Entity Framework',
      '> Frontend: React, JavaScript',
      '> DevOps: CI/CD, Git, Azure DevOps',
    ],
    projects: [
      '> Prediction-Market Trading - 4,000+ daily events, <500ms queries',
      '> Video Travel Manager - self-hosted video streaming with .NET 8',
      '> Gestión Fundae - search across 1,500+ courses in <0.5 s',
    ],
    contact: [
      '> Email: canalessanchezmario@gmail.com',
      '> GitHub: github.com/MarioCSan',
      '> LinkedIn: linkedin.com/in/mariocsan',
    ],
    ls: [
      'about',
      'skills',
      'projects',
      'contact',
      'themes',
      'synth',
      'base',
      'help',
      'clear',
      'whoami',
      'reset',
    ],
    whoami: [
      '$ whoami',
      'mario@portfolio:~$',
    ],
    themes: [
      '> Available themes:',
      '  1) light   - Light theme (white & blue)',
      '  2) dark    - Dark theme (gray & blue)',
      '  3) synth   - Synthwave mode (magenta & cyan)',
      '  4) barbie  - Barbie mode (pink & magenta) 💖',
      '  5) obi     - Obi-Wan Kenobi (blue & gold) ⚔️',
      '',
      '> Usage: themes [number or name]',
      '> Example: themes 5 or themes obi',
    ],
  },
}
