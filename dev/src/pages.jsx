import {
  EMAIL,
  HUBSPOT,
  LINKEDIN,
  PHONE_DISPLAY,
  PHONE_TEL,
  PLAIN_LINE,
  SPEAK_MAILTO,
  SUBHEAD,
  TAGLINE,
  TEICOR,
  X,
  aboutParagraphs,
  posts,
  topics,
  whoItems,
} from './content.js';
import { Actions, BioList, OutLink, Photo, SellingHeadline } from './chrome.jsx';

function AboutCopy() {
  return (
    <div className="prose prose-wide">
      {aboutParagraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function TopicList({ linked }) {
  return (
    <ol className="topic-list">
      {topics.map((topic, index) => (
        <li key={topic.id} id={linked ? undefined : topic.id}>
          <span className="topic-num" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="topic-title">
              {linked ? <a href={`/speaking#${topic.id}`}>{topic.title}</a> : topic.title}
            </h3>
            {linked ? null : <p className="topic-body">{topic.body}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

function PostCard({ post }) {
  return (
    <article className="post-card">
      <p className="source">Teicor</p>
      <h3>
        <OutLink href={post.href}>{post.title}</OutLink>
      </h3>
      <p className="dek">{post.dek}</p>
    </article>
  );
}

export function HomePage() {
  return (
    <>
      <section className="hero on-ink">
        <div className="hero-copy">
          <SellingHeadline />
          <p className="subhead">{SUBHEAD}</p>
          <p className="hero-body">
            I'm TJ Bredemeyer. I've led venture-backed consumer companies through raises, brand
            sales, and multi-company rollups. Now I run Teicor, an outsourced finance and accounting
            firm for CPG brands.
          </p>
          <Actions>
            <OutLink className="btn btn-primary" href={HUBSPOT}>
              Get in touch
            </OutLink>
            <a className="btn btn-line" href="/speaking">
              Book TJ to speak
            </a>
          </Actions>
        </div>
        <div className="hero-photo">
          <Photo id="hero" priority mark />
        </div>
      </section>

      <section className="section-pad" aria-labelledby="about-teaser-heading">
        <div className="wrap split">
          <Photo id="aboutTeaser" frame="frame-portrait" />
          <div className="stack-lg">
            <h2 id="about-teaser-heading" className="sr-only">
              About
            </h2>
            <AboutCopy />
            <p>
              <a className="text-link" href="/about">
                Read more about TJ
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="band on-ink">
        <div className="wrap section-pad">
          <h2 className="h2">Who I work with</h2>
          <p className="lead">I work with CPG founders who want to raise, scale, and exit.</p>
          <ul className="work-list">
            {whoItems.map((item, index) => (
              <li key={item}>
                <span className="topic-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="lead">
            I get in the weeds on cash, margin, and capital, and I build toward the exit from day
            one.
          </p>
          <Actions>
            <OutLink className="btn btn-primary" href={HUBSPOT}>
              Get in touch
            </OutLink>
          </Actions>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="speaking-teaser-heading">
        <div className="wrap">
          <h2 id="speaking-teaser-heading" className="h2">
            Book me to speak
          </h2>
          <p className="lead limit">
            I talk about cash, capital, and what it takes to run a brand like you're selling it. I
            am available for podcasts, panels, and commentary.
          </p>
          <TopicList linked />
          <Actions>
            <a className="btn btn-line" href="/speaking">
              See topics and bios
            </a>
          </Actions>
        </div>
      </section>

      <section className="section-pad rule-top" aria-labelledby="writing-teaser-heading">
        <div className="wrap">
          <h2 id="writing-teaser-heading" className="h2">
            Writing
          </h2>
          <p className="lead limit">
            I write about cash, margin, and capital for CPG founders. These pieces live on the
            Teicor blog.
          </p>
          <div className="post-grid">
            {posts.slice(0, 3).map((post) => (
              <PostCard key={post.href} post={post} />
            ))}
          </div>
          <p className="more">
            <a className="text-link" href="/writing">
              All writing
            </a>
          </p>
        </div>
      </section>

      <section className="band on-ink">
        <div className="wrap section-pad">
          <h2 className="h2 limit">If that's where you're headed, let's talk.</h2>
          <p className="lead">
            Founders can book time. Hosts and editors can get a bio, topics, and a one-sheet.
          </p>
          <Actions>
            <OutLink className="btn btn-primary" href={HUBSPOT}>
              Get in touch
            </OutLink>
            <a className="btn btn-line" href="/speaking">
              Book TJ to speak
            </a>
          </Actions>
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <section className="about-intro on-ink">
        <Photo id="aboutIntro" priority mark frame="frame-banner" />
        <div className="wrap intro-copy stack-lg">
          <SellingHeadline />
          <p className="plain-line">{PLAIN_LINE}</p>
          <p className="deck">I'm TJ Bredemeyer, founder and CEO of Teicor.</p>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="story-heading">
        <div className="wrap split split-story">
          <div>
            <h2 id="story-heading" className="sr-only">
              The story
            </h2>
            <AboutCopy />
          </div>
          <Photo id="aboutStory" frame="frame-portrait" />
        </div>
      </section>

      <BioList heading="Bio" />

      <section className="section-pad rule-top" aria-labelledby="teicor-heading">
        <div className="wrap stack-lg">
          <h2 id="teicor-heading" className="h2">
            Teicor
          </h2>
          <p className="lead limit">
            Teicor is the outsourced finance and accounting firm I run for CPG brands. We help
            founders raise, scale, and exit.
          </p>
          <Actions>
            <OutLink className="btn btn-line" href={TEICOR}>
              Visit teicor.com
            </OutLink>
          </Actions>
        </div>
      </section>

      <section className="band on-ink">
        <div className="wrap section-pad">
          <p className="statement">
            If you want to talk about your brand, or have me on a show or a stage, let's talk.
          </p>
          <Actions>
            <OutLink className="btn btn-primary" href={HUBSPOT}>
              Get in touch
            </OutLink>
            <a className="btn btn-line" href="/speaking">
              Book TJ to speak
            </a>
          </Actions>
        </div>
      </section>
    </>
  );
}

export function SpeakingPage() {
  return (
    <>
      <section className="hero on-ink">
        <div className="hero-copy">
          <h1 className="display display-page">Book TJ to speak</h1>
          <p className="kicker">{TAGLINE}</p>
          <p className="plain-line">{PLAIN_LINE}</p>
          <p className="hero-body">
            I am available for podcasts, panels, and commentary on cash, capital, and running a CPG
            brand toward an exit.
          </p>
          <Actions>
            <a className="btn btn-primary" href={SPEAK_MAILTO}>
              Ask me on
            </a>
            <OutLink className="btn btn-line" href={HUBSPOT}>
              Get in touch
            </OutLink>
          </Actions>
        </div>
        <div className="hero-photo">
          <Photo id="speaking" priority mark />
        </div>
      </section>

      <section className="section-pad" id="topics" aria-labelledby="topics-heading">
        <div className="wrap">
          <h2 id="topics-heading" className="h2">
            Topics
          </h2>
          <p className="lead limit">
            These are the subjects I take to a stage or a show. Each one can be a talk, a panel, or
            a conversation.
          </p>
          <TopicList />
        </div>
      </section>

      <BioList heading="Bios for hosts" />

      <section className="section-pad rule-top" aria-labelledby="onesheet-heading">
        <div className="wrap">
          <h2 id="onesheet-heading" className="h2">
            Speaker one-sheet
          </h2>
          <div className="notice stack">
            <p>
              The speaker one-sheet is in the works. A one-page PDF with the approved bio, these
              topics, a headshot, and contact.
            </p>
            <p>
              Until then, use the <a href="#bios">bios</a> on this page or email{' '}
              <a href={SPEAK_MAILTO}>{EMAIL}</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad rule-top" aria-labelledby="appearances-heading">
        <div className="wrap">
          <h2 id="appearances-heading" className="h2">
            Appearances
          </h2>
          <p className="empty">Talks, podcasts, and interviews will be listed here as they happen.</p>
        </div>
      </section>

      <section className="band on-ink" id="book">
        <div className="wrap section-pad stack-lg">
          <h2 className="h2">Have me on</h2>
          <p className="lead limit">
            If you are booking a podcast, a panel, or commentary on CPG finance, email me. I will
            send a bio, topics, and the one-sheet.
          </p>
          <p className="source">Email</p>
          <p>
            <a className="big-mail" href={SPEAK_MAILTO}>
              {EMAIL}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

export function WritingPage() {
  return (
    <>
      <section className="page-hero on-ink">
        <div className="wrap intro-copy stack-lg">
          <h1 className="display display-page">Writing</h1>
          <p className="kicker">{TAGLINE}</p>
          <p className="plain-line">{PLAIN_LINE}</p>
          <p className="hero-body">
            Essays and notes on cash, margin, and capital for CPG founders. Most of this writing is
            published on the Teicor blog. Bylines will be added here as they come out.
          </p>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="posts-heading">
        <div className="wrap">
          <h2 id="posts-heading" className="h2">
            Posts
          </h2>
          <div className="post-list">
            {posts.map((post) => (
              <article key={post.href} className="post-row">
                <p className="source">Teicor</p>
                <h3>
                  <OutLink href={post.href}>{post.title}</OutLink>
                </h3>
                <p className="dek">{post.dek}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad rule-top" aria-labelledby="bylines-heading">
        <div className="wrap">
          <h2 id="bylines-heading" className="h2">
            Bylines
          </h2>
          <p className="empty">Bylines will be listed here as they are published.</p>
        </div>
      </section>

      <section className="section-pad rule-top">
        <div className="wrap">
          <p className="lead limit">
            For a contributed piece or a quote on CPG finance, email me at{' '}
            <a href="mailto:tj@teicor.com">{EMAIL}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <section className="page-hero on-ink">
        <div className="wrap intro-copy stack">
          <h1 className="display display-page">Let's talk</h1>
          <p className="kicker">{TAGLINE}</p>
          <p className="plain-line">{PLAIN_LINE}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap two">
          <div className="stack-lg">
            <h2 className="h2">For founders</h2>
            <p className="lead">
              If you want help raising, scaling, or getting ready to exit, book time or visit
              Teicor.
            </p>
            <Actions>
              <OutLink className="btn btn-primary" href={HUBSPOT}>
                Get in touch
              </OutLink>
              <OutLink className="btn btn-line" href={TEICOR}>
                Visit teicor.com
              </OutLink>
            </Actions>
          </div>
          <div className="stack-lg">
            <h2 className="h2">For hosts and editors</h2>
            <p className="lead">
              For a podcast, a panel, or commentary, email me. I will send a bio, topics, and the
              speaker one-sheet.
            </p>
            <p>
              <a className="big-mail" href="mailto:tj@teicor.com">
                {EMAIL}
              </a>
            </p>
            <p>
              <a className="text-link" href="/speaking">
                Topics and bios
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad rule-top" aria-labelledby="direct-heading">
        <div className="wrap">
          <h2 id="direct-heading" className="h2">
            Direct
          </h2>
          <dl className="direct">
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:tj@teicor.com">{EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>Tel</dt>
              <dd>
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
              </dd>
            </div>
            <div>
              <dt>Cal</dt>
              <dd>
                <OutLink href={HUBSPOT}>Get in touch</OutLink>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <OutLink href={LINKEDIN}>linkedin.com/in/tjbredemeyer</OutLink>
              </dd>
            </div>
            <div>
              <dt>X</dt>
              <dd>
                <OutLink href={X}>@tjbredemeyer</OutLink>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <section className="section-pad">
      <div className="wrap stack-lg">
        <h1 className="display display-page">Page not found</h1>
        <p className="lead">This page is not on the site.</p>
        <p>
          <a className="text-link" href="/">
            Home
          </a>
        </p>
      </div>
    </section>
  );
}
