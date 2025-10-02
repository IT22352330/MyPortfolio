import { content } from "@/public/content";

export default function Contact() {
  return (
    <section id="contact" className="max-w-3xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold mb-6">Contact</h2>
      <p>Email: <a href={`mailto:${content.contact.email}`} className="text-blue-500">{content.contact.email}</a></p>
      <p>Phone: {content.contact.phone}</p>
    </section>
  );
}