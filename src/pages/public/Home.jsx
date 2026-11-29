import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import useAsync from "../../hooks/useAsync";
import { noticeService } from "../../services/noticeService";
import { eventService } from "../../services/eventService";
import { galleryService } from "../../services/galleryService";
import { formatDate } from "../../utils/formatDate";
import { PATHS } from "../../routes/paths";
import SmartImage from "../../components/common/SmartImage";
import SectionHeading from "../../components/common/SectionHeading";
import LinkButton from "../../components/ui/LinkButton";
import { Loader, EmptyState, ErrorState } from "../../components/ui/StateViews";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

function AsyncBlock({ state, isEmpty, emptyMessage, children }) {
  if (state.loading) return <Loader />;
  if (state.error) return <ErrorState />;
  if (isEmpty) return <EmptyState message={emptyMessage} />;
  return children;
}

export default function Home() {
  const { settings } = useSettings();
  const { hero, welcome, academicWorld, cta } = settings.home;

  const notices = useAsync(() => noticeService.getAll(), []);
  const events = useAsync(() => eventService.getAll(), []);
  const gallery = useAsync(() => galleryService.getAll(), []);

  const homeNotices = (notices.data || [])
    .filter((n) => n.status === "Published" && n.showOnHome)
    .slice(0, 3);
  const homeEvents = (events.data || []).filter((e) => e.status === "Published").slice(0, 2);
  const homeGallery = (gallery.data || [])
    .filter((g) => g.status === "Published" && g.showOnHome)
    .slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-800 text-white">
        <div className={`${wrap} grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-16`}>
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400">
              <span className="h-0.5 w-6 bg-gold-500" aria-hidden="true" />
              {settings.shortName} - {settings.country}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{hero.heading}</h1>
            <p className="mt-4 max-w-xl text-sm text-white/80 sm:text-base">{hero.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton to={PATHS.admissions} variant="gold">Apply for Admission</LinkButton>
              <LinkButton to={PATHS.admissionInfo} variant="white">Admission Information</LinkButton>
            </div>
          </div>
          <SmartImage
            src={hero.image}
            alt="GAUS campus"
            fallbackText="CAMPUS IMAGE"
            className="h-56 w-full rounded-lg shadow-lg sm:h-72 lg:h-80"
          />
        </div>
      </section>

      {/* Important Notices */}
      <section className="bg-white py-10" id="important-notices">
        <div className={wrap}>
          <div className="rounded-lg border border-slate-200 p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="Notice Board" title="Important Notices" />
              <LinkButton to={PATHS.notices} className="self-start sm:self-auto">View All Notices</LinkButton>
            </div>
            <div className="mt-5">
              <AsyncBlock state={notices} isEmpty={homeNotices.length === 0} emptyMessage="No notices available.">
                <ul className="grid gap-4 md:grid-cols-3">
                  {homeNotices.map((n) => (
                    <li key={n.id} className="rounded-md border border-slate-200 bg-cream/50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold-500">
                        {n.category} <span className="text-slate-500">· {formatDate(n.publishDate)}</span>
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-brand-800">{n.title}</h3>
                      <Link
                        to={PATHS.notices}
                        className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                      >
                        Read more <ArrowRight className="h-4 w-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </AsyncBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="bg-white py-12">
        <div className={`${wrap} grid items-center gap-8 lg:grid-cols-2`}>
          <SmartImage
            src={welcome.image}
            alt="Students at GAUS"
            fallbackText="SCHOOL IMAGE"
            className="h-56 w-full rounded-lg sm:h-72 lg:h-80"
          />
          <div>
            <SectionHeading eyebrow="About the School" title={welcome.heading} />
            <p className="mt-3 text-sm text-slate-600 sm:text-base">{welcome.text}</p>
            <dl className="mt-6 grid grid-cols-3 gap-4">
              {welcome.stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-serif text-2xl font-bold text-brand-800">{s.value}</dd>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{s.label}</dt>
                </div>
              ))}
            </dl>
            <LinkButton to={PATHS.about} className="mt-6">Learn About Us</LinkButton>
          </div>
        </div>
      </section>

      {/* Academic World */}
      <section className="bg-brand-800 py-12">
        <div className={wrap}>
          <SectionHeading light eyebrow="Academics" title={academicWorld.heading} subtitle={academicWorld.text} />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {academicWorld.cards.map((c) => (
              <article key={c.title} className="rounded-lg bg-white p-5">
                <h3 className="text-lg font-bold text-brand-800">{c.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{c.text}</p>
                <Link
                  to={c.to}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                >
                  Explore <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream py-12" id="gallery">
        <div className={wrap}>
          <SectionHeading
            eyebrow="School Gallery"
            title="Moments That Make School Life"
            subtitle="A glimpse of learning, participation and shared moments at school."
          />
          <div className="mt-6">
            <AsyncBlock state={gallery} isEmpty={homeGallery.length === 0} emptyMessage="No gallery photos available.">
              <div className="grid gap-5 sm:grid-cols-2">
                {homeGallery.map((g) => (
                  <figure key={g.id}>
                    <SmartImage
                      src={g.image}
                      alt={g.caption}
                      fallbackText="PHOTO"
                      className="h-56 w-full rounded-lg sm:h-64"
                    />
                    <figcaption className="mt-2 text-xs font-semibold uppercase tracking-wider text-brand-700">
                      {g.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </AsyncBlock>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="bg-white py-12" id="events">
        <div className={wrap}>
          <SectionHeading eyebrow="What's Happening" title="Latest Events & Activities" />
          <div className="mt-6">
            <AsyncBlock state={events} isEmpty={homeEvents.length === 0} emptyMessage="No events available.">
              <div className="grid gap-5 sm:grid-cols-2">
                {homeEvents.map((e) => (
                  <article key={e.id} className="overflow-hidden rounded-lg border border-slate-200">
                    <SmartImage
                      src={e.image}
                      alt={e.title}
                      fallbackText="EVENT PHOTO"
                      className="h-48 w-full sm:h-56"
                    />
                    <div className="p-4">
                      <h3 className="text-base font-semibold text-brand-800">{e.title}</h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-500">
                        {formatDate(e.eventDate)}
                      </p>
                      <p className="mt-2 text-sm text-slate-600">{e.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </AsyncBlock>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-800 py-12">
        <div className={`${wrap} flex flex-col items-start justify-between gap-5 md:flex-row md:items-center`}>
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{cta.heading}</h2>
            <p className="mt-2 max-w-xl text-sm text-white/80">{cta.text}</p>
          </div>
          <LinkButton to={PATHS.admissions} variant="gold">Explore Admissions</LinkButton>
        </div>
      </section>
    </>
  );
}