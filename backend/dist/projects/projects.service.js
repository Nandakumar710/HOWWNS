"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
let ProjectsService = class ProjectsService {
    projects = [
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
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)()
], ProjectsService);
//# sourceMappingURL=projects.service.js.map