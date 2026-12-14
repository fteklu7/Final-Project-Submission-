import { Link } from "react-router-dom";
import Header from "../components/Header";
import Tooltip from "../components/Tooltip";
import { highlights } from "../data/ethiopiaData";

const Home = () => {
  return (
    <>
      <Header
        title="Discover Ethiopia"
        subtitle="Ancient kingdoms, rock-hewn churches, the birthplace of coffee and a culture that is still very much alive."
        backgroundPic="mary-of-zion.jpg"
        fontFamily="'Playfair Display', serif"
      />

      <div className="max-w-6xl mx-auto p-4">
        <section className="my-10 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold mb-4">
            Three thousand years of history
          </h2>
          <p className="text-gray-700">
            Ethiopia is one of the oldest countries in the world. It was home to
            the Aksumite Kingdom, was one of the first places to adopt
            Christianity, and kept its independence during the scramble for
            Africa.
          </p>
        </section>

        <section className="my-12">
          <h2 className="text-2xl font-semibold mb-2">Culture at a glance</h2>
          <p className="text-gray-600 mb-6">
            Hover over the Amharic words to see what they mean.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow p-5 border-t-4 border-green-700"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <Tooltip content={item.meaning}>
                  <p className="text-xl text-yellow-700 my-2 underline decoration-dotted">
                    {item.term}
                  </p>
                </Tooltip>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-12 grid gap-6 md:grid-cols-2">
          <Link
            to="/orthodox"
            className="block bg-green-900 text-white rounded-lg p-6 hover:bg-green-800"
          >
            <h3 className="text-xl font-semibold mb-2">Orthodox Heritage &rarr;</h3>
            <p>
              How Christianity reached Aksum in the 4th century and shaped
              Ethiopia's churches, holidays and art.
            </p>
          </Link>
          <Link
            to="/stories"
            className="block bg-yellow-400 text-gray-900 rounded-lg p-6 hover:bg-yellow-300"
          >
            <h3 className="text-xl font-semibold mb-2">Cultural Stories &rarr;</h3>
            <p>
              The coffee ceremony, injera, Eskista and the handwoven habesha
              kemis.
            </p>
          </Link>
        </section>
      </div>
    </>
  );
};

export default Home;