interface ServiceCardProps {
  title: string;
  text: string;
}

export default function ServiceCard({ title, text }: ServiceCardProps) {
  return (
    <li className="rounded-lg bg-white p-6 text-brand">
      <h3 className="mb-2 text-lg font-bold">{title}</h3>
      <p className="leading-relaxed">{text}</p>
    </li>
  );
}
