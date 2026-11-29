import { GlobalConfig } from '@n8n/config';
import { registry } from '@n8n/decorators';
import { Router, type Application, type Request, type Response } from 'express';

// Mounts every controller at /<endpoints.rest>/<basePath> (or <basePath> on the root), and each
// of its routes with router[method](path, handler), as n8n's ControllerRegistry does.
export function activate(app: Application, controllers: Record<string, unknown>[]) {
  const globalConfig = new GlobalConfig();
  for (const [target, metadata] of registry) {
    const basePath = metadata.registerOnRootPath
      ? metadata.basePath
      : `/${globalConfig.endpoints.rest}/${metadata.basePath}`;
    const prefix = basePath.replace(/\/+/g, '/').replace(/\/$/, '');
    const router = Router({ mergeParams: true });
    app.use(prefix, router);
    const controller = controllers.find((c) => c.constructor === target) as Record<
      string,
      (req: Request, res: Response) => unknown
    >;
    for (const route of metadata.routes.values()) {
      router[route.method](route.path, async (req: Request, res: Response) => {
        res.json({ data: await controller[route.handlerName](req, res) });
      });
    }
  }
}
