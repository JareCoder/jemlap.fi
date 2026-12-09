import type { ImageMetadata } from 'astro'

import litellmIcon from '@/assets/tools/litellm.png'
import openWebuiIcon from '@/assets/tools/openwebui.png'

export type ToolIcon = Promise<typeof import('*.svg?raw')> | ImageMetadata

export interface Tool {
  name: string
  description: string
  href: string
  icon: ToolIcon
  darkIcon?: ToolIcon
  /** Brand color, used for the hover highlight */
  color?: string
  /** Extra search terms that aren't in the name or description */
  keywords?: string
  /** A favourite: the front page Skills section opens with 12 of these, picked at random */
  featured?: boolean
}

/** Lowercase text that the tool search matches against */
export function toolSearchText(tool: Tool): string {
  return [tool.name, tool.description, tool.keywords].join(' ').toLowerCase()
}

export interface ToolCategory {
  /** Used as the filter value */
  id: string
  title: string
  /** Short label for the filter chip */
  chip: string
  description: string
  tools: Tool[]
}

export const toolCategories: ToolCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    chip: 'Languages',
    description: 'What the code is written in',
    tools: [
      {
        name: 'TypeScript',
        featured: true,
        description: 'Web & backend',
        href: 'https://www.typescriptlang.org/',
        icon: import('@/assets/tools/typescript.svg?raw'),
        color: '#3178C6',
        keywords: 'ts javascript frontend'
      },
      {
        name: 'JavaScript',
        description: 'Web & backend',
        href: 'https://developer.mozilla.org/docs/Web/JavaScript',
        icon: import('@/assets/tools/javascript.svg?raw'),
        color: '#F7DF1E',
        keywords: 'js frontend'
      },
      {
        name: 'Python',
        featured: true,
        description: 'AI, APIs & scripts',
        href: 'https://www.python.org/',
        icon: import('@/assets/tools/python.svg?raw'),
        color: '#3776AB',
        keywords:
          'py ai machine learning llm api backend automation scripting web scraping beautifulsoup requests mcp fastapi numpy neural networks tkinter discord bot'
      },
      {
        name: 'Dart',
        featured: true,
        description: 'Flutter apps',
        href: 'https://dart.dev/',
        icon: import('@/assets/tools/dart.svg?raw'),
        color: '#0175C2',
        keywords: 'mobile serverpod'
      },
      {
        name: 'C#',
        description: '.NET & Unity',
        href: 'https://learn.microsoft.com/dotnet/csharp/',
        icon: import('@/assets/tools/csharp.svg?raw'),
        color: '#9B4F96',
        keywords: 'csharp dotnet game cs2 counterstrikesharp plugins game server winforms'
      },
      {
        name: 'C++',
        description: 'Unreal & systems',
        href: 'https://isocpp.org/',
        icon: import('@/assets/tools/cplusplus.svg?raw'),
        color: '#659AD2',
        keywords: 'cpp unreal game'
      },
      {
        name: 'Rust',
        description: 'Systems programming',
        href: 'https://www.rust-lang.org/',
        icon: import('@/assets/tools/rust.svg?raw'),
        color: '#DEA584',
        keywords: 'cargo performance cli axum tokio ratatui mesh networking'
      },
      {
        name: 'Java',
        description: 'General purpose',
        href: 'https://dev.java/',
        icon: import('@/assets/tools/java.svg?raw'),
        color: '#EA2D2E',
        keywords: 'jvm maven junit'
      },
      {
        name: 'Bash',
        description: 'Linux scripting',
        href: 'https://www.gnu.org/software/bash/',
        icon: import('@/assets/tools/bash.svg?raw'),
        color: '#4EAA25',
        keywords: 'shell terminal automation'
      },
      {
        name: 'PowerShell',
        description: 'Windows scripting',
        href: 'https://learn.microsoft.com/powershell/',
        icon: import('@/assets/tools/powershell.svg?raw'),
        color: '#5391FE',
        keywords: 'shell terminal automation microsoft'
      }
    ]
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    chip: 'Frameworks',
    description: 'Web, mobile and backend apps',
    tools: [
      {
        name: 'Flutter',
        featured: true,
        description: 'Mobile apps',
        href: 'https://flutter.dev/',
        icon: import('@/assets/tools/flutter.svg?raw'),
        color: '#02569B',
        keywords: 'dart ios android cross-platform bloc freezed hive state management'
      },
      {
        name: 'React',
        featured: true,
        description: 'UI library',
        href: 'https://react.dev/',
        icon: import('@/assets/tools/react.svg?raw'),
        color: '#61DAFB',
        keywords: 'frontend vite javascript typescript mui shadcn radix zustand'
      },
      {
        name: 'Vue',
        description: 'UI framework',
        href: 'https://vuejs.org/',
        icon: import('@/assets/tools/vue.svg?raw'),
        color: '#4FC08D',
        keywords: 'vue.js vuejs frontend javascript typescript'
      },
      {
        name: 'Svelte',
        description: 'Web framework',
        href: 'https://svelte.dev/',
        icon: import('@/assets/tools/svelte.svg?raw'),
        color: '#FF3E00',
        keywords: 'sveltekit frontend javascript typescript'
      },
      {
        name: 'Next.js',
        description: 'React framework',
        href: 'https://nextjs.org/',
        icon: import('@/assets/tools/nextjs.svg?raw'),
        keywords: 'frontend react vercel'
      },
      {
        name: 'Astro',
        featured: true,
        description: 'Web framework',
        href: 'https://astro.build/',
        icon: import('@/assets/tools/astro.svg?raw'),
        color: '#BC52EE',
        keywords: 'frontend static site'
      },
      {
        name: 'Tailwind CSS',
        description: 'Styling',
        href: 'https://tailwindcss.com/',
        icon: import('@/assets/tools/tailwind.svg?raw'),
        color: '#06B6D4',
        keywords: 'css frontend design'
      },
      {
        name: 'Node.js',
        description: 'JavaScript runtime',
        href: 'https://nodejs.org/',
        icon: import('@/assets/tools/nodejs.svg?raw'),
        color: '#5FA04E',
        keywords: 'backend api javascript typescript'
      },
      {
        name: 'Express',
        description: 'Node.js APIs',
        href: 'https://expressjs.com/',
        icon: import('@/assets/tools/express.svg?raw'),
        keywords: 'backend api rest node javascript typescript jwt'
      },
      {
        name: 'FastAPI',
        featured: true,
        description: 'Python APIs',
        href: 'https://fastapi.tiangolo.com/',
        icon: import('@/assets/tools/fastapi.svg?raw'),
        color: '#009688',
        keywords: 'backend api rest python pydantic openapi'
      },
      {
        name: '.NET',
        description: 'C# apps & APIs',
        href: 'https://dotnet.microsoft.com/',
        icon: import('@/assets/tools/dotnet.svg?raw'),
        color: '#512BD4',
        keywords:
          'dotnet csharp backend api microsoft entity framework ef core winforms cs2 counterstrikesharp plugins'
      },
      {
        name: 'Serverpod',
        featured: true,
        description: 'Dart backend',
        href: 'https://serverpod.dev/',
        icon: import('@/assets/tools/serverpod.svg?raw'),
        color: '#106BFE',
        keywords: 'dart flutter backend api'
      }
    ]
  },
  {
    id: 'development',
    title: 'Development',
    chip: 'Development',
    description: 'Where the code gets written',
    tools: [
      {
        name: 'VS Code',
        description: 'Code editor',
        href: 'https://code.visualstudio.com/',
        icon: import('@/assets/tools/vscode.svg?raw'),
        color: '#007ACC',
        keywords: 'ide visual studio microsoft'
      },
      {
        name: 'Git',
        description: 'Version control',
        href: 'https://git-scm.com/',
        icon: import('@/assets/tools/git.svg?raw'),
        color: '#F03C2E',
        keywords: 'vcs'
      },
      {
        name: 'GitHub',
        description: 'Code hosting',
        href: 'https://github.com/',
        icon: import('@/assets/tools/github.svg?raw'),
        keywords: 'git repositories pull requests open source'
      },
      {
        name: 'GitHub Actions',
        description: 'CI/CD pipelines',
        href: 'https://github.com/features/actions',
        icon: import('@/assets/tools/github-actions.svg?raw'),
        color: '#2088FF',
        keywords: 'ci cd ci/cd devops automation deploy'
      },
      {
        name: 'Vite',
        description: 'Build tool',
        href: 'https://vite.dev/',
        icon: import('@/assets/tools/vite.svg?raw'),
        color: '#9135FF',
        keywords: 'frontend bundler dev server vitest testing'
      },
      {
        name: 'Playwright',
        description: 'Testing & automation',
        href: 'https://playwright.dev/',
        icon: import('@/assets/tools/playwright.svg?raw'),
        color: '#2EAD33',
        keywords: 'e2e end-to-end testing browser automation scraping'
      },
      {
        name: 'Nano',
        description: 'Editing on servers',
        href: 'https://www.nano-editor.org',
        icon: import('@/assets/tools/nano.svg?raw'),
        color: '#CC88FF',
        keywords: 'text editor terminal linux'
      },
      {
        name: 'Vim',
        description: 'Modal text editor',
        href: 'https://www.vim.org/',
        icon: import('@/assets/tools/vim.svg?raw'),
        color: '#019733',
        keywords: 'editor terminal linux vi neovim'
      },
      {
        name: 'Notepad++',
        description: 'Quick edits',
        href: 'https://notepad-plus-plus.org/',
        icon: import('@/assets/tools/notepad.svg?raw'),
        color: '#90E59A',
        keywords: 'text editor windows'
      }
    ]
  },
  {
    id: 'ai',
    title: 'AI & LLMs',
    chip: 'AI',
    description: 'Coding with AI and running models',
    tools: [
      {
        name: 'Claude Code',
        featured: true,
        description: 'AI coding CLI',
        href: 'https://claude.com/claude-code',
        icon: import('@/assets/tools/claude.svg?raw'),
        color: '#D97757',
        keywords: 'ai anthropic llm claude cli terminal agent'
      },
      {
        name: 'OpenCode',
        description: 'Open-source AI coding CLI',
        href: 'https://opencode.ai/',
        icon: import('@/assets/tools/opencode.svg?raw'),
        keywords: 'ai llm cli terminal agent open source'
      },
      {
        name: 'Antigravity',
        description: 'Agentic AI IDE',
        href: 'https://antigravity.google/',
        icon: import('@/assets/tools/antigravity.svg?raw'),
        color: '#3186FF',
        keywords: 'ai ide google gemini agent editor'
      },
      {
        name: 'OpenSpec',
        description: 'Spec-driven AI coding',
        href: 'https://github.com/Fission-AI/OpenSpec',
        icon: import('@/assets/tools/openspec.svg?raw'),
        keywords: 'ai specs planning requirements sdd'
      },
      {
        name: 'MCP',
        featured: true,
        description: 'AI tool servers',
        href: 'https://modelcontextprotocol.io/',
        icon: import('@/assets/tools/mcp.svg?raw'),
        keywords: 'model context protocol fastmcp ai agents tool calling lounas'
      },
      {
        name: 'Genkit',
        description: 'AI agent framework',
        href: 'https://genkit.dev/',
        icon: import('@/assets/tools/genkit.svg?raw'),
        keywords: 'ai agents tool calling flows llm google firebase python typescript'
      },
      {
        name: 'Claude API',
        description: "Anthropic's AI models",
        href: 'https://docs.claude.com/',
        icon: import('@/assets/tools/claude-api.svg?raw'),
        color: '#D97757',
        keywords: 'ai llm anthropic claude models api'
      },
      {
        name: 'Gemini API',
        description: "Google's AI models",
        href: 'https://ai.google.dev/',
        icon: import('@/assets/tools/gemini.svg?raw'),
        color: '#8E75B2',
        keywords: 'ai llm google gemini models multimodal gemini live realtime voice embeddings'
      },
      {
        name: 'ElevenLabs API',
        description: 'AI voice & speech',
        href: 'https://elevenlabs.io/developers',
        icon: import('@/assets/tools/elevenlabs.svg?raw'),
        keywords: 'ai text to speech tts voice audio api'
      },
      {
        name: 'Hugging Face',
        description: 'Open models & datasets',
        href: 'https://huggingface.co/',
        icon: import('@/assets/tools/huggingface.svg?raw'),
        color: '#FFD21E',
        keywords: 'ai llm models open weight transformers datasets hub qwen gemma'
      },
      {
        name: 'vLLM',
        featured: true,
        description: 'LLM inference',
        href: 'https://docs.vllm.ai/',
        icon: import('@/assets/tools/vllm.svg?raw'),
        color: '#30A2FF',
        keywords: 'ai llm serving models open weight gpu self-hosting qwen gemma'
      },
      {
        name: 'Ollama',
        featured: true,
        description: 'Local LLMs',
        href: 'https://ollama.com/',
        icon: import('@/assets/tools/ollama.svg?raw'),
        keywords: 'ai llm local models open weight self-hosting qwen gemma'
      },
      {
        name: 'llama.cpp',
        description: 'Local LLM engine',
        href: 'https://github.com/ggml-org/llama.cpp',
        icon: import('@/assets/tools/llamacpp.svg?raw'),
        keywords:
          'ai llm local models open weight gguf quantization cpu gpu self-hosting qwen gemma'
      },
      {
        name: 'LiteLLM',
        description: 'LLM gateway',
        href: 'https://www.litellm.ai/',
        icon: litellmIcon,
        color: '#1D3FD6',
        keywords: 'ai llm proxy api openai models mcp self-hosting'
      },
      {
        name: 'Open WebUI',
        description: 'Self-hosted AI chat',
        href: 'https://openwebui.com/',
        icon: openWebuiIcon,
        keywords: 'ai llm chat interface chatgpt ollama self-hosting'
      },
      {
        name: 'LibreChat',
        description: 'Self-hosted AI chat',
        href: 'https://www.librechat.ai/',
        icon: import('@/assets/tools/librechat.svg?raw'),
        color: '#0970EF',
        keywords: 'ai llm chat interface chatgpt multi-model self-hosting'
      }
    ]
  },
  {
    id: 'cloud',
    title: 'Cloud & Hosting',
    chip: 'Cloud',
    description: "Platforms I've deployed and run things on",
    tools: [
      {
        name: 'AWS',
        featured: true,
        description: 'Cloud platform',
        href: 'https://aws.amazon.com/',
        icon: import('@/assets/tools/aws.svg?raw'),
        color: '#FF9900',
        keywords: 'amazon web services hosting'
      },
      {
        name: 'Azure',
        description: 'Cloud platform',
        href: 'https://azure.microsoft.com/',
        icon: import('@/assets/tools/azure.svg?raw'),
        color: '#0078D4',
        keywords: 'microsoft hosting'
      },
      {
        name: 'Google Cloud',
        featured: true,
        description: 'Cloud platform',
        href: 'https://cloud.google.com/',
        icon: import('@/assets/tools/gcp.svg?raw'),
        color: '#4285F4',
        keywords: 'gcp text-to-speech hosting'
      },
      {
        name: 'Oracle Cloud',
        description: 'Cloud platform',
        href: 'https://www.oracle.com/cloud/',
        icon: import('@/assets/tools/oracle.svg?raw'),
        color: '#C74634',
        keywords: 'oci hosting'
      },
      {
        name: 'UpCloud',
        featured: true,
        description: 'European cloud',
        href: 'https://upcloud.com/',
        icon: import('@/assets/tools/upcloud.svg?raw'),
        color: '#7B00FF',
        keywords: 'finland finnish europe vps servers hosting'
      },
      {
        name: 'Firebase',
        description: 'App backend',
        href: 'https://firebase.google.com/',
        icon: import('@/assets/tools/firebase.svg?raw'),
        color: '#DD2C00',
        keywords: 'database auth google mobile firestore cloud functions crashlytics'
      },
      {
        name: 'Vercel',
        description: 'Web hosting',
        href: 'https://vercel.com/',
        icon: import('@/assets/tools/vercel.svg?raw'),
        keywords: 'deploy serverless'
      },
      {
        name: 'Cloudflare',
        description: 'DNS, CDN & hosting',
        href: 'https://www.cloudflare.com/',
        icon: import('@/assets/tools/cloudflare.svg?raw'),
        color: '#F38020',
        keywords: 'networking security pages workers web hosting'
      },
      {
        name: 'Twilio',
        description: 'SMS & voice API',
        href: 'https://www.twilio.com/',
        icon: import('@/assets/tools/twilio.svg?raw'),
        color: '#F22F46',
        keywords: 'sms phone calls voice messaging api communications'
      }
    ]
  },
  {
    id: 'servers',
    title: 'Servers & Networking',
    chip: 'Servers',
    description: 'Keeping things running, on-site or in the cloud',
    tools: [
      {
        name: 'Linux',
        featured: true,
        description: 'Servers & desktops',
        href: 'https://www.kernel.org/',
        icon: import('@/assets/tools/linux.svg?raw'),
        color: '#FCC624',
        keywords: 'os ubuntu debian sysadmin'
      },
      {
        name: 'Windows',
        description: 'Servers & desktops',
        href: 'https://www.microsoft.com/windows-server',
        icon: import('@/assets/tools/windows11.svg?raw'),
        color: '#0078D4',
        keywords: 'os microsoft sysadmin'
      },
      {
        name: 'Docker',
        featured: true,
        description: 'Containers',
        href: 'https://www.docker.com/',
        icon: import('@/assets/tools/docker.svg?raw'),
        color: '#2496ED',
        keywords: 'devops compose docker hub self-hosting'
      },
      {
        name: 'LXC',
        description: 'Linux containers',
        href: 'https://linuxcontainers.org/',
        icon: import('@/assets/tools/lxc.svg?raw'),
        keywords: 'lxd incus proxmox virtualization containers'
      },
      {
        name: 'Ansible',
        description: 'Automation',
        href: 'https://www.ansible.com/',
        icon: import('@/assets/tools/ansible.svg?raw'),
        color: '#EE0000',
        keywords: 'devops infrastructure as code'
      },
      {
        name: 'Nginx',
        description: 'Web server & proxy',
        href: 'https://nginx.org/',
        icon: import('@/assets/tools/nginx.svg?raw'),
        color: '#009639',
        keywords: 'reverse proxy http networking rtmp streaming web hosting'
      },
      {
        name: 'Apache',
        description: 'Web server',
        href: 'https://httpd.apache.org/',
        icon: import('@/assets/tools/apache.svg?raw'),
        color: '#D22128',
        keywords: 'http web hosting'
      },
      {
        name: 'Caddy',
        description: 'Web server & HTTPS',
        href: 'https://caddyserver.com/',
        icon: import('@/assets/tools/caddy.svg?raw'),
        color: '#1F88C0',
        keywords: 'reverse proxy http https tls certificates web hosting'
      },
      {
        name: 'Tailscale',
        description: 'Mesh VPN',
        href: 'https://tailscale.com/',
        icon: import('@/assets/tools/tailscale.svg?raw'),
        keywords: 'networking vpn wireguard remote access'
      },
      {
        name: 'Nagios',
        description: 'Monitoring',
        href: 'https://www.nagios.org/',
        icon: import('@/assets/tools/nagios.svg?raw'),
        color: '#4CAF50',
        keywords: 'monitoring alerts uptime networking'
      },
      {
        name: 'Raspberry Pi',
        description: 'Tinkering & home lab',
        href: 'https://www.raspberrypi.com/',
        icon: import('@/assets/tools/raspberrypi.svg?raw'),
        color: '#A22846',
        keywords: 'hardware self-hosting'
      }
    ]
  },
  {
    id: 'data',
    title: 'Data & Storage',
    chip: 'Data',
    description: 'Where the data lives',
    tools: [
      {
        name: 'PostgreSQL',
        featured: true,
        description: 'SQL & vectors (pgvector)',
        href: 'https://www.postgresql.org/',
        icon: import('@/assets/tools/psql.svg?raw'),
        color: '#4169E1',
        keywords:
          'database sql postgres pgvector vector database embeddings similarity search rag ai sqlalchemy alembic migrations'
      },
      {
        name: 'MySQL',
        description: 'Database',
        href: 'https://www.mysql.com/',
        icon: import('@/assets/tools/mysql.svg?raw'),
        color: '#4479A1',
        keywords: 'sql'
      },
      {
        name: 'MariaDB',
        description: 'MySQL-compatible database',
        href: 'https://mariadb.org/',
        icon: import('@/assets/tools/mariadb.svg?raw'),
        color: '#2E7D9A',
        keywords: 'sql mysql fork'
      },
      {
        name: 'SQLite',
        description: 'Embedded database',
        href: 'https://sqlite.org/',
        icon: import('@/assets/tools/sqlite.svg?raw'),
        color: '#4A9BC7',
        keywords: 'database sql sequelize local file'
      },
      {
        name: 'MongoDB',
        description: 'Database',
        href: 'https://www.mongodb.com/',
        icon: import('@/assets/tools/mongodb.svg?raw'),
        color: '#47A248',
        keywords: 'nosql mongoose'
      },
      {
        name: 'Redis',
        featured: true,
        description: 'Cache & key-value store',
        href: 'https://redis.io/',
        icon: import('@/assets/tools/redis.svg?raw'),
        color: '#FF4438',
        keywords: 'database caching in-memory nosql queues pub/sub sessions valkey'
      },
      {
        name: 'S3',
        featured: true,
        description: 'Object storage',
        href: 'https://en.wikipedia.org/wiki/Amazon_S3',
        icon: import('@/assets/tools/s3.svg?raw'),
        color: '#E25444',
        keywords:
          'buckets files aws gcp google cloud storage upcloud minio self-hosting presigned uploads video'
      },
      {
        name: 'ZFS',
        description: 'Software RAID & NAS',
        href: 'https://openzfs.org/',
        icon: import('@/assets/tools/zfs.svg?raw'),
        color: '#2A667F',
        keywords:
          'openzfs raid raid-z raidz storage filesystem nas pools snapshots home lab self-hosting'
      }
    ]
  },
  {
    id: '3d',
    title: 'Game Engines & 3D',
    chip: '3D',
    description: 'Games, simulations and anything 3D',
    tools: [
      {
        name: 'Unity',
        description: 'Game engine',
        href: 'https://unity.com/',
        icon: import('@/assets/tools/unity.svg?raw'),
        keywords: 'gamedev c#'
      },
      {
        name: 'Unreal Engine',
        description: 'Game engine',
        href: 'https://www.unrealengine.com/',
        icon: import('@/assets/tools/unreal.svg?raw'),
        keywords: 'gamedev ue5 c++'
      },
      {
        name: 'Godot',
        description: 'Game engine',
        href: 'https://godotengine.org/',
        icon: import('@/assets/tools/godot.svg?raw'),
        color: '#478CBF',
        keywords: 'gamedev gdscript open source'
      },
      {
        name: 'Blender',
        description: '3D modeling & animation',
        href: 'https://www.blender.org/',
        icon: import('@/assets/tools/blender.svg?raw'),
        color: '#F5792A',
        keywords: 'modelling render'
      }
    ]
  },
  {
    id: 'design',
    title: 'Design & Video',
    chip: 'Design',
    description: 'Frag movies, strategy videos, textures and mockups',
    tools: [
      {
        name: 'Figma',
        description: 'Design & prototyping',
        href: 'https://www.figma.com/',
        icon: import('@/assets/tools/figma.svg?raw'),
        color: '#F24E1E',
        keywords: 'ui ux mockup'
      },
      {
        name: 'DaVinci Resolve',
        description: 'Video editing',
        href: 'https://www.blackmagicdesign.com/products/davinciresolve/',
        icon: import('@/assets/tools/resolve.svg?raw'),
        color: '#3A9BDC',
        keywords: 'video color grading'
      },
      {
        name: 'HLAE',
        description: 'CS2 movie making',
        href: 'https://www.advancedfx.org/',
        icon: import('@/assets/tools/hlae.svg?raw'),
        keywords: 'half-life advanced effects advancedfx cs2 counter-strike frag movies video'
      },
      {
        name: 'GIMP',
        description: 'Photos & textures',
        href: 'https://www.gimp.org/',
        icon: import('@/assets/tools/gimp.svg?raw'),
        color: '#8A7F6A',
        keywords: 'image editing'
      },
      {
        name: 'Photoshop',
        description: 'Photos & textures',
        href: 'https://www.adobe.com/products/photoshop',
        icon: import('@/assets/tools/photoshop.svg?raw'),
        color: '#31A8FF',
        keywords: 'image editing adobe'
      },
      {
        name: 'After Effects',
        description: 'Motion graphics',
        href: 'https://www.adobe.com/products/aftereffects',
        icon: import('@/assets/tools/aftereffects.svg?raw'),
        color: '#9999FF',
        keywords: 'video vfx adobe'
      },
      {
        name: 'Audacity',
        description: 'Audio editing',
        href: 'https://www.audacityteam.org/',
        icon: import('@/assets/tools/audacity.svg?raw'),
        color: '#F7B500',
        keywords: 'sound'
      }
    ]
  }
]
