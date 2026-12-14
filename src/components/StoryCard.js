import React from "react";
import "../App.css";

// Card used on the Cultural Stories page and the Orthodox page.
// onReadMore is a function from the parent page, so the page decides what
// happens on click (it opens the Modal with this story).
const StoryCard = ({ story, onReadMore }) => {
  return (
    <div className="story-card">
      <div className="img-fallback">
        <img
          src={story.image}
          alt={story.title}
          className="w-full h-48 object-cover"
          onError={(e) => (e.target.style.visibility = "hidden")}
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs uppercase tracking-wide text-green-700 font-semibold">
          {story.category}
        </span>
        <h3 className="text-xl font-semibold mt-1 mb-2">{story.title}</h3>
        <p className="text-gray-600 flex-grow">{story.summary}</p>
        <button
          onClick={() => onReadMore(story)}
          className="mt-4 self-start bg-yellow-400 text-gray-900 font-medium px-4 py-2 rounded hover:bg-yellow-300"
        >
          Read more
        </button>
      </div>
    </div>
  );
};

export default StoryCard;
