import { auth } from "@clerk/nextjs/server";
import VideoUpload from "./VideoUpload";

export default async function VideoUploadPage() {
  await auth.protect();
  return <VideoUpload />;
}
