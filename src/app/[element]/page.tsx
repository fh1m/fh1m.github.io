import { Redirect } from "@/components/Redirect";
export const dynamicParams = false;
export const generateStaticParams = () => ["air", "water", "earth", "fire"].map((element) => ({ element }));
export default function Old() { return <Redirect to="/work/" />; }
