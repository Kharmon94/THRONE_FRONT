import { Contact } from "../components/Contact";
import {
  CopySections,
  PageHeading,
  PublicPageShell,
  pageBody,
  pageH2,
  pageLink,
} from "../components/PublicPageParts";
import { APPOINTMENTS_AFTER, APPOINTMENTS_CONTACT_LINE, APPOINTMENTS_INTRO, APPOINTMENTS_META } from "../../config/publicPages";

export function AppointmentsPage() {
  return (
    <PublicPageShell wide>
      <PageHeading meta={APPOINTMENTS_META} intro={[APPOINTMENTS_INTRO]} />
      <div className="-mx-4">
        <Contact />
      </div>
      <p className="mt-6 max-w-3xl" style={pageBody}>{APPOINTMENTS_CONTACT_LINE}</p>
      <div className="max-w-3xl">
        <CopySections sections={APPOINTMENTS_AFTER} />
        <section aria-labelledby="appointments-ready-title" className="mt-14 p-6 sm:p-8 rounded-2xl" style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.22)" }}>
          <h2 id="appointments-ready-title" className="font-display" style={pageH2}>Ready to choose a time?</h2>
          <p className="mt-4" style={pageBody}>
            Return to the calendar above, or <a href="/services" style={pageLink}>browse all Throne Technology services</a> first.
          </p>
          <a href="#contact" className="brand-btn mt-5">Choose an appointment time</a>
        </section>
      </div>
    </PublicPageShell>
  );
}
