import ProfilePage from "@/components/ProfilePage";
import { profile } from "@/content/profile";

export default function Home(): React.JSX.Element {
  return <ProfilePage profile={profile} />;
}
