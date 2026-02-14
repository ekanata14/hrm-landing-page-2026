import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import SectionWrapper from "../components/common/SectionWrapper";
import Loader from "../components/common/Loader";
import { getAlbumBySlug } from "../services/api";
import NotFound from "./NotFound";
import { ArrowLeft, Calendar, Image as ImageIcon } from "lucide-react";
import Button from "../components/common/Button";
import { useTranslation } from "react-i18next";

const GalleryDetail = () => {
  const { slug } = useParams();
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchAlbum = async () => {
      try {
        const data = await getAlbumBySlug(slug);
        setAlbum(data);
      } catch (error) {
        console.error("Failed to fetch album:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAlbum();
  }, [slug]);

  if (loading)
    return (
      <div className="min-h-screen pt-32 flex justify-center">
        <Loader />
      </div>
    );
  if (!album) return <NotFound />;

  return (
    <SectionWrapper className="pt-32 min-h-screen">
      {/* Header */}
      <div className="mb-12">
        <Link
          to="/galeri"
          className="inline-flex items-center gap-2 text-brand-blue dark:text-brand-gold hover:underline mb-6 font-medium"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          {t("pages.gallery_back")}
        </Link>

        <h1 className="text-3xl md:text-5xl font-bold font-serif text-brand-black dark:text-white mb-4">
          {album.title}
        </h1>

        <div className="flex flex-wrap gap-6 text-gray-600 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-gold" />
            <span>{album.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-brand-gold" />
            <span>
              {t("gallery.photos_count", { count: album.images.length })}
            </span>
          </div>
        </div>
      </div>

      {/* Masonry-like Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {album.images.map((img) => (
          <div
            key={img.id}
            className="relative group rounded-xl overflow-hidden shadow-lg break-inside-avoid"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <p className="text-white font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                {img.alt}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          {t("pages.related_activities")}
        </p>
        <Button to="/kegiatan" variant="outline">
          {t("pages.check_schedule")}
        </Button>
      </div>
    </SectionWrapper>
  );
};

export default GalleryDetail;
