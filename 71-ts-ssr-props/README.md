# 71-ts-ssr-props

A Next.js app whose navigation targets come from props a page gets from `getServerSideProps`
(veoagents #322), in the shape of cal.com's routing forms:

- `src/app/routing/[...pages]/page.tsx`: a catch-all App Router page. It gets its props from
  `getData = withAppDirSsr(getServerSideProps)`, picks a component from a map of lazy imports
  (`components.ts`) by the first path segment, and renders `<Component {...props} />`.
- `src/lib/getServerSideProps.ts` returns `{ props: { appUrl: "/routing", ...result.props } }`.
- `FormEdit` navigates to `` `${appUrl}/forms` `` itself; `RouteBuilder` passes `{...props}` on
  to `FormActions`, which does.
- `src/pages/legacy.tsx`: a Pages Router page whose own `getServerSideProps` gives its `home`
  prop.
- `src/app/routing/forms/page.tsx`, a server component, fetches the forms (`GET /api/forms`, a
  route handler) as it renders.
