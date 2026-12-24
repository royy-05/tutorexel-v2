import Testimonials from "@/components/home/Testimonials";
import PriceStrip from "@/components/shared/PriceStrip";
import HowLessonsWork from "@/components/shared/HowLessonsWork";
import MeetYourTutors from "@/components/shared/MeetYourTutors";
import { type RegionCode } from "@/data/regions";

export interface TemplateTrustBlocksProps {
  region: RegionCode;
  includeTestimonials?: boolean;
}

export default function TemplateTrustBlocks({
  region,
  includeTestimonials = true,
}: TemplateTrustBlocksProps) {
  if (region === "in") return null;

  return (
    <>
      <PriceStrip region={region} />
      <HowLessonsWork region={region} />
      <MeetYourTutors region={region} />
      {includeTestimonials && <Testimonials region={region} />}
    </>
  );
}
