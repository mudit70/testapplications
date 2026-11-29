# 67-ts-n8n-controllers

n8n's controller and REST-client shape, reduced, for veoagents #376.

- `packages/@n8n/decorators`: `@RestController(base)`, `@RootLevelController(base)` and
  `@Get/@Post/…(path)`, which only record metadata.
- `packages/@n8n/config`: `EndpointsConfig.rest`, the REST path segment (`rest`, or
  `N8N_ENDPOINT_REST`).
- `packages/cli`: the controllers, and `controller.registry.ts`, which mounts a RestController at
  `/<rest>/<base>` and a RootLevelController at `<base>`, each route with `router[method](path)`.
- `packages/frontend/@n8n/rest-api-client`: `makeRestApiRequest(context, method, endpoint)`, an
  axios request to `context.baseUrl` + endpoint.
- `packages/frontend/@n8n/stores`: Pinia setup stores whose actions call the client with the
  root store's `restApiContext` (its base set from the page at run time).
- `packages/frontend/editor-ui`: the sign-in and sign-up views.
