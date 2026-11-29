
import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Film, Trophy, Clock, Globe } from "lucide-react";
import "../styles/Stats.css";

const stats = [
  {
    value: 1992,
    suffix: "",
    label: "FILM DEBUT",
    description: "The journey began with Deewana",
    icon: Film,
  },
  {
    value: 8,
    suffix: "",
    label: "FILMFARE BEST ACTOR WINS",
    description: "An extraordinary award-winning legacy",
    icon: Trophy,
  },
  {
    value: 34,
    suffix: "+",
    label: "YEARS IN CINEMA",
    description: "A journey spanning generations",
    icon: Clock,
  },
  {
    value: 0,
    suffix: "",
    label: "GLOBAL ICON",
    description: "A name recognized around the world",
    icon: Globe,
    special: true,
  },
];

function Counter({ value, suffix }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    Math.round(latest)
  );

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [count, value]);

  return (
    <span>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="stats-section" id="stats">

      <div className="stats-heading">
        <span className="stats-eyebrow">
          THE NUMBERS BEHIND THE LEGEND
        </span>

        <h2>
          A LEGACY <span>BEYOND NUMBERS</span>
        </h2>

        <p>
          Three decades of cinema, countless memories
          and an extraordinary journey.
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              className="stat-card"
              key={stat.label}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
            >
              <div className="stat-icon">
                <Icon size={24} strokeWidth={1.5} />
              </div>

              <div className="stat-number">
                {stat.special ? (
                  <span>GLOBAL</span>
                ) : (
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                )}
              </div>

              <h3>{stat.label}</h3>
              <p>{stat.description}</p>
            </motion.div>
          );
        })}
      </div>

      <p className="stats-note">
        Film debut: Deewana (1992). Filmfare Best Actor wins: 8.
        Career duration calculated through 2026.
      </p>

    </section>
  );
}
