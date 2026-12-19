import CompanionCard from "@/components/CompanionCard";
import CompanionsList from "@/components/CompanionsList";
import CTA from "@/components/CTA";
import HeroSection from "@/components/HeroSection";
import {
  getAllCompanions,
  getRecentSessions,
} from "@/lib/actions/companion.actions";
import { getSubjectColor } from "@/lib/utils";
import React from "react";

const Dashboard = async () => {
  // Fetch data with error handling - don't let DB errors crash the page
  let companions = [];
  let recentSessionsCompanions = [];

  try {
    companions = await getAllCompanions({ limit: 3 });
  } catch (error) {
    console.error("Failed to fetch companions:", error);
  }

  try {
    recentSessionsCompanions = await getRecentSessions(10);
  } catch (error) {
    console.error("Failed to fetch recent sessions:", error);
  }

  return (
    <main>
      <HeroSection companions={companions} />

      <h2 className="text-2xl font-semibold tracking-tight">Popular Companions</h2>
      <section className="home-section">
        {companions.length > 0 ? (
          companions.map((companion) => (
            <CompanionCard
              key={companion.id}
              {...companion}
              color={getSubjectColor(companion.subject)}
            />
          ))
        ) : (
          <p className="text-muted-foreground">No companions available yet.</p>
        )}
      </section>

      <section className="home-section">
        <CompanionsList
          title="Recent complete sessions"
          companions={recentSessionsCompanions}
          classNames="w-2/3 max-lg:w-full"
        />
        <CTA />
      </section>
    </main>
  );
};

export default Dashboard;
