// What each routing page shows: its form's id and name.
export async function pageProps(page: string) {
  return { props: { page, formId: "f1", formName: "Intake" } };
}
