import { projects } from "@/data/elements";
import { Redirect } from "@/components/Redirect";
export const dynamicParams = false;
export const generateStaticParams = () => [...projects.map((p) => ({ slug: p.slug })), { slug: "tools" }];
export default async function Old({ params }: { params: Promise<{ slug: string }> }) {
  return <Redirect to={`/work/${(await params).slug}/`} />;
}
