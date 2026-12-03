import SettingsForm from "@/components/admin/SettingsForm";
import { getSmtpPublic } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function Settings() {
  const initial = await getSmtpPublic();
  return (
    <>
      <header className="adm-head">
        <div>
          <h1>Settings</h1>
          <p>Configure how enquiry notifications are delivered.</p>
        </div>
      </header>
      <SettingsForm initial={initial} />
    </>
  );
}
