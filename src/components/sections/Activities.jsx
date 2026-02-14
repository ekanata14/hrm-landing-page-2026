import React, { useEffect, useState } from "react";
import SectionWrapper from "../common/SectionWrapper";
import Card from "../common/Card";
import Loader from "../common/Loader";
import { getActivities } from "../../services/api";
import { formatDate } from "../../utils/helpers";
import { Calendar, MapPin, Clock } from "lucide-react";
import Button from "../common/Button";
import { useTranslation } from "react-i18next";

const Activities = () => {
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
    <SectionWrapper id="activities" className="bg-white dark:bg-brand-dark">
      <div className="text-center mb-16">
        <span className="text-brand-gold font-bold uppercase tracking-wider text-sm">
          {t("activities.section_subtitle")}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-black dark:text-white mt-2">
          {t("activities.section_title")}
        </h2>
        <div className="w-24 h-1 bg-brand-blue mx-auto mt-4 rounded-full"></div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity) => (
            <Card
              key={activity.id}
              image={activity.image}
              title={activity.title}
              subtitle={activity.category}
              link={`/kegiatan/${activity.slug}`}
            >
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-brand-blue" />
                  <span>{formatDate(activity.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-brand-blue" />
                  <span>{activity.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-brand-blue" />
                  <span className="truncate">{activity.location}</span>
                </div>
              </div>
              <p className="text-sm line-clamp-3 mb-4">
                {activity.description}
              </p>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <Button variant="outline" to="/kegiatan">
          {t("activities.view_all")}
        </Button>
      </div>
    </SectionWrapper>
  );
};

export default Activities;
