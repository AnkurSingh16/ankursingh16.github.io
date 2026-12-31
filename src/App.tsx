import { useState } from "react";
import { site } from "./content/site";
import { TOPICS, type SiteContent, type Topic } from "./content/types";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Results from "./components/Results";
import Offers from "./components/Offers";
import Work from "./components/Work";
import Background from "./components/Background";
import Skills from "./components/Skills";
import Writing from "./components/Writing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ChatWidget } from "./vendor/chat-widget/index.js";
import "./vendor/chat-widget/widget.css";

interface AppProps {
  content?: SiteContent;
}

export default function App({ content = site }: AppProps) {
  const [topic, setTopic] = useState<Topic>(TOPICS[0]);
  const enabledOffers = content.offers.filter((offer) => offer.enabled);
  const hasNewsletter = Boolean(content.newsletter.subscribeUrl);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header
        name={content.name}
        showWork={enabledOffers.length > 0}
        showMake={content.work.length > 0}
      />
      <main id="main">
        <Hero
          headline={content.headline}
          intro={content.intro}
          photo={content.photo}
          location={content.location}
          showNewsletterLink={hasNewsletter}
        />
        {content.results && <Results results={content.results} />}
        {enabledOffers.length > 0 && (
          <Offers offers={enabledOffers} onSelectTopic={setTopic} />
        )}
        {content.work.length > 0 && <Work items={content.work} />}
        <Background
          career={content.career}
          roles={content.roles}
          education={content.education}
          quotes={content.quotes}
        />
        <Skills
          groups={content.skills}
          credentials={content.credentials}
          credlyUrl={content.links.credly}
        />
        <Writing
          newsletter={content.newsletter}
          articles={content.articles}
          mediumUrl={content.links.medium}
          linkedinUrl={content.links.linkedin}
        />
        <Contact
          links={content.links}
          formEndpoint={content.contactFormEndpoint}
          topic={topic}
          onTopicChange={setTopic}
        />
      </main>
      {import.meta.env.VITE_CHAT_API_URL !== undefined &&
        import.meta.env.VITE_CHAT_API_URL !== "" && (
          <ChatWidget
            apiUrl={import.meta.env.VITE_CHAT_API_URL}
            instanceId="portfolio"
            title="Ask about Ankur"
            contactEndpoint={content.contactFormEndpoint ?? undefined}
          />
        )}
      <Footer name={content.name} location={content.location} />
    </>
  );
}
