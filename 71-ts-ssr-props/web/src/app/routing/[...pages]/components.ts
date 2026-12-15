export const routingComponents = {
  "form-edit": () => import("./FormEdit").then((mod) => mod.default),
  "route-builder": () => import("./RouteBuilder").then((mod) => mod.default),
};
