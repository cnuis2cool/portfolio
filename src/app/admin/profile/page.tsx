import { requireAdmin } from "@/lib/dal";
import { ProfileForm } from "@/components/admin/ProfileForm";
import { allCountries, flagEmoji } from "@/lib/countries";
import { getProfile } from "@/lib/data";

export default async function AdminProfile() {
  await requireAdmin();
  const profile = await getProfile();
  const countries = allCountries().map((c) => ({ ...c, flag: flagEmoji(c.code) }));
  return <ProfileForm profile={profile} countries={countries} />;
}
