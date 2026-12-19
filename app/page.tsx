import Landing from "@/components/landing/Landing";
import { getAllCompanions } from "@/lib/actions/companion.actions";

// The marketing landing page is the home page for everyone.
// The signed-in dashboard lives at /dashboard.
const Page = async () => {
  const libraryCompanions = await getAllCompanions({ limit: 12 }).catch(() => []);
  return <Landing companions={libraryCompanions ?? []} />;
};

export default Page;
