import SettingsForm from "@/components/admin/SettingsForm";
import { getSmtpPublic } from "@/lib/settings";
import { getAdminUsername } from "@/lib/admin";

export const dynamic = "force-dynamic";

export default async function Settings() {
  const initial = await getSmtpPublic();
  const username = await getAdminUsername();
  return (
    <>
      <header className="adm-head">
        <div>
          <h1>Settings</h1>
          <p>Configure how enquiry notifications are delivered.</p>
        </div>
      </header>
      <SettingsForm initial={initial} username={username} />
    </>
  );
}
