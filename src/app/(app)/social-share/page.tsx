import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import SocialShare from "./SocialShare";

async function ProtectedSocialShare() {
  await auth.protect();
  return <SocialShare />;
}

export default function SocialSharePage() {
  return (
    <Suspense fallback={<div>Loading Social Share...</div>}>
      <ProtectedSocialShare />
    </Suspense>
  );
}
