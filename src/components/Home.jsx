import React from "react";

const Home = () => {
  return (
    <div>
      <div className="m-3 flex flex-col items-center gap-3">
        <h1 className="font-serif text-3xl font-bold text-emerald-800">
          Kulandaiyesu
        </h1>
        <br />
        <h2 className="text- font-sans text-xl font-semibold">
          Frontend Developer | React Specialist
        </h2>
        <p className="w-2/4">
          Building dynamic user interfaces with <strong>React.js</strong> and
          <strong>Tailwind CSS</strong>. Backend experience with{" "}
          <strong>Python Django</strong>
          for fullstack solutions. Focused on creating fast, modern web
          experiences.
        </p>
      </div>
    </div>
  );
};

export default Home;
