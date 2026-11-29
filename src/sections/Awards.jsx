
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Crown,
  Medal,
  Globe2,
  Star,
  Award,
  Sparkles,
  ChevronDown,
} from "lucide-react";

import "./Awards.css";

const awards = [
  {
    year: 2025,
    title: "National Film Award",
    subtitle: "Best Actor in a Leading Role",
    movie: "Jawan",
    category: "National",
    icon: "national",
    featured: true,
  },
  {
    year: 2024,
    title: "IIFA Award",
    subtitle: "Best Actor in a Leading Role",
    movie: "Jawan",
    category: "Film",
    icon: "film",
  },
  {
    year: 2024,
    title: "Zee Cine Award",
    subtitle: "Best Actor",
    movie: "Jawan",
    category: "Film",
    icon: "film",
  },
  {
    year: 2018,
    title: "Crystal Award",
    subtitle: "World Economic Forum",
    movie: "Social & Humanitarian Contribution",
    category: "International",
    icon: "international",
    featured: true,
  },
  {
    year: 2015,
    title: "Honorary Doctorate",
    subtitle: "University of Edinburgh",
    movie: "Contribution to Culture",
    category: "Honorary",
    icon: "honorary",
  },
  {
    year: 2014,
    title: "Legion of Honour",
    subtitle: "Government of France",
    movie: "Chevalier de la Légion d'honneur",
    category: "International",
    icon: "international",
    featured: true,
  },
  {
    year: 2011,
    title: "Filmfare Award",
    subtitle: "Best Actor",
    movie: "My Name Is Khan",
    category: "Film",
    icon: "film",
  },
  {
    year: 2008,
    title: "Filmfare Award",
    subtitle: "Best Actor",
    movie: "Chak De! India",
    category: "Film",
    icon: "film",
  },
  {
    year: 2005,
    title: "Padma Shri",
    subtitle: "Government of India",
    movie: "Civilian Honour",
    category: "National",
    icon: "national",
    featured: true,
  },
  {
    year: 2005,
    title: "Filmfare Award",
    subtitle: "Best Actor",
    movie: "Swades",
    category: "Film",
    icon: "film",
  },
  {
    year: 2003,
    title: "Filmfare Award",
    subtitle: "Best Actor",
    movie: "Devdas",
    category: "Film",
    icon: "film",
  },
  {
    year: 2001,
    title: "Filmfare Critics Award",
    subtitle: "Best Actor",
    movie: "Mohabbatein",
    category: "Film",
    icon: "film",
  },
  {
    year: 1999,
    title: "Filmfare Award",
    subtitle: "Best Actor",
    movie: "Kuch Kuch Hota Hai",
    category: "Film",
    icon: "film",
  },
  {
    year: 1998,
    title: "Filmfare Award",
    subtitle: "Best Actor",
    movie: "Dil To Pagal Hai",
    category: "Film",
    icon: "film",
  },
  {
    year: 1996,
    title: "Filmfare Award",
    subtitle: "Best Actor",
    movie: "Dilwale Dulhania Le Jayenge",
    category: "Film",
    icon: "film",
  },
  {
    year: 1994,
    title: "Filmfare Award",
    subtitle: "Best Actor",
    movie: "Baazigar",
    category: "Film",
    icon: "film",
  },
  {
    year: 1993,
    title: "Filmfare Award",
    subtitle: "Best Male Debut",
    movie: "Deewana",
    category: "Film",
    icon: "film",
  },
  {
    year: 2007,
    title: "Ordre des Arts et des Lettres",
    subtitle: "Government of France",
    movie: "Arts & Culture",
    category: "International",
    icon: "international",
  },
  {
    year: 2012,
    title: "Chubb Fellowship",
    subtitle: "Yale University",
    movie: "International Recognition",
    category: "Honorary",
    icon: "honorary",
  },
  {
    year: 2019,
    title: "Honorary Doctorate",
    subtitle: "La Trobe University",
    movie: "Humanitarian Work & Entertainment",
    category: "Honorary",
    icon: "honorary",
  },
];

const categories = [
  "All",
  "Film",
  "National",
  "International",
  "Honorary",
];

const getAwardIcon = (type) => {
  switch (type) {
    case "national":
      return Medal;
    case "international":
      return Globe2;
    case "honorary":
      return Star;
    default:
      return Trophy;
  }
};

function Awards() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filteredAwards = useMemo(() => {
    const result =
      activeCategory === "All"
        ? awards
        : awards.filter(
            (award) => award.category === activeCategory
          );

    return [...result].sort((a, b) => b.year - a.year);
  }, [activeCategory]);

  const visibleAwards = showAll
    ? filteredAwards
    : filteredAwards.slice(0, 8);

  const categoryCount = (category) =>
    category === "All"
      ? awards.length
      : awards.filter((award) => award.category === category).length;

  return (
    <section className="awards" id="awards">
      <div className="awards-container">

        {/* HEADER */}
        <motion.div
          className="awards-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="awards-eyebrow">
            A LEGACY OF EXCELLENCE
          </span>

          <h2>
            Awards & <span>Achievements</span>
          </h2>

          <p>
            Beyond the screen. Beyond the spotlight.
            A journey celebrated across generations
            and around the world.
          </p>
        </motion.div>

        {/* FEATURED HONOURS */}
        <div className="awards-featured">

          {/* NATIONAL FILM AWARD */}
          <motion.div
            className="awards-feature-card awards-feature-primary awards-photo-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              className="awards-feature-photo"
              src="https://static.pib.gov.in/WriteReadData/Gallery/PhotoGallery/2025/Sep/H20250923192038.JPG"
              alt="Shah Rukh Khan at the National Film Award ceremony"
              loading="lazy"
              decoding="async"
            />

            <div className="awards-photo-overlay" />

            <div className="awards-feature-glow" />

            <div className="awards-photo-content">
              <div className="awards-feature-icon">
                <Trophy size={27} />
              </div>

              <span className="awards-feature-label">
                NATIONAL RECOGNITION
              </span>

              <h3>National Film Award</h3>

              <p>
                Best Actor in a Leading Role
              </p>

              <strong className="awards-feature-year">
                2025
              </strong>

              <span className="awards-feature-movie">
                JAWAN
              </span>
            </div>

            <span className="awards-image-credit">
              NATIONAL FILM AWARDS
            </span>

            <div className="awards-feature-watermark">
              01
            </div>
          </motion.div>

          {/* PADMA SHRI */}
          <motion.div
            className="awards-feature-card awards-photo-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <img
              className="awards-feature-photo"
              src="https://upload.wikimedia.org/wikipedia/commons/b/b4/The_renowned_actor_Shri_Shah_Rukh_Khan_receives_the_Padma_Shri_award_from_the_President_Dr._A.P.J._Abdul_Kalam_in_New_Delhi_on_March_28%2C_2005.jpg"
              alt="Shah Rukh Khan receiving Padma Shri from President APJ Abdul Kalam"
              loading="lazy"
              decoding="async"
            />

            <div className="awards-photo-overlay" />

            <div className="awards-photo-content">
              <div className="awards-feature-icon">
                <Crown size={25} />
              </div>

              <span className="awards-feature-label">
                INDIA'S CIVILIAN HONOUR
              </span>

              <h3>Padma Shri</h3>

              <p>
                One of India's highest civilian honours
              </p>

              <strong className="awards-feature-year">
                2005
              </strong>
            </div>

            <span className="awards-image-credit">
              PADMA SHRI · 2005
            </span>

            <div className="awards-feature-watermark">
              02
            </div>
          </motion.div>

          {/* LEGION OF HONOUR */}
          <motion.div
            className="awards-feature-card awards-photo-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.24 }}
          >
            <img
              className="awards-feature-photo"
              src="https://data1.ibtimes.co.in/en/full/526212/shah-rukh-khan.jpg"
              alt="Shah Rukh Khan honoured with France's Legion of Honour"
              loading="lazy"
              decoding="async"
            />

            <div className="awards-photo-overlay" />

            <div className="awards-photo-content">
              <div className="awards-feature-icon">
                <Globe2 size={25} />
              </div>

              <span className="awards-feature-label">
                GLOBAL RECOGNITION
              </span>

              <h3>Legion of Honour</h3>

              <p>
                France's prestigious national distinction
              </p>

              <strong className="awards-feature-year">
                2014
              </strong>
            </div>

            <span className="awards-image-credit">
              LEGION OF HONOUR · FRANCE
            </span>

            <div className="awards-feature-watermark">
              03
            </div>
          </motion.div>

        </div>

        {/* AWARDS FILTERS */}
        <div className="awards-toolbar">
          <div className="awards-toolbar-heading">
            <div>
              <span className="awards-toolbar-eyebrow">
                THE COLLECTION
              </span>

              <h3>Honours & Recognition</h3>
            </div>

            <span className="awards-total">
              {filteredAwards.length} HONOURS
            </span>
          </div>

          <div className="awards-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={`awards-filter ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(false);
                }}
              >
                {category}

                <span>
                  {categoryCount(category)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* AWARDS TIMELINE */}
        <div className="awards-list">
          {visibleAwards.map((award, index) => {
            const Icon = getAwardIcon(award.icon);

            return (
              <motion.article
                className={`award-item ${
                  award.featured ? "award-item-featured" : ""
                }`}
                key={`${award.year}-${award.title}-${award.movie}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.04, 0.25),
                }}
              >
                <div className="award-year">
                  {award.year}
                </div>

                <div className="award-marker">
                  <span />
                </div>

                <div className="award-content">
                  <div className="award-icon">
                    <Icon size={20} />
                  </div>

                  <div className="award-details">
                    <div className="award-title-row">
                      <h4>{award.title}</h4>

                      {award.featured && (
                        <span className="award-featured-badge">
                          <Sparkles size={11} />
                          HIGHLIGHT
                        </span>
                      )}
                    </div>

                    <p>{award.subtitle}</p>

                    <span className="award-movie">
                      {award.movie}
                    </span>
                  </div>

                  <span className="award-category">
                    {award.category}
                  </span>

                  <div className="award-arrow">
                    <ChevronDown size={18} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* SHOW MORE */}
        {filteredAwards.length > 8 && (
          <motion.button
            className="awards-show-more"
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll
              ? "Show Less"
              : "Explore All Achievements"}

            <ChevronDown
              size={17}
              className={showAll ? "rotate-chevron" : ""}
            />
          </motion.button>
        )}

        {/* FOOTER */}
        <div className="awards-footer">
          <div className="awards-footer-icon">
            <Award size={21} />
          </div>

          <p>
            A legacy that transcends cinema
            <span> — and continues to inspire millions.</span>
          </p>
        </div>

      </div>
    </section>
  );
}

export default Awards;
