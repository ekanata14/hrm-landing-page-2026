import React, { useEffect, useState } from "react";
import SectionWrapper from "../common/SectionWrapper";
import Loader from "../common/Loader";
import { getTeam } from "../../services/api";
import { useTranslation } from "react-i18next";

const Team = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const data = await getTeam();
        setTeam(data);
      } catch (error) {
        console.error("Failed to fetch team:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  return (
    <SectionWrapper id="team" className="bg-white dark:bg-brand-dark">
      <div className="text-center mb-16">
        <span className="text-brand-gold font-bold uppercase tracking-wider text-sm">
          {t("team.section_subtitle")}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-black dark:text-white mt-2">
          {t("team.section_title")}
        </h2>
        <div className="w-24 h-1 bg-brand-blue mx-auto mt-4 rounded-full"></div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              key={member.id}
              className="group relative bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 text-center hover:shadow-xl transition-shadow duration-300 border border-transparent hover:border-brand-blue/20"
            >
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white dark:border-slate-700 shadow-lg group-hover:border-brand-gold transition-colors duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                {member.name}
              </h3>
              <p className="text-brand-blue dark:text-brand-gold font-medium text-sm uppercase tracking-wide">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
};

export default Team;
