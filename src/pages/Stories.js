import { useState } from "react";
import Header from "../components/Header";
import StoryCard from "../components/StoryCard";
import Modal from "../components/Modal";
import { stories } from "../data/ethiopiaData";

const Stories = () => {
  // which story is open in the modal (null means the modal is closed)
  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <>
      <Header
        title="Cultural Stories"
        subtitle="Coffee, food, music and textiles: the everyday traditions of Ethiopia."
        backgroundPic="coffee-ceremony.jpg"
        fontFamily="'Playfair Display', serif"
      />

      <div className="max-w-6xl mx-auto p-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-8">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} onReadMore={setSelectedStory} />
          ))}
        </div>
      </div>

      {/* the modal opens when a "Read more" button sets selectedStory */}
      <Modal
        show={selectedStory !== null}
        onClose={() => setSelectedStory(null)}
        title={selectedStory ? selectedStory.title : ""}
      >
        {selectedStory &&
          selectedStory.body.map((paragraph, index) => (
            <p key={index} className="mb-3 text-gray-700">
              {paragraph}
            </p>
          ))}
      </Modal>
    </>
  );
};

export default Stories;