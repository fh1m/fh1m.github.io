import { Media } from "../Media";
export default function Fig(props: { src: string; alt: string; caption?: string; credit?: string; wide?: boolean; plot?: boolean }) {
  return <Media {...props} />;
}
