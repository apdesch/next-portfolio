import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type FC, Suspense } from "react";
import AdminPageLoading from "@/components/admin/AdminPageLoading";
import deleteGalleryPhoto from "@/app/admin/(console)/gallery/deleteGalleryPhoto";
import updateGalleryPhoto from "@/app/admin/(console)/gallery/updateGalleryPhoto";
import GalleryPhotoForm from "@/components/admin/GalleryPhotoForm";
import getAdminGalleryPhoto from "@/db/admin/getAdminGalleryPhoto";
import getAdminHomepageSections from "@/db/admin/getAdminHomepageSections";

const EditGalleryPhotoContent: FC<
  PageProps<"/admin/gallery/[photoId]">
> = async ({ params }) => {
  const { photoId } = await params;
  const [photo, sections] = await Promise.all([
    getAdminGalleryPhoto(Number(photoId)),
    getAdminHomepageSections(),
  ]);
  if (!photo) notFound();
  const galleries = sections.filter((section) => section.kind === "gallery");
  const photoGallery = galleries.find(
    (gallery) => gallery.id === photo.sectionId,
  );

  return (
    <div className="mx-auto max-w-2xl p-6">
      <p className="m-0 text-sm opacity-70">
        <Link href="/admin/gallery" className="hover:underline">
          Gallery
        </Link>{" "}
        / {photoGallery?.title}
      </p>
      <h1 className="mt-1 mb-6 text-2xl font-semibold">Edit photo</h1>
      <GalleryPhotoForm
        photo={photo}
        galleries={galleries}
        savePhoto={updateGalleryPhoto.bind(null, photo.id)}
        deletePhoto={deleteGalleryPhoto.bind(null, photo.id)}
      />
    </div>
  );
};

// Its own Suspense boundary, so opening this page from anywhere in the admin shows the
// placeholder at once instead of waiting for its data (see AdminPageLoading.tsx).
const EditGalleryPhotoPage: FC<PageProps<"/admin/gallery/[photoId]">> = (
  props,
) => (
  <Suspense fallback={<AdminPageLoading />}>
    <EditGalleryPhotoContent {...props} />
  </Suspense>
);

export const metadata: Metadata = { title: "Edit photo" };

export default EditGalleryPhotoPage;
