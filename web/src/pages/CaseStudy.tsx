import { useParams } from "react-router";

export default function CaseStudy() {
  const { slug } = useParams();
  return <h1 className="text-4xl font-bold p-10">Case study: {slug}</h1>;
}
