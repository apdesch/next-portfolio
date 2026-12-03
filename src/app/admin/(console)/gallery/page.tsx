import type { Metadata } from "next";
import Link from "next/link";
import { type FC, Suspense } from "react";
import AdminPageLoading from "@/components/admin/AdminPageLoading";
import deleteGalleryPhoto from "@/app/admin/(console)/gallery/deleteGalleryPhoto";
import moveGalleryPhoto from "@/app/admin/(console)/gallery/moveGalleryPhoto";
import uploadGalleryPhoto from "@/app/admin/(console)/gallery/uploadGalleryPhoto";
import GalleryPhotoGrid from "@/components/admin/GalleryPhotoGrid";
import HomepageSectionField from "@/components/admin/HomepageSectionField";
import MultiFileUploadForm from "@/components/admin/MultiFileUploadForm";
import getAdminGalleryPhotos from "@/db/admin/getAdminGalleryPhotos";
import getAdminHomepageSections from "@/db/admin/getAdminHomepageSections";

const AdminGalleryContent: FC = async () => {
  const [photos, sections] = await Promise.all([
    getAdminGalleryPhotos(),
    getAdminHomepageSections(),
  ]);
  const galleries = sections.filter((section) => section.kind === "gallery");

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6">
        <h1 className="m-0 text-2xl font-semibold">Gallery</h1>
        <p className="m-0 text-sm opacity-70">
          {photos.length} photos in {galleries.length} galleries, in home page
          order
        </p>
      </div>
      <MultiFileUploadForm
        label="Upload photos"
        accept="image/jpeg,image/png,image/webp,image/avif"
        hint="JPEG, PNG, WebP or AVIF, up to 4 MB each."
        uploadOne={uploadGalleryPhoto}
      >
        <HomepageSectionField
          sections={galleries}
          label="Gallery"
          placeholder="Choose a gallery"
          className="@xl:w-56"
        />
      </MultiFileUploadForm>
      {galleries.length === 0 && (
        <p className="mt-8 text-sm opacity-70">
          No galleries yet. Add one on the{" "}
          <Link href="/admin/homepage" className="underline">
            Homepage
          </Link>{" "}
          page.
        </p>
      )}
      {galleries.map((gallery) => {
        const galleryPhotos = photos.filter(
          (photo) => photo.sectionId === gallery.id,
        );
        return (
          <section key={gallery.id} className="mt-8">
            <h2 className="mt-0 mb-3 text-lg font-semibold">
              {gallery.title}{" "}
              <span className="text-sm font-normal opacity-60">
                ({galleryPhotos.length})
              </span>
            </h2>
            {galleryPhotos.length === 0 ? (
              <p className="m-0 text-sm opacity-70">
                No photos yet, so it&rsquo;s hidden on the home page.
              </p>
            ) : (
              <GalleryPhotoGrid
                photos={galleryPhotos}
                movePhoto={moveGalleryPhoto}
                deletePhoto={deleteGalleryPhoto}
              />
            )}
          </section>
        );
      })}
    </div>
  );
};

// Its own Suspense boundary, so opening this page from anywhere in the admin shows the
// placeholder at once instead of waiting for its data (see AdminPageLoading.tsx).
const AdminGalleryPage: FC = () => (
  <Suspense fallback={<AdminPageLoading />}>
    <AdminGalleryContent />
  </Suspense>
);

export const metadata: Metadata = { title: "Gallery" };

export default AdminGalleryPage;
