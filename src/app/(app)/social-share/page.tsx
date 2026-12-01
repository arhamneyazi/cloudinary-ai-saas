import { auth } from "@clerk/nextjs/server";
import SocialShare from "./SocialShare";

export default async function SocialSharePage() {
  await auth.protect();
  return <SocialShare />;
}
