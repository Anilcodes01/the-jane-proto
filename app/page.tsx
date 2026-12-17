import type { CSSProperties } from "react";
import "./quote.css";
import WorkbookIntroduction from "./components/workbook-introduction";
import ScrollBook from "./components/book/scroll-book";

const quote = "You see, but you do not observe.";

export default function Home() {
  let letter = 0;
  return (
    <main className="quote-home"><section className="quote-entry">
      <figure className="opening-quote">
        <blockquote aria-label={quote}>
          <span aria-hidden="true" className="quote-text">
            {quote.split(" ").map((word, index) => (
              <span className="quote-word" key={index}>
                {Array.from(word).map((character, i) => (
                  <span className="quote-letter" key={i} style={{ "--letter": letter++ } as CSSProperties}>{character}</span>
                ))}
                {index < quote.split(" ").length - 1 ? "\u00a0" : ""}
              </span>
            ))}
          </span>
        </blockquote>
        <figcaption>
          <span className="quote-author">Sherlock Holmes</span>
          <cite>Arthur Conan Doyle · A Scandal in Bohemia</cite>
        </figcaption>
      </figure>
    </section>
    <WorkbookIntroduction/>
    <ScrollBook/></main>
  );
}
