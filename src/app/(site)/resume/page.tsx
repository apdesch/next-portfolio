import type { Metadata } from "next";
import type { FC, ReactNode } from "react";
import ContentCard from "@/components/ContentCard";
import PageContent from "@/components/PageContent";
import ResumePdfLink from "@/components/ResumePdfLink";
import resume, {
  type ResumeEducation,
  type ResumeEntry,
  type ResumeProject,
  type YearMonth,
} from "@/content/resume";
import getPageMetadata from "@/lib/getPageMetadata";

const monthYearFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const monthFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

const getYearMonthTimestamp = (yearMonth: YearMonth): number =>
  Date.UTC(yearMonth.year, yearMonth.month - 1);

const formatYearMonth = (yearMonth: YearMonth): string =>
  monthYearFormat.format(getYearMonthTimestamp(yearMonth));

const formatMonth = (yearMonth: YearMonth): string =>
  monthFormat.format(getYearMonthTimestamp(yearMonth));

const formatMachineYearMonth = (yearMonth: YearMonth): string =>
  `${yearMonth.year}-${String(yearMonth.month).padStart(2, "0")}`;

const formatUrlWithoutProtocol = (url: string): string =>
  url.replace(/^https?:\/\//, "");

type ResumeDateRangeProps = {
  startDate: YearMonth;
  endDate: YearMonth | null;
};

// A range within one year names the year once ("Apr – Oct 2017"), as the PDF does.
const ResumeDateRange: FC<ResumeDateRangeProps> = ({ startDate, endDate }) => {
  const isSameYear = endDate !== null && endDate.year === startDate.year;

  return (
    <span className="whitespace-nowrap tabular-nums">
      <time dateTime={formatMachineYearMonth(startDate)}>
        {isSameYear ? formatMonth(startDate) : formatYearMonth(startDate)}
      </time>
      {" – "}
      {endDate === null ? (
        "Present"
      ) : (
        <time dateTime={formatMachineYearMonth(endDate)}>
          {formatYearMonth(endDate)}
        </time>
      )}
    </span>
  );
};

type ResumeDetailRowProps = {
  details: ReactNode;
  dates: ReactNode;
};

const ResumeDetailRow: FC<ResumeDetailRowProps> = ({ details, dates }) => (
  <div className="flex flex-wrap justify-between gap-x-[1em]">
    <span>{details}</span>
    {dates}
  </div>
);

type ResumeTechnologiesProps = { technologies: readonly string[] };

const ResumeTechnologies: FC<ResumeTechnologiesProps> = ({ technologies }) => {
  if (technologies.length === 0) return null;

  return <p className="my-0">{technologies.join(" · ")}</p>;
};

type ResumeHighlightsProps = { highlights: readonly string[] };

const ResumeHighlights: FC<ResumeHighlightsProps> = ({ highlights }) => (
  <ul>
    {highlights.map((highlight) => (
      <li key={highlight}>{highlight}</li>
    ))}
  </ul>
);

type ResumeItemProps = {
  heading: ReactNode;
  children: ReactNode;
};

const ResumeItem: FC<ResumeItemProps> = ({ heading, children }) => (
  <section className="mb-(--section-gap) last:mb-0">
    <h3 className="text-[1.5em]">{heading}</h3>
    {children}
  </section>
);

type ResumeProjectItemProps = { project: ResumeProject };

const ResumeProjectItem: FC<ResumeProjectItemProps> = ({ project }) => (
  <ResumeItem heading={project.name}>
    <ResumeDetailRow
      details={
        <a href={project.url}>{formatUrlWithoutProtocol(project.url)}</a>
      }
      dates={
        <span className="whitespace-nowrap tabular-nums">
          <time dateTime={formatMachineYearMonth(project.releaseDate)}>
            {formatYearMonth(project.releaseDate)}
          </time>
        </span>
      }
    />
    <p className="my-0">{project.description}</p>
    <ResumeTechnologies technologies={project.technologies} />
    <ResumeHighlights highlights={project.highlights} />
  </ResumeItem>
);

type ResumeOrganizationProps = Pick<ResumeEntry, "organization" | "url">;

const ResumeOrganization: FC<ResumeOrganizationProps> = ({
  organization,
  url,
}) => (url === null ? organization : <a href={url}>{organization}</a>);

type ResumeEntryItemProps = { entry: ResumeEntry };

const ResumeEntryItem: FC<ResumeEntryItemProps> = ({ entry }) => (
  <ResumeItem
    heading={
      <ResumeOrganization organization={entry.organization} url={entry.url} />
    }
  >
    <ResumeDetailRow
      details={`${entry.role} · ${entry.location}`}
      dates={
        <ResumeDateRange startDate={entry.startDate} endDate={entry.endDate} />
      }
    />
    <ResumeTechnologies technologies={entry.technologies} />
    <ResumeHighlights highlights={entry.highlights} />
  </ResumeItem>
);

type ResumeEducationItemProps = { education: ResumeEducation };

const ResumeEducationItem: FC<ResumeEducationItemProps> = ({ education }) => (
  <ResumeItem heading={education.school}>
    <ResumeDetailRow
      details={education.degree}
      dates={
        <time
          className="tabular-nums"
          dateTime={String(education.graduationYear)}
        >
          {education.graduationYear}
        </time>
      }
    />
  </ResumeItem>
);

type ResumeGroupProps = {
  heading: string;
  children: ReactNode;
};

// 1.8em sits between the 2.4em page title and the 1.5em item names (hierarchy rule).
const ResumeGroup: FC<ResumeGroupProps> = ({ heading, children }) => (
  <section>
    <h2 className="mb-[0.5em] text-[1.8em] uppercase">{heading}</h2>
    {children}
  </section>
);

const ResumePage: FC = () => (
  <PageContent>
    <article>
      {/* The title's bottom margin moves to the row, so the link lines up with its text.
          1.2em here equals the title's own 0.5em at its 2.4em size. */}
      <div className="mb-[1.2em] flex flex-wrap items-baseline justify-between gap-x-[1em]">
        <h1 className="mb-0 uppercase">Resume</h1>
        {/* A small button, dark with light text. In dark mode it's frosted glass like the
            resume card below it; in light mode (where the card is invisible) it's solid. */}
        <ResumePdfLink
          label="View PDF"
          className="bg-primary-dark px-[0.9em] py-[0.3em] text-primary-light uppercase dark:bg-primary-dark/50 dark:backdrop-blur-2xl"
        />
      </div>
      <ContentCard className="flex flex-col gap-(--section-gap)">
        <ResumeGroup heading="Projects">
          {resume.projects.map((project) => (
            <ResumeProjectItem key={project.name} project={project} />
          ))}
        </ResumeGroup>
        <ResumeGroup heading="Engineering Experience">
          {resume.experience.map((entry) => (
            <ResumeEntryItem key={entry.organization} entry={entry} />
          ))}
        </ResumeGroup>
        <ResumeGroup heading="Video and Other Experience">
          {resume.otherExperience.map((entry) => (
            <ResumeEntryItem key={entry.organization} entry={entry} />
          ))}
        </ResumeGroup>
        <ResumeGroup heading="Education">
          {resume.education.map((education) => (
            <ResumeEducationItem key={education.school} education={education} />
          ))}
        </ResumeGroup>
        <ResumePdfLink
          label="View this resume as a PDF"
          className="self-end text-[1.2em] uppercase"
        />
      </ContentCard>
    </article>
  </PageContent>
);

export const metadata: Metadata = getPageMetadata({
  pageName: "Resume",
  description:
    "Resume of Adam Deschamp, frontend engineer: Remove Silence, plus frontend roles at Kapwing, Total Brain, Barn & Willow, Elation Health, Mya Systems and Hot Shot Media.",
  path: "/resume",
});

export default ResumePage;
