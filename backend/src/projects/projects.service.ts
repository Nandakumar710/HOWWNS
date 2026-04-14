import { Injectable } from '@nestjs/common';

@Injectable()
export class ProjectsService {
  private readonly projects = [
    {
      id: "1",
      title: "FinTech Dashboard",
      description: "A high-performance trading dashboard with real-time analytics.",
      techStack: ["React", "NestJS", "PostgreSQL", "WebSockets"]
    },
    {
      id: "2",
      title: "HealthApp API",
      description: "Decoupled HIPAA-compliant backend architecture.",
      techStack: ["NestJS", "Prisma", "AWS"]
    },
    {
      id: "3",
      title: "E-Commerce Experience",
      description: "A headless e-commerce store with sub-second page loads.",
      techStack: ["React", "GraphQL", "TailwindCSS"]
    }
  ];

  findAll() {
    return this.projects;
  }
}
