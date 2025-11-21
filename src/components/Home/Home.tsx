import { wedo } from "./wedo";

const Home = () => {
  return (
    <>
      <div className="p-3 text-center">
        <h3>
          Welcome to <span className="font-[Belamor]">Pure Velocity</span>
        </h3>
        <p>
          Sri Lanka’s first specialist Tesla service, diagnostics, and repair
          ecosystem — powered by cutting-edge tech, global expertise, and a team
          that eats, sleeps, and breathes EVs.
        </p>
        <p>
          From advanced diagnostics to high-voltage repairs, from software-level
          troubleshooting to general maintenance, Pure Velocity is where Tesla
          owners come when they want the job done right the first time.
        </p>

        <h4>We’re not just a workshop</h4>
        <p>
          We are Sri Lanka’s Tesla movement — built by enthusiasts, backed by
          international EV experts, and trusted by owners across the country.
        </p>

        <h5>What We Do?</h5>
        <ul>
          {wedo.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Home;
