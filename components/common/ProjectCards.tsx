import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  project: {
    slug: string; // Added slug for dynamic routing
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

  return (
    <div className="group relative overflow-hidden rounded-[2rem] border bg-card text-card-foreground p-3 transition-all hover:shadow-2xl hover:-translate-y-1 h-full flex flex-col">
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden rounded-[1.5rem] border bg-muted shrink-0">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {project.category && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-background/90 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider border shadow-sm z-10 text-foreground">
            {project.category}
          </div>
        )}
      </div>

      <div className="p-5 space-y-4 flex flex-col flex-grow">
        <div className="space-y-2">
          <h3 className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tags - Themed for Dark/Light Mode */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4">
          {tags.map((tag) => (
            <span 
              key={tag} 
              className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-[11px] font-medium text-secondary-foreground border border-border"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* Button - Links to your Dynamic Route [slug] */}
        <div className="pt-4 mt-auto border-t border-border">
          <Button className="w-full rounded-2xl font-bold shadow-sm py-6 bg-primary text-primary-foreground hover:opacity-90" asChild>
            <Link href={`/project/${project.slug}`}>
              <ExternalLink className="h-4 w-4 mr-2" />
              View Details
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}