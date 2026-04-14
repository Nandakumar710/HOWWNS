import { ContactService } from './contact.service';
export declare class ContactController {
    private readonly contactService;
    constructor(contactService: ContactService);
    submit(contactDto: any): {
        success: boolean;
        message: string;
    };
}
