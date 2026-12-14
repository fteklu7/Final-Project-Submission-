import Header from "../components/Header";
import Accordion from "../components/Accordion";
import { timeline, faqItems } from "../data/ethiopiaData";

const About = () => {
  return (
    <>
      <Header
        title="A Short History"
        subtitle="From the kingdom of Aksum to the Battle of Adwa and beyond."
        backgroundPic="fasil-ghebbi.jpg"
        fontFamily="'Playfair Display', serif"
      />

      <div className="max-w-6xl mx-auto p-4 grid gap-10 md:grid-cols-3 my-8">
        {/* timeline takes 2/3 of the width on desktop, full width on mobile */}
        <section className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-6">Timeline</h2>
          <ol className="border-l-4 border-green-700 ml-3">
            {timeline.map((item, index) => (
              <li key={index} className="mb-6 ml-6 relative">
                <span className="absolute -left-9 top-1 w-4 h-4 rounded-full bg-yellow-400 border-2 border-green-700"></span>
                <p className="text-sm font-bold text-green-800">{item.year}</p>
                <p className="text-gray-700">{item.event}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6">Common Questions</h2>
          <div className="rounded-lg overflow-hidden shadow">
            {faqItems.map((item, index) => (
              <Accordion key={index} title={item.title} content={item.content} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
