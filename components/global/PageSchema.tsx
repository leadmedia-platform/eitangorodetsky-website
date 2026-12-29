import SchemaOrg from "./SchemaOrg";
import { getPageSchema, type PageSchemaOptions } from "@/lib/structured-data";

/** The schema every page has: what the page is, its language, and where it sits in the site. */
export default function PageSchema(props: PageSchemaOptions) {
  return getPageSchema(props).map((data) => <SchemaOrg key={data["@type"]} data={data} />);
}
