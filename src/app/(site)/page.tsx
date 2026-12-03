import type { Metadata } from "next";
import type { FC } from "react";
import PageContent from "@/components/PageContent";
import PersonStructuredData from "@/components/PersonStructuredData";
import PhotoGallery from "@/components/PhotoGallery";
import ProjectEntry from "@/components/ProjectEntry";
import VideoEmbed from "@/components/VideoEmbed";
import getGalleryPhotos from "@/db/getGalleryPhotos";
import getHomepageSections from "@/db/getHomepageSections";
import getProjects from "@/db/getProjects";
import getVideos from "@/db/getVideos";
import type { GalleryPhoto } from "@/db/tables/galleryPhotos";
import type { HomepageSection } from "@/db/tables/homepageSections";
import type { Project } from "@/db/tables/projects";
import type { Video } from "@/db/tables/videos";
import getPageMetadata from "@/lib/getPageMetadata";

type HomepageSectionContentProps = {
  section: HomepageSection;
  videos: Video[];
  projects: Project[];
  galleryPhotos: GalleryPhoto[];
};

// Projects arrive newest first and photos in position order; filtering keeps that order.
// An empty section shows nothing, so a new section stays hidden until it has content.
const HomepageSectionContent: FC<HomepageSectionContentProps> = ({
  section,
  videos,
  projects,
  galleryPhotos,
}) => {
  if (section.kind === "videos") {
    if (videos.length === 0) return null;
    return (
      <article>
        <h1 className="uppercase">{section.title}</h1>
        {videos.map((video) => (
          <VideoEmbed key={video.id} video={video} />
        ))}
      </article>
    );
  }

  if (section.kind === "projects") {
    const sectionProjects = projects.filter(
      (project) => project.sectionId === section.id,
    );
    if (sectionProjects.length === 0) return null;
    return (
      <article>
        <h1 className="uppercase">{section.title}</h1>
        {sectionProjects.map((project) => (
          <ProjectEntry key={project.id} project={project} />
        ))}
      </article>
    );
  }

  const sectionPhotos = galleryPhotos.filter(
    (photo) => photo.sectionId === section.id,
  );
  if (sectionPhotos.length === 0) return null;
  return (
    <article>
      <h1 className="uppercase">{section.title}</h1>
      <PhotoGallery photos={sectionPhotos} />
    </article>
  );
};

// Async Server Component: it awaits the cached queries before rendering.
const Home: FC = async () => {
  const [sections, videos, projects, galleryPhotos] = await Promise.all([
    getHomepageSections(),
    getVideos(),
    getProjects(),
    getGalleryPhotos(),
  ]);

  return (
    <PageContent>
      <PersonStructuredData />
      {sections.map((section) => (
        <HomepageSectionContent
          key={section.id}
          section={section}
          videos={videos}
          projects={projects}
          galleryPhotos={galleryPhotos}
        />
      ))}
    </PageContent>
  );
};

export const metadata: Metadata = getPageMetadata({
  pageName: null,
  description:
    "Portfolio of Adam Deschamp, frontend engineer in San Francisco: engineering work, videos and photography.",
  path: "/",
});

export default Home;
