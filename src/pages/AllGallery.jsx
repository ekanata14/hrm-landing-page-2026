import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionWrapper from "../components/common/SectionWrapper";
import Loader from "../components/common/Loader";
import { getAlbums } from "../services/api";
import { Image, Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";

const AllGallery = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAlbums();
        setAlbums(data);
      } catch (error) {
        console.error("Failed to fetch albums:", error);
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
          {t("gallery.section_subtitle")}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold font-serif text-brand-black dark:text-white mt-2">
          {t("pages.gallery_title")}
        </h1>
        <div className="w-24 h-1 bg-brand-blue mx-auto mt-4 rounded-full"></div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {albums.map((album) => (
            <Link
              key={album.id}
              to={`/galeri/${album.slug}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg cursor-pointer"
            >
              <img
                src={album.cover}
                alt={album.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-xl font-serif mb-1 group-hover:text-brand-gold transition-colors">
                  {album.title}
                </h3>
                <div className="flex items-center justify-between text-gray-300 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{album.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Image className="w-3.5 h-3.5" />
                    <span>
                      {t("gallery.photos_count", { count: album.count })}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
};

export default AllGallery;
