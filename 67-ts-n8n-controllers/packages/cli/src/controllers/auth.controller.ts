import { Get, Post, RestController, RootLevelController } from '@n8n/decorators';
import type { Request } from 'express';

// The default base path: the routes sit right under /rest.
@RestController()
export class AuthController {
  @Post('/login', { skipAuth: true })
  async login(req: Request) {
    return { email: req.body.emailOrLdapLoginId };
  }

  @Post('/logout')
  async logout() {
    return { loggedOut: true };
  }

  @Get('/login')
  async currentUser(req: Request) {
    return { cookie: req.headers.cookie ?? null };
  }
}

// Registered on the root path, without the /rest prefix.
@RootLevelController('/healthz')
export class HealthController {
  @Get('/')
  async health() {
    return { status: 'ok' };
  }
}
