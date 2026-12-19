import CompanionComponent from "@/components/CompanionComponent";
import { getCompanion } from "@/lib/actions/companion.actions";
import { getSubjectColor } from "@/lib/utils";
import { currentUser } from "@clerk/nextjs/server";
import { ArrowLeft, Clock, Sparkles, Volume2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

interface CompanionSessionPageProps {
  params: Promise<{ id: string }>;
}

const CompanionSession = async ({ params }: CompanionSessionPageProps) => {
  const { id } = await params;
  const companion = await getCompanion(id);
  const user = await currentUser();
  if (!companion) redirect("/companions");
  if (!user) redirect("/sign-in");

  const { name, subject, topic, duration, voice, style } = companion;

  return (
    <main className="ss-page">
      <Link href="/companions" className="ss-back">
        <ArrowLeft size={16} /> Back to library
      </Link>

      <article className="ss-header" style={{ "--subject": getSubjectColor(subject) ?? "#E7DBFF" } as React.CSSProperties}>
        <div className="ss-header-glow" aria-hidden="true" />
        <div className="ss-header-icon">
          <Image src={`/icons/${subject}.svg`} alt={subject} height={38} width={38} />
        </div>
        <div className="ss-header-text">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="ss-header-name">{String(name).trim()}</h1>
            <span className="ss-chip ss-chip-subject">{subject}</span>
          </div>
          <p className="ss-header-topic">{topic}</p>
        </div>
        <div className="ss-header-meta">
          <span className="ss-chip">
            <Clock size={14} /> {duration} min
          </span>
          {voice && (
            <span className="ss-chip capitalize">
              <Volume2 size={14} /> {voice} voice
            </span>
          )}
          {style && (
            <span className="ss-chip capitalize">
              <Sparkles size={14} /> {style}
            </span>
          )}
        </div>
      </article>

      <CompanionComponent
        {...companion}
        companionId={id}
        userName={user.firstName ?? user.username ?? "You"}
        userImage={user.imageUrl}
      />
    </main>
  );
};

export default CompanionSession;
