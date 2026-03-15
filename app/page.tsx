import { Button } from "@/components/ui/button";
import { H1, H2, H3, P } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import { Reveal, FadeIn } from "@/components/ui/animation";
import { ArrowRight, Code2, Smartphone, Palette, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { techStack, heroData } from "@/data/home";
import { projectsData } from "@/data/projects";

export default function Home() {
  // Hanya ambil proyek yang di-featured untuk halaman beranda
  const featuredProjects = projectsData.filter(project => project.featured);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative px-4 pt-24 pb-32 sm:px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute top-1/2 left-1/2 -z-10 h-[400px] w-[400px] sm:h-[600px] sm:w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-200/50 dark:bg-neutral-800/30 blur-3xl" />
        
        <div className="max-w-4xl mx-auto space-y-8">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-800 px-3 py-1 text-sm font-medium bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm mb-4">
              <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
              Tersedia untuk proyek baru
            </div>
          </FadeIn>
          
          <Reveal delay={0.2}>
            <H1 className="bg-gradient-to-br from-neutral-900 via-neutral-700 to-neutral-500 bg-clip-text text-transparent dark:from-white dark:via-neutral-200 dark:to-neutral-500 text-5xl sm:text-6xl md:text-7xl font-extrabold pb-2">
              {heroData.headline}
            </H1>
          </Reveal>
          
          <FadeIn delay={0.3}>
            <P className="text-lg sm:text-xl max-w-2xl mx-auto text-neutral-600 dark:text-neutral-400">
              <span dangerouslySetInnerHTML={{ __html: heroData.description.replace('Fristiant Nova', '<strong>Fristiant Nova</strong>') }} />
            </P>
          </FadeIn>
          
          <FadeIn delay={0.4} className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-8">
            <Link href="/portfolio" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto rounded-full px-8">
                Lihat Karya Saya
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-full px-8 bg-white/50 dark:bg-neutral-950/50 backdrop-blur-md">
                Hubungi Saya <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* 2. SKILLS MARQUEE / TECH STACK */}
      <section className="py-10 border-y border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/20 overflow-hidden flex whitespace-nowrap">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 flex w-full">
           <div className="flex space-x-12 px-6 items-center flex-shrink-0 animate-[marquee_20s_linear_infinite]">
              {techStack.map((tech, i) => (
                <span key={i} className="text-xl sm:text-2xl font-bold text-neutral-400 dark:text-neutral-600 uppercase tracking-widest">{tech}</span>
              ))}
           </div>
           {/* Duplicate for seamless looping (Note: Tailwind arbitrary values used for custom marquee animation in globals.css) */}
           <div className="flex space-x-12 px-6 items-center flex-shrink-0 animate-[marquee_20s_linear_infinite]" aria-hidden="true">
              {techStack.map((tech, i) => (
                <span key={i} className="text-xl sm:text-2xl font-bold text-neutral-400 dark:text-neutral-600 uppercase tracking-widest">{tech}</span>
              ))}
           </div>
        </div>
      </section>

      {/* 3. ABOUT ME SHORT */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 container max-w-7xl mx-auto">
        <Reveal>
          <H2 className="text-center mb-16 border-none">Apa yang Saya Lakukan?</H2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          <Reveal delay={0.1}>
            <Card className="hover:-translate-y-2 transition-transform duration-300">
              <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg mb-6 inline-block">
                <Code2 className="h-6 w-6 text-neutral-900 dark:text-white" />
              </div>
              <H3 className="mb-3">Web Development</H3>
              <P className="mt-0">Membangun website responsif, cepat, dan modern menggunakan ekosistem React dan Next.js dengan arsitektur yang scalable.</P>
            </Card>
          </Reveal>
          
          <Reveal delay={0.2}>
            <Card className="hover:-translate-y-2 transition-transform duration-300">
              <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg mb-6 inline-block">
                <Smartphone className="h-6 w-6 text-neutral-900 dark:text-white" />
              </div>
              <H3 className="mb-3">Mobile Apps</H3>
              <P className="mt-0">Pengembangan aplikasi mobile native & cross-platform untuk ekosistem iOS dan Android menggunakan Flutter atau React Native.</P>
            </Card>
          </Reveal>
          
          <Reveal delay={0.3}>
            <Card className="hover:-translate-y-2 transition-transform duration-300">
              <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg mb-6 inline-block">
                <Palette className="h-6 w-6 text-neutral-900 dark:text-white" />
              </div>
              <H3 className="mb-3">UI/UX Design</H3>
              <P className="mt-0">Merancang antarmuka yang intuitif dan menarik menggunakan prinsip desain terkini, memastikan user experience yang luar biasa.</P>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-900/30">
        <div className="container max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <H2 className="border-none mb-2">Proyek Pilihan</H2>
              <P className="mt-0">Beberapa karya terbaik yang pernah saya bangun.</P>
            </div>
            <Link href="/portfolio" className="hidden sm:inline-flex items-center text-sm font-medium hover:underline underline-offset-4">
              Lihat semua <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <Card key={idx} className="flex flex-col h-full p-0 overflow-hidden group">
                <div className="h-48 sm:h-64 bg-neutral-200 dark:bg-neutral-800 w-full relative overflow-hidden">
                  {/* Placeholder for project image */}
                  <div className="absolute inset-0 flex items-center justify-center text-neutral-400 group-hover:scale-105 transition-transform duration-500">
                    <span className="font-mono text-sm">[Gambar Proyek: {project.title}]</span>
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <H3 className="mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </H3>
                  <P className="mt-0 flex-grow mb-6">{project.description}</P>
                  <div className="flex items-center gap-4 mt-auto">
                    <Button variant="outline" size="sm" className="rounded-full" asChild>
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <Github className="mr-2 h-4 w-4" /> Code
                      </a>
                    </Button>
                    <Button size="sm" className="rounded-full" asChild>
                      <a href={project.link} target="_blank" rel="noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 flex justify-center sm:hidden">
            <Button variant="ghost" asChild>
              <Link href="/portfolio">
                Lihat semua proyek <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 text-center container max-w-4xl mx-auto">
        <H2 className="text-4xl sm:text-5xl font-bold border-none mb-6">Punya Ide Proyek Menarik?</H2>
        <P className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
          Mari diskusikan bagaimana saya dapat membantu mewujudkan ide Anda menjadi produk digital yang nyata dan terukur.
        </P>
        <Link href="/contact">
          <Button size="lg" className="rounded-full px-10 h-14 text-lg">
            Mulai Diskusi <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
