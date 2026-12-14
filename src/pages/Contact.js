import { useState } from "react";
import Header from "../components/Header";
import Modal from "../components/Modal";
import { interestOptions } from "../data/ethiopiaData";

// starting values for the form, also used to clear it
const emptyForm = { name: "", email: "", interest: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  // one change handler for every input, using the input's name attribute
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // basic checks before "sending"
  const validate = () => {
    const newErrors = {};
    if (formData.name.trim() === "") newErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Please enter a valid email.";
    if (formData.interest === "") newErrors.interest = "Please pick a topic.";
    if (formData.message.trim().length < 10)
      newErrors.message = "Message should be at least 10 characters.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading
    const newErrors = validate();
    setErrors(newErrors);
    // only open the thank-you modal if there are no errors
    if (Object.keys(newErrors).length === 0) {
      setShowModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormData(emptyForm);
  };

  const inputClass =
    "w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-700";

  return (
    <>
      <Header
        title="Contact"
        subtitle="Questions, corrections or ideas for a new story? Send a message."
        backgroundPic="harar-jugol.jpg"
        fontFamily="'Playfair Display', serif"
      />

      <div className="max-w-6xl mx-auto p-4 grid gap-10 md:grid-cols-3 my-8">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="md:col-span-2 bg-white rounded-lg shadow p-6 space-y-4"
        >
          <div>
            <label htmlFor="name" className="block font-medium mb-1">Name</label>
            <input id="name" name="name" value={formData.name} onChange={handleChange} className={inputClass} />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block font-medium mb-1">Email</label>
            <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} className={inputClass} />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="interest" className="block font-medium mb-1">Topic</label>
            <select id="interest" name="interest" value={formData.interest} onChange={handleChange} className={inputClass}>
              <option value="">-- Pick one --</option>
              {interestOptions.map((option, index) => (
                <option key={index} value={option}>{option}</option>
              ))}
            </select>
            {errors.interest && <p className="text-red-600 text-sm mt-1">{errors.interest}</p>}
          </div>

          <div>
            <label htmlFor="message" className="block font-medium mb-1">Message</label>
            <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} className={inputClass}></textarea>
            {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message}</p>}
          </div>

          <button type="submit" className="bg-green-800 text-white px-6 py-2 rounded hover:bg-green-700">
            Send Message
          </button>
        </form>

        <aside className="bg-green-900 text-white rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-3">About this site</h2>
          <p>This form doesn't send anything, sorry :)</p>
        </aside>
      </div>

      <Modal show={showModal} onClose={handleCloseModal} title="Thank you!">
        <p className="text-gray-700">
          Thanks, {formData.name}. Your message about "{formData.interest}" was
          received. We'll reply to {formData.email}.
        </p>
      </Modal>
    </>
  );
};

export default Contact;