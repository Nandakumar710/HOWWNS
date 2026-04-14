import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  submit(contactDto: any) {
    this.logger.log(`New contact submission from ${contactDto.name} (${contactDto.email}): ${contactDto.message}`);
    return { success: true, message: 'Message received.' };
  }
}
