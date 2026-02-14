import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionWrapper from "../common/SectionWrapper";
import Loader from "../common/Loader";
import { getAlbums } from "../../services/api";
import { useTranslation } from "react-i18next";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAlbums();
        setImages(data);
      } catch (error) {
        console.error("Failed to fetch gallery:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <SectionWrapper
      id="gallery"
      className="bg-slate-50 dark:bg-slate-900"
      containerClass="text-center"
    >
      <div className="mb-16">
        <span className="text-brand-gold font-bold uppercase tracking-wider text-sm">
          {t("gallery.section_subtitle")}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-black dark:text-white mt-2">
          {t("gallery.section_title")}
        </h2>
        <div className="w-24 h-1 bg-brand-blue mx-auto mt-4 rounded-full"></div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.slice(0, 3).map((album) => (
            <Link
              key={album.id}
              to={`/galeri/${album.slug}`}
              className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer block aspect-[4/3]"
            >
              <img
                src={album.cover}
                alt={album.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-brand-gold font-bold text-xs uppercase tracking-wider block mb-1">
                    {album.date}
                  </span>
                  <p className="font-medium text-lg">{album.title}</p>
                  <p className="text-sm text-gray-300 mt-2">
                    {t("gallery.photos_count", { count: album.count })}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-12">
        <Link
          to="/galeri"
          className="inline-block px-8 py-3 rounded-full border border-brand-blue text-brand-blue dark:border-white dark:text-white hover:bg-brand-blue hover:text-white dark:hover:bg-white dark:hover:text-brand-black transition-colors font-medium"
        >
          {t("gallery.view_all")}
        </Link>
      </div>
    </SectionWrapper>
  );
};

export default Gallery;
