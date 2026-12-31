import ServiceCard from "./ServiceCard";

const services = [
  { title: "დასუფთავება", text: "საერთო სივრცეები, გენერალური და რემონტის შემდგომი დალაგება" },
  { title: "უსაფრთხოება", text: "კომპლექსის დაცვა და კონტროლი" },
  { title: "ტექნიკური მხარდაჭერა", text: "საყოფაცხოვრებო პრობლემის მოგვარება ერთი ზარით" },
  { title: "ლიფტები და აუზები", text: "მომსახურება და მოვლა" },
];

export default function Services() {
  return (
    <section className="border-2 border-white rounded px-[6%] py-18">
      <div className="rounded-xl  p-6 md:p-10">
        <h2 className="text-3xl font-bold">რას ვაკეთებთ</h2>
        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </ul>
      </div>
    </section>
  );
}