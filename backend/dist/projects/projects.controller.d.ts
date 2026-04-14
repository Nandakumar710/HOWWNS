import { ProjectsService } from './projects.service';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    findAll(): {
        id: string;
        title: string;
        description: string;
        techStack: string[];
    }[];
}
