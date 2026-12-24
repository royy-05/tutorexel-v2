import Image from "next/image";
import { type RegionCode } from "@/data/regions";
import { tutorsByRegion } from "@/data/tutors";
import "./MeetYourTutors.css";

export interface MeetYourTutorsProps {
  region: RegionCode;
}

export default function MeetYourTutors({ region }: MeetYourTutorsProps) {
  if (region === "in") return null;

  const tutors = (tutorsByRegion[region] || []).slice(0, 3);
  if (tutors.length === 0) {
    return null;
  }

  return (
    <section className="meet-tutors" aria-label="Meet your tutors">
      <div className="container">
        <div className="meet-tutors__header">
          <p className="meet-tutors__eyebrow">Our Educators</p>
          <h2 className="meet-tutors__title">Meet Your Tutors</h2>
        </div>
        <div className="meet-tutors__grid">
          {tutors.map((tutor) => (
            <article key={tutor.id} className="meet-tutors__card">
              {tutor.image && (
                <Image
                  src={tutor.image}
                  alt={tutor.name}
                  width={72}
                  height={72}
                  style={{ borderRadius: "50%", objectFit: "cover", marginBottom: 12 }}
                />
              )}
              <h3 className="meet-tutors__name">{tutor.name}</h3>
              <p className="meet-tutors__role">{tutor.role}</p>
              <p className="meet-tutors__subjects">{tutor.subjects}</p>
              <p className="meet-tutors__bio">{tutor.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
