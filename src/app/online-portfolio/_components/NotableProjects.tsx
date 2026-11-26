import HL from "../_shared-components/HL";
import SectionHeader from "../_shared-components/SectionHeader";

export default function NotableProjects() {
  return (
    <>
      <SectionHeader>Notable Projects</SectionHeader>
      <h3 className="flex justify-between w-full text-sm lg:text-lg font-semibold">
        <span className="w-2/3">Ultra DevLoop (Claude Code Skill), Personal Project</span>
        <span className="w-1/3 text-[12px] lg:text-lg text-end">Oct 2026 - Present</span>
      </h3>
      <p className="w-full">
        Custom <HL>Claude Code</HL> skill with a <HL>Python</HL> backend: hooks keep the agent building unattended until self-verification passes,
        hand off state across context resets and stop safely on machine limits.
      </p>
      <h3 className="flex justify-between w-full text-sm lg:text-lg font-semibold">
        <span className="w-2/3">Ref Sorter &amp; Focal Finder, Personal Project</span>
        <span className="w-1/3 text-[12px] lg:text-lg text-end">Nov 2026 - Present</span>
      </h3>
      <p className="w-full">
        <HL>macOS</HL> photography apps, AI-paired: Ref Sorter, a tool for quickly culling and arranging reference photos into mood boards, with tests
        and agent-driven UI screenshots; Focal Finder estimates lens and camera angle from one photo (Depth Pro, GeoCalib).
      </p>
      <h3 className="flex justify-between w-full text-sm lg:text-lg font-semibold">
        <span className="w-2/3">ESP32-S3 Smart Alarm Display, Personal Project</span>
        <span className="w-1/3 text-[12px] lg:text-lg text-end">Jul 2026 - Present</span>
      </h3>
      <p className="w-full">
        Used <HL>AI coding tools</HL> to cross from software into hardware: smart alarm display on <HL>ESP32-S3</HL> (C++) with over-the-air updates,
        debugging low-level crashes and documenting each in a postmortem.
      </p>
      <h3 className="flex justify-between w-full text-sm lg:text-lg font-semibold">
        <span className="w-2/3">
          <a target="_blank" href="https://github.com/tortrakul-won/rentspace-backend">
            <span className="underline">RentSpace</span>
            <sup className="ml-1">
              <img className="inline h-4" src="/svg/external-link.svg" alt="external link icon"></img>
            </sup>
          </a>
          , Personal Project
        </span>
        <span className="w-1/3 text-[12px] lg:text-lg text-end">May 2026 - Jun 2026</span>
      </h3>
      <p className="w-full">
        Space-rental marketplace: <HL>Go</HL> REST API and <HL>Vue 3</HL>{" "}
        <a className="underline" target="_blank" href="https://github.com/tortrakul-won/rentspace-frontend">
          frontend
        </a>{" "}
        with booking state machine, R2 uploads and Thai tax-invoice PDFs.
      </p>
      <h3 className="flex justify-between w-full text-sm lg:text-lg font-semibold">
        <span className="w-2/3">
          Open Education Platform, Saturday School <span className="text-xs ml-1">{"( appointed by BMA. )"}</span>
        </span>
        <span className="w-1/3 text-[12px] lg:text-lg text-end">Jun 2023 - Aug 2023</span>
      </h3>
      <p className="w-full">
        Full-stack platform matching schools with volunteer teachers: <HL>React</HL>, NestJS, <HL>Prisma</HL>.
      </p>
    </>
  );
}
