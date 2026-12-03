import React from 'react';
import { getPage, normalizePath } from './content.js';
import { Footer, Header } from './chrome.jsx';
import { AboutPage, ContactPage, HomePage, NotFoundPage, SpeakingPage, WritingPage } from './pages.jsx';

const views = {
  '/': HomePage,
  '/about': AboutPage,
  '/speaking': SpeakingPage,
  '/writing': WritingPage,
  '/contact': ContactPage,
};

export function App({ url }) {
  const path = normalizePath(url);
  const page = getPage(path);
  const View = views[path] || NotFoundPage;

  React.useEffect(() => {
    document.title = page.title;
  }, [page.title]);

  return (
    <div data-app={path}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header path={path} />
      <main id="content">
        <View />
      </main>
      <Footer />
    </div>
  );
}
