import { Post, RestController } from '@n8n/decorators';
import type { Request } from 'express';

@RestController('/invitations')
export class InvitationController {
  /** Send email invite(s) to one or multiple users. */
  @Post('/')
  async inviteUser(req: Request) {
    return { invited: req.body.length };
  }

  /** Fill out user shell with first name, last name, and password. */
  @Post('/:id/accept', { skipAuth: true })
  async acceptInvitation(req: Request) {
    return { id: req.params.id };
  }
}
