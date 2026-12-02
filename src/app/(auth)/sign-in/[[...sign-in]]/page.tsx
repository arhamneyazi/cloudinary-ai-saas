import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function SignInContent() {
  const { userId } = await auth();

  if (userId) {
    redirect("/home");
  }

  return <SignIn />;
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading sign in...</div>}>
      <SignInContent />
    </Suspense>
  );
}
