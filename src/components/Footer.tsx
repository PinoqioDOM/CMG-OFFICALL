import { contact } from "../data/contact";

export default function Footer() {
  return (
    <footer className="bg-brand px-[6%] py-6 text-white">
      <h2 className="text-3xl font-bold">2012 წლიდან</h2>
      <p className="mt-2">
        თბილისი და ბათუმი ·{" "}
        <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a> ·{" "}
        <a href={contact.tel} className="underline">{contact.phone}</a>
      </p>
    </footer>
  );
}