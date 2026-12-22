import Image from "next/image";
import Link from "next/link";
import FocusToolsGrid from "@/components/FocusToolsGrid";
import JsonLd from "@/components/JsonLd";
import ManSection from "@/components/ManSection";
import ResearchToolsGrid from "@/components/ResearchToolsGrid";
import YouTubeEmbed from "@/components/YouTubeEmbed";

const synopsis = [
  {
    title: "Speaking",
    body: "I give talks and workshops about digital wellbeing and AI at universities, schools, and organisations.",
    href: "#speaking",
  },
  {
    title: "Research",
    body: "I have done a decade of research on why we get distracted on digital devices, and what to do about it.",
    href: "#research",
  },
  {
    title: "Digital tools",
    body: "I build apps and browser extensions that help people focus, do open and transparent research, and to have fun!",
    href: "#toolbox",
  },
];

const venues = [
  "BBC",
  "Google",
  "DR",
  "University of Cambridge",
  "University of Oxford",
  "Oxford Ideas Festival",
  "Indian Institute of Technology",
  "CPDP Brussels",
  "Folkeuniversitetet",
  "Abu Dhabi Mental Health Conference",
];

const featuredTalks = [
  {
    embed: "https://www.youtube.com/embed/QClOST9hIG4?start=502",
    title: "Attention, Freedom, Digital Addiction and Dating Apps",
    venue: "Barnes Philosophy Club, London · 2023",
    poster: "/images/talk-barnes-philosophy.jpg",
  },
];

const papers = [
  {
    tag: "CHI'24",
    award: true,
    title:
      "“I finally felt I had the tools to control these urges”: Empowering Students to Achieve Their Device Use Goals With the Reduce Digital Distraction Workshop",
    authors:
      "Ulrik Lyngs, Kai Lukoff, Petr Slovak, Michael Inzlicht, Maureen Freed, Hannah Andrews, Claudine Tinsman, Laura Csuka, Lize Alberts, Victoria Oldemburgo de Mello, Guido Makransky, Kasper Hornbæk, Max Van Kleek, Nigel Shadbolt",
    blurb:
      "Insights from Oxford students who used the workshop to reflect on device-use goals and apply digital focus tools.",
    href: "/publications/#i_finally_felt_i_had_the_tools_to_control_these_urges_empowering_students_to_achieve_their_device_use_goals_with_the_reduce_digital_distraction_workshop",
    embed: "https://youtube.com/embed/ffm6wXsDDa8",
  },
  {
    tag: "CHI'20",
    title:
      "“I Just Want to Hack Myself to Not Get Distracted”: Evaluating Design Interventions for Self-Control on Facebook",
    authors:
      "Ulrik Lyngs, Kai Lukoff, Petr Slovak, William Seymour, Helena Webb, Marina Jirotka, Jun Zhao, Max Van Kleek, Nigel Shadbolt",
    blurb:
      "Tested removing Facebook’s newsfeed versus adding goal reminders: both helped, with large and distinct effects.",
    href: "/publications/#evaluating_design_interventions_for_self_control_on_facebook",
    embed: "https://www.youtube.com/embed/zj9I-2gjths",
  },
  {
    tag: "CHI'19",
    award: true,
    title:
      "Self-Control in Cyberspace: Applying Dual Systems Theory to a Review of Digital Self-Control Tools",
    authors:
      "Ulrik Lyngs, Kai Lukoff, Petr Slovak, Reuben Binns, Adam Slack, Michael Inzlicht, Max Van Kleek, Nigel Shadbolt",
    blurb:
      "Reviewed design features in 367 apps and browser extensions, organised with a dual-systems model of self-control.",
    href: "/publications/#applying_dual_systems_theory_to_digital_self_control_tools",
    embed: "https://www.youtube.com/embed/kf-TwEo954s",
  },
];

const personalProjects = [
  {
    name: "Karaoke Collective Songbook",
    description:
      "The songbook framework I built for my live karaoke band — drunk-person-proof design for the gigging musician...",
    href: "https://songbook.karaokecollective.com",
    imageSrc: "/images/personal/songbook.png",
  },
  {
    name: "Lyngs quiz",
    description:
      "A quiz app that includes all the question formats I personally find most fun. I use it often for tailor-made quizzes with friends.",
    href: "https://quiz.ulriklyngs.com",
    githubHref: "https://github.com/ulyngs/lyngs-quiz",
    imageSrc: "/images/personal/quiz.png",
  },
  {
    name: "Solitaire",
    description:
      "An oldschool solitaire game that runs in the browser. I built it over xmas 2025 for my father after he changed computer and was missing his old game!",
    href: "https://solitaire.ulriklyngs.com",
    githubHref: "https://github.com/ulyngs/solitaire",
    imageSrc: "/images/personal/solitaire.png",
  },
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ulrik Lyngs",
  url: "https://ulriklyngs.com",
  image: "https://ulriklyngs.com/images/grad_headshot3.jpeg",
  email: "mailto:ulrik@digitalhabits.org",
  jobTitle: "Research Fellow",
  description:
    "Researcher and developer working on digital wellbeing, attention, and self-control. Co-founder of the Centre for Digital Habits.",
  affiliation: [
    { "@type": "Organization", name: "Centre for Digital Habits", url: "https://digitalhabits.org" },
    { "@type": "CollegeOrUniversity", name: "Linacre College, University of Oxford", url: "https://www.linacre.ox.ac.uk" },
  ],
  knowsAbout: [
    "Human-computer interaction",
    "Digital wellbeing",
    "Digital self-control",
    "Attention",
  ],
  sameAs: [
    "https://scholar.google.co.uk/citations?user=e8XDAzcAAAAJ&hl=en",
    "https://www.linkedin.com/in/ulrik-lyngs",
    "https://github.com/ulyngs",
  ],
};

export default function HomePage() {
  return (
    <div className="page pt-14 pb-24 md:pt-24">
      <JsonLd data={personSchema} />

      <div className="man-row">
        <div>
          <div className="man">
            <p className="font-semibold">Name</p>
            <div className="man-body">
              <h1>Ulrik Lyngs</h1>
              <p className="man-text">
                Research, tools, and talks for digital wellbeing
              </p>
            </div>
          </div>

          <ManSection label="Description" className="mt-12">
            <div className="man-text space-y-[1.65em]">
              <p>
                I am co-founder of the{" "}
                <a href="https://digitalhabits.org">Centre for Digital Habits</a>
                , where we help people redesign their digital life to serve their
                goals &amp; needs.
              </p>
              <p>
                I am also Research Fellow at{" "}
                <a href="https://www.linacre.ox.ac.uk">Linacre College</a>, and
                research representative on Denmark&apos;s Media Council for
                Children and Youth.
              </p>
              <p>
                Previously, I was a festival producer at{" "}
                <a href="https://howthelightgetsin.org">HowTheLightGetsIn</a>.
                When I don&apos;t think about digital distraction, I play
                various instruments in my{" "}
                <a href="https://karaokecollective.com">live karaoke band</a>.
              </p>
            </div>
          </ManSection>
        </div>

        <Image
          src="/images/grad_headshot3.jpeg"
          alt="Photo of Ulrik Lyngs"
          width={1116}
          height={1092}
          sizes="288px"
          loading="eager"
          fetchPriority="high"
          className="order-first w-40 lg:order-none lg:mt-1.5 lg:w-full"
        />
      </div>

      <ManSection label="Synopsis">
        <dl className="man-text space-y-4">
          {synopsis.map((item) => (
            <div key={item.href}>
              <dt>
                <Link href={item.href}>{item.title}</Link>
              </dt>
              <dd className="pl-[3ch]">{item.body}</dd>
            </div>
          ))}
        </dl>
      </ManSection>

      <ManSection id="speaking" label="Speaking">
        <div className="man-text">
          <h3>Talks & workshops on digital wellbeing and AI</h3>
          <p>
            I help individuals and organisations improve their relationship with
            digital devices, and build with AI, through talks and keynotes,
            workshops, and practical tool demos grounded in HCI research.
          </p>
        </div>

        {featuredTalks.map((talk) => (
          <figure key={talk.embed} className="man-row mt-10">
            <YouTubeEmbed
              embed={talk.embed}
              title={talk.title}
              poster={talk.poster}
            />
            <figcaption>
              <span className="block text-dim">Example talk</span>
              {talk.title}
              <span className="block text-dim">{talk.venue}</span>
            </figcaption>
          </figure>
        ))}

        <p className="man-text mt-10">
          I have spoken at {venues.join(", ")}, and{" "}
          <Link href="/cv/#dissemination">many others</Link>.
        </p>
      </ManSection>

      <ManSection id="research" label="Research">
        <div className="man-text">
          <h3>Designing to support digital self-control</h3>
          <p>
            Hundreds of apps and browser extensions promise to help us control
            our time and attention on digital devices. I&apos;ve studied this
            landscape since 2015 to figure out what good design looks like, and
            to test what actually works.
          </p>
        </div>

        <h3 className="mt-10">Selected papers</h3>
        <ul className="mt-4 space-y-10">
          {papers.map((paper) => (
            <li key={paper.title} className="man-row">
              <div className="man-text">
                <span className="text-dim">{paper.tag}</span>
                <p>
                  <Link href={paper.href}>{paper.title}</Link>
                </p>
                <p className="mt-2">{paper.blurb}</p>
                <p className="mt-2 text-dim">
                  {paper.authors.split("Ulrik Lyngs").map((part, i, parts) => (
                    <span key={i}>
                      {part}
                      {i < parts.length - 1 && (
                        <span className="text-ink">Ulrik Lyngs</span>
                      )}
                    </span>
                  ))}
                </p>
                {paper.award && (
                  <p className="mt-2 flex items-center gap-[1ch]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/ribbon_xs.png"
                      alt=""
                      width={50}
                      height={79}
                      className="h-5 w-auto"
                    />
                    Best paper honourable mention (top 5%)
                  </p>
                )}
              </div>
              <YouTubeEmbed embed={paper.embed} title={paper.title} />
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/publications/">All publications</Link>
        </p>
      </ManSection>

      <ManSection id="toolbox" label="Digital tools">
        <div className="man-text">
          <h3>Digital focus tools</h3>
          <p>
            With the{" "}
            <a href="https://digitalhabits.org" target="_blank" rel="noreferrer">
              Centre for Digital Habits
            </a>{" "}
            I build practical tools for making it easier to control your time
            and attention when using digital devices. Give them a try!
          </p>
        </div>
        <FocusToolsGrid />

        <h3 className="mt-16">Transparent & reproducible research</h3>
        <ResearchToolsGrid />

        <h3 className="mt-16">Personal</h3>
        <ul className="mt-6 space-y-10">
          {personalProjects.map((project) => (
            <li key={project.name} className="man-row">
              <div className="man-text">
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <p className="mt-2 flex flex-wrap gap-x-[2.5ch]">
                  <a href={project.href} target="_blank" rel="noreferrer">
                    Open
                  </a>
                  {project.githubHref && (
                    <a href={project.githubHref} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  )}
                </p>
              </div>
              <Image
                src={project.imageSrc}
                alt={`Screenshot of ${project.name}`}
                width={1280}
                height={800}
                sizes="(min-width: 1024px) 288px, 100vw"
                className="aspect-[16/10] w-full border border-line object-cover object-top"
              />
            </li>
          ))}
        </ul>
      </ManSection>
    </div>
  );
}
