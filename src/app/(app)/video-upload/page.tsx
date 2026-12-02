import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import VideoUpload from "./VideoUpload";

async function ProtectedVideoUpload() {
  await auth.protect();
  return <VideoUpload />;
}

export default function VideoUploadPage() {
  return (
    <Suspense fallback={<div>Loading Video Upload...</div>}>
      <ProtectedVideoUpload />
    </Suspense>
  );
}
