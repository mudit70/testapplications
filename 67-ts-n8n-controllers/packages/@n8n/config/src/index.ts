// A reduced copy of n8n's @n8n/config: the REST endpoint's path segment, 'rest' unless the
// environment says otherwise (N8N_ENDPOINT_REST).
const Env =
  (name: string): PropertyDecorator =>
  (target, key) => {
    const value = process.env[name];
    if (value !== undefined) Object.assign(target, { [key]: value });
  };

export class EndpointsConfig {
  /** Path segment for REST API endpoints. */
  @Env('N8N_ENDPOINT_REST')
  rest: string = 'rest';
}

export class GlobalConfig {
  endpoints = new EndpointsConfig();
}
