import fs from "node:fs";
import path from "node:path";
import { EVENT_CONFIG } from "@/constants/event";
import { InvitationExperience } from "@/components/InvitationExperience";

export default function HomePage() {
  const filename = EVENT_CONFIG.audio.filenames.find((name) =>
    fs.existsSync(path.join(process.cwd(), "public", "audio", name))
  );
  const audioSrc = filename
    ? `/audio/${filename}`
    : process.env.INVITATION_AUDIO_URL || null;

  return <InvitationExperience audioSrc={audioSrc} />;
}
