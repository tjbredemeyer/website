import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';
import { getPage, renderHead } from './content.js';

export function render(url) {
  const page = getPage(url);
  const html = renderToString(<App url={page.path} />);
  return {
    html,
    title: page.title,
    head: renderHead(page),
  };
}
