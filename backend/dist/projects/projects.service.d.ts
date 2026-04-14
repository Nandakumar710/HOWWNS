export declare class ProjectsService {
    private readonly projects;
    findAll(): {
        id: string;
        title: string;
        description: string;
        techStack: string[];
    }[];
}
