import LegalPage from "@/components/legal/LegalPage";
import { PRIVACY, PRIVACY_PATH } from "@/lib/legal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Privacy Policy | Brikon Home Painting",
  "How Brikon Home Painting collects, uses, shares and protects your personal information, and the rights you have over it.",
  PRIVACY_PATH
);

export default function Page() {
  return <LegalPage doc={PRIVACY} />;
}
