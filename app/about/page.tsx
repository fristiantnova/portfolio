import { H1, H2, H3, P } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import Image from "next/image";
import { aboutData } from "@/data/about";

export default function About() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      {/* 1. BIOGRAPHY SECTION */}
      <section className="mb-24">
        <H1 className="mb-8">Tentang Saya</H1>
        
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div className="md:col-span-1 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 aspect-square relative shadow-lg">
            {/* Foto profil placeholder */}
            <div className="absolute inset-0 flex items-center justify-center text-neutral-400">
              <span className="font-mono text-sm">[Foto Profil]</span>
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <P className="mt-0 text-lg">
              <span dangerouslySetInnerHTML={{ __html: aboutData.biography[0].replace('Fristiant Nova', '<strong>Fristiant Nova</strong>') }} />
            </P>
            {aboutData.biography.slice(1).map((para, idx) => (
              <P key={idx} className="mt-0">{para}</P>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EXPERIENCE TIMELINE */}
      <section className="mb-24 relative pl-4 md:pl-0">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
            <Briefcase className="h-6 w-6" />
          </div>
          <H2 className="border-none mb-0">Pengalaman Kerja</H2>
        </div>
        
        <div className="space-y-12">
          {aboutData.experiences.map((exp, idx) => (
            <div key={idx} className="relative md:grid md:grid-cols-4 md:gap-8">
              <div className="md:col-span-1 mb-4 md:mb-0 pt-1">
                <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                  <Calendar className="h-4 w-4" />
                  <span className="font-medium">{exp.period}</span>
                </div>
              </div>
              
              <Card className="md:col-span-3 hover:shadow-md transition-shadow">
                <H3 className="text-xl mb-1">{exp.role}</H3>
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-4 pb-4 border-b border-neutral-100 dark:border-neutral-800">
                  <span className="text-neutral-900 dark:text-neutral-200">{exp.company}</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {exp.location}
                  </div>
                </div>
                <P className="mt-0">{exp.description}</P>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* 3. EDUCATION */}
      <section>
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
            <GraduationCap className="h-6 w-6" />
          </div>
          <H2 className="border-none mb-0">Pendidikan & Sertifikasi</H2>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-6">
          {aboutData.educations.map((edu, idx) => (
             <Card key={idx} className="border-t-4 border-t-purple-500 dark:border-t-purple-500">
               <div className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                 {edu.period}
               </div>
               <H3 className="text-lg mb-1">{edu.degree}</H3>
               <div className="text-sm font-medium text-neutral-900 dark:text-neutral-200 mb-4">
                 {edu.institution}
               </div>
               <P className="mt-0 text-sm leading-relaxed">{edu.description}</P>
             </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
