import { useState } from "react";
import ModalBox from "./ModalBox";
import { FaChevronLeft } from "react-icons/fa";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpen = () => {
    setIsModalOpen(true);
  };
  return (
    <section
      className={`w-full h-screen  ${
        isModalOpen ? "bg-black/20 backdrop-blur-sm opacity-80" : ""
      }`}
    >
      <div className="flex gap-2 items-center bg-cyan-300 py-3 text-gray-50">
        <FaChevronLeft />
        <h3>View Audience</h3>
      </div>
      <button onClick={handleOpen} className="border-gray-300">
        Save segment
      </button>
      {isModalOpen && (
        <div className="inset-0 absolute bg-gray-50 h-screen w-screen max-w-xl ml-auto">
          <ModalBox setIsModalOpen={setIsModalOpen} />
        </div>
      )}
    </section>
  );
};

export default Home;
