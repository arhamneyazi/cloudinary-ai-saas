import { SignUp } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function SignUpContent() {
  const { userId } = await auth();

  if (userId) {
    redirect("/home");
  }

  return <SignUp />;
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading sign up...</div>}>
      <SignUpContent />
    </Suspense>
  );
}
