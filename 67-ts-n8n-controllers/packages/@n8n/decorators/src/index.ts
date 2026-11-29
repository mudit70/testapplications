// A reduced copy of n8n's @n8n/decorators: the decorators only record metadata, which the
// cli's controller registry mounts (see packages/cli/src/controller.registry.ts).

type Method = 'get' | 'post' | 'put' | 'patch' | 'delete';

export interface RouteMetadata {
  method: Method;
  path: string;
  handlerName: string;
}

export interface ControllerMetadata {
  basePath: string;
  registerOnRootPath: boolean;
  routes: Map<string, RouteMetadata>;
}

export const registry = new Map<Function, ControllerMetadata>();

const metadataOf = (target: Function): ControllerMetadata => {
  let m = registry.get(target);
  if (!m) {
    m = { basePath: '/', registerOnRootPath: false, routes: new Map() };
    registry.set(target, m);
  }
  return m;
};

export const RestController =
  (basePath: `/${string}` = '/'): ClassDecorator =>
  (target) => {
    const metadata = metadataOf(target);
    metadata.basePath = basePath;
    metadata.registerOnRootPath = false;
  };

export const RootLevelController =
  (basePath: `/${string}` = '/'): ClassDecorator =>
  (target) => {
    const metadata = metadataOf(target);
    metadata.basePath = basePath;
    metadata.registerOnRootPath = true;
  };

const RouteFactory =
  (method: Method) =>
  (path: `/${string}`, _options: { skipAuth?: boolean } = {}): MethodDecorator =>
  (target, handlerName) => {
    metadataOf(target.constructor).routes.set(String(handlerName), {
      method,
      path,
      handlerName: String(handlerName),
    });
  };

export const Get = RouteFactory('get');
export const Post = RouteFactory('post');
export const Patch = RouteFactory('patch');
export const Delete = RouteFactory('delete');
