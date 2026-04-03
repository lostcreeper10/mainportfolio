import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  project: {
    title: string;
    category?: string;
    description: string;
    tags: string[];
    image: string;
    links: {
      demo: string;
      github: string;
    };
  };
};

export function ProjectCard({ project }: ProjectCardProps) {
  const tags = project.tags || [];
  
  const projectLink = project.links.demo !== "#" ? project.links.demo : project.links.github;

  return (
    <div className="group relative overflow-hidden rounded-3xl border bg-background p-3 transition-all hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
      <div className="relative aspect-video overflow-hidden rounded-2xl border bg-slate-100 shrink-0">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {project.category && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-background/90 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider border shadow-sm z-10">
            {project.category}
          </div>
        )}
      </div>

      <div className="p-5 space-y-4 flex flex-col flex-grow">
        <div className="space-y-2">
          <h3 className="font-bold text-xl text-slate-800 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto pt-4">
          {tags.map((tag) => (
            <span 
              key={tag} 
              className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600 border border-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="pt-4 mt-auto border-t border-slate-100">
          <Button className="w-full rounded-xl font-bold shadow-sm py-6 bg-slate-900 hover:bg-slate-800" asChild>
            <Link href={projectLink} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Visit Project
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}