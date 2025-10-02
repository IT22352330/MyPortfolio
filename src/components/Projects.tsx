import { content } from "@/public/content";    

export default function Projects() {
  return (
    <section id="projects" className="max-w-4xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold mb-6">Projects</h2>
      <ul className="space-y-4">
        {content.projects.map((p, i) => (
          <li key={i} className="bg-gray-100 p-4 rounded-lg shadow">
            <h3 className="text-2xl font-semibold">{p.name}</h3>
            <p className="text-gray-600">{p.tech}</p>
            <a href={p.link} className="text-blue-500 underline">View</a>
          </li>
        ))}
      </ul>
    </section>
  );
}