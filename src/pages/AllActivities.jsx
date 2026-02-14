import React, { useEffect, useState } from "react";
import SectionWrapper from "../components/common/SectionWrapper";
import Card from "../components/common/Card";
import Loader from "../components/common/Loader";
import { getActivities } from "../services/api";
import { Calendar, MapPin, Clock } from "lucide-react";
import { formatDate } from "../utils/helpers";
import { useTranslation } from "react-i18next";

const AllActivities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getActivities();
        setActivities(data);
      } catch (error) {
        console.error("Failed to fetch activities:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <SectionWrapper className="pt-32 min-h-screen">
      <div className="text-center mb-12">
        <span className="text-brand-gold font-bold uppercase tracking-wider text-sm">
          {t("activities.section_subtitle")}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold font-serif text-brand-black dark:text-white mt-2">
          {t("pages.activities_title")}
        </h1>
        <div className="w-24 h-1 bg-brand-blue mx-auto mt-4 rounded-full"></div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              title={item.title}
              subtitle={item.category}
              link={`/kegiatan/${item.slug}`}
            >
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand-gold" />
                  <span>{formatDate(item.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  <span>{item.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-gold" />
                  <span>{item.location}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
};

export default AllActivities;
