import { useState } from "react";
import Header from "../components/Header";
import Carousel from "../components/Carousel";
import Tooltip from "../components/Tooltip";
import StoryCard from "../components/StoryCard";
import Modal from "../components/Modal";
import { orthodoxTerms, orthodoxChurches, holyDays } from "../data/ethiopiaData";

const Orthodox = () => {
  // which holy day is open in the modal (null = modal closed)
  const [selectedDay, setSelectedDay] = useState(null);

  return (
    <>
      <Header
        title="Orthodox Heritage"
        subtitle="The Ethiopian Orthodox Tewahedo Church, from 4th-century Aksum to today."
        backgroundPic="lalibela-st-george.jpg"
        fontFamily="'Playfair Display', serif"
      />

      <div className="max-w-6xl mx-auto p-4">
        <section className="my-10 max-w-3xl mx-auto text-center">
          <p className="text-gray-700 text-lg">
            Christianity has been part of Ethiopian life for about 1,700 years.
            The church kept its own language, calendar, music and art, and its
            holidays are still some of the biggest events of the year.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {orthodoxTerms.map((item, index) => (
              <Tooltip key={index} content={item.meaning}>
                <span className="bg-green-100 text-green-900 px-3 py-1 rounded-full font-medium">
                  {item.term}
                </span>
              </Tooltip>
            ))}
          </div>
        </section>

        <section className="my-10">
          <h2 className="text-2xl font-semibold mb-4">Famous churches</h2>
          <Carousel items={orthodoxChurches} />
        </section>

        <section className="my-12">
          <h2 className="text-2xl font-semibold mb-6">Holy days</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {holyDays.map((day) => (
              <StoryCard key={day.id} story={day} onReadMore={setSelectedDay} />
            ))}
          </div>
        </section>
      </div>

      <Modal
        show={selectedDay !== null}
        onClose={() => setSelectedDay(null)}
        title={selectedDay ? selectedDay.title : ""}
      >
        {selectedDay &&
          selectedDay.body.map((paragraph, index) => (
            <p key={index} className="mb-3 text-gray-700">
              {paragraph}
            </p>
          ))}
      </Modal>
    </>
  );
};

export default Orthodox;