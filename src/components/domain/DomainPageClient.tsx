"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { DomainConfig } from "@/data/domains";
import DomainStickyNav from "./DomainStickyNav";
import DomainHero from "./DomainHero";
import CourseOverview from "./CourseOverview";
import ProgressionRoadmap from "./ProgressionRoadmap";
import WhatYouWillBuild from "./WhatYouWillBuild";
import LearningOutcomes from "./LearningOutcomes";
import CurriculumAccordion from "./CurriculumAccordion";
import ToolsGrid from "./ToolsGrid";
import IndustryProjects from "./IndustryProjects";
import CareerPaths from "./CareerPaths";
import BrochurePreviewCard from "./BrochurePreviewCard";
import DomainEnquirySection from "./DomainEnquirySection";
import ExploreOtherDomains from "./ExploreOtherDomains";
import NextRecommendedDomain from "./NextRecommendedDomain";
import CurriculumFooter from "@/components/CurriculumFooter";

// Lazy load the PDF Viewer modal for optimal performance
const PdfViewerModal = dynamic(() => import("@/components/PdfViewerModal"), {
  ssr: false,
});

interface DomainPageClientProps {
  domain: DomainConfig;
}

export default function DomainPageClient({ domain }: DomainPageClientProps) {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  const handleOpenPdfModal = useCallback(() => {
    setIsPdfModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 selection:bg-primary-blue selection:text-white flex flex-col antialiased">
      {/* 1. Dedicated Sticky Curriculum Navigation (Top Bar) */}
      <DomainStickyNav
        domainTitle={domain.title}
        currentSlug={domain.slug}
        onPreviewBrochure={handleOpenPdfModal}
      />

      {/* Main Content Sections - Strictly aligned with requested page flow */}
      <main className="flex-1">
        {/* 2. Hero Section & Training Features */}
        <DomainHero
          domain={domain}
          onPreviewBrochure={handleOpenPdfModal}
        />

        {/* 3. Program Overview & Architectural Pillars */}
        <CourseOverview overview={domain.overview} domainTitle={domain.title} />

        {/* 4. Curriculum Progress Visual Pipeline (5 Phases) */}
        <ProgressionRoadmap roadmap={domain.progressionRoadmap} domainTitle={domain.title} />

        {/* 5. What You Will Build (Tangible Deliverables) */}
        <WhatYouWillBuild items={domain.whatYouWillBuild} domainTitle={domain.title} />

        {/* 6. Learning Outcomes with Verified Checks */}
        <LearningOutcomes outcomes={domain.learningOutcomes} domainTitle={domain.title} />

        {/* 7. Curriculum Roadmap & 5 Modules (Closed by default) */}
        <CurriculumAccordion modules={domain.curriculumModules} domainTitle={domain.title} />

        {/* 8. Enterprise Tools & Technologies Grid */}
        <ToolsGrid tools={domain.toolsAndTechnologies} domainTitle={domain.title} />

        {/* 9. Real-World Industry Projects */}
        <IndustryProjects projects={domain.industryProjects} domainTitle={domain.title} />

        {/* 10. Career Paths & Industry Demand */}
        <CareerPaths careerPaths={domain.careerPaths} domainTitle={domain.title} />

        {/* 11. Brochure Preview & Download Showcase */}
        <BrochurePreviewCard
          brochure={domain.brochure}
          domainTitle={domain.title}
          domainSlug={domain.slug}
          onPreviewBrochure={handleOpenPdfModal}
        />

        {/* 12. Explore Other Specialized Domains Grid (9 Logical Cards) */}
        <ExploreOtherDomains currentSlug={domain.slug} />

        {/* 13. Curated Next Recommended Domain Guide Path Card */}
        <NextRecommendedDomain currentSlug={domain.slug} />

        {/* 14. Pre-Populated Admissions & Enquiry Portal */}
        <DomainEnquirySection domainTitle={domain.title} domainSlug={domain.slug} />
      </main>

      {/* 15. Curriculum Specific Footer */}
      <CurriculumFooter
        onPreviewBrochure={handleOpenPdfModal}
        brochureDownloadPath={domain.brochure.downloadPath}
      />

      {/* 16. Lazy Loaded Interactive Dark PDF Viewer Modal */}
      {isPdfModalOpen && (
        <PdfViewerModal
          isOpen={isPdfModalOpen}
          onClose={() => setIsPdfModalOpen(false)}
          pdfUrl={domain.brochure.previewPath}
          downloadUrl={domain.brochure.downloadPath}
          title={domain.brochure.title}
          domainSlug={domain.slug}
        />
      )}
    </div>
  );
}
