import Link from "next/link";
import { getRelatedSolutions } from "@/lib/relatedSolutions";

export function RelatedSolutions({ displayTitle }: { displayTitle: string }) {
  const solutions = getRelatedSolutions(displayTitle);
  if (solutions.length === 0) {
    return null;
  }

  return (
    <nav className="related-solutions" aria-labelledby="related-solutions-title">
      <h2 id="related-solutions-title">Related AWT solutions</h2>
      <ul>
        {solutions.map((solution) => (
          <li key={solution.href}>
            <Link href={solution.href}>{solution.title}</Link>
            <p>{solution.summary}</p>
          </li>
        ))}
      </ul>
    </nav>
  );
}
