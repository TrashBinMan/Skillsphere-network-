import { useState } from "react";
import "./SearchPage.css";

export default function SearchPage() {
  const [zoekterm, setZoekterm] = useState("");
  const [activeFilter, setActiveFilter] = useState("");

  const filters = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "C#",
    "C++",
    "TypeScript",
  ];

  const zoekResultaten = filters.filter((filter) =>
    filter.toLowerCase().includes(zoekterm.toLowerCase()) &&
    (activeFilter === "" || activeFilter === filter)
  );

  return (
    <div className="searchPage">

      {/* Achtergrond-effect */}
      <div className="backgroundGlow glow1"></div>
      <div className="backgroundGlow glow2"></div>
      <div className="backgroundGlow glow3"></div>

      {/* Zoekbalk */}
      <div className="searchContainer">

        <input
          type="text"
          placeholder="Zoek een programmeertaal..."
          value={zoekterm}
          onChange={(e) => setZoekterm(e.target.value)}
          className="searchBar"
        />

      </div>

      <div className="mainContent">

        {/* Filters */}

        <aside className="filters">

          <h2>Filters</h2>

          {filters.map((filter) => (
            <label key={filter} className="filterItem">
              <input
                type="checkbox"
                checked={activeFilter === filter}
                onChange={() =>
                  setActiveFilter((prev) => (prev === filter ? "" : filter))
                }
              />
              {filter}
            </label>
          ))}

        </aside>

        {/* Zoekresultaten */}

        <section className="searchResults">

          <h2>Zoekresultaten</h2>

          {zoekterm === "" ? (

            <p>Typ iets in de zoekbalk.</p>

          ) : zoekResultaten.length > 0 ? (

            zoekResultaten.map((item) => (

              <div key={item} className="resultItem">

                {item}

              </div>

            ))

          ) : (

            <p>Geen resultaten gevonden.</p>

          )}

        </section>

      </div>

    </div>
  );
}