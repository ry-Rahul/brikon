import LegalPage from "@/components/legal/LegalPage";
import { TERMS, TERMS_PATH } from "@/lib/legal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Terms & Conditions | Brikon Home Painting",
  "Terms for using the Brikon Home Painting website and booking our painting, waterproofing and wood finishing services in Noida and Delhi NCR.",
  TERMS_PATH
);

export default function Page() {
  return <LegalPage doc={TERMS} />;
}
