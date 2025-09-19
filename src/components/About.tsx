import { content } from "@/content";

export default function About() {
  return (
    <section id="about" className="max-w-3xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold mb-6">{content.about.title}</h2>
      <p className="text-gray-700 text-lg">{content.about.description}</p>
    </section>
  );
}