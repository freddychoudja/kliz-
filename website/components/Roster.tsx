"use client";

import { useEffect, useState } from "react";
import { face, GOOD_FIRST, PEOPLE } from "@/lib/site";
import { Icon } from "./Icon";

type Fresh = { login: string; html_url: string; avatar_url: string };

/** The written list is the record; GitHub adds anyone newer when the page loads. */
export function Roster() {
  const [fresh, setFresh] = useState<Fresh[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/repos/freddychoudja/kliz-/contributors?per_page=100", {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : []))
      .then((people: (Fresh & { type: string })[]) => {
        const known = new Set(PEOPLE.map((person) => person.login.toLowerCase()));
        setFresh(people.filter((person) => person.type === "User" && !known.has(person.login.toLowerCase())));
      })
      .catch(() => {
        /* Offline or rate limited: the written list stands. */
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="section field-paper" id="contributors" aria-labelledby="thanks-title">
      <h2 className="title" id="thanks-title">
        Thank you.
      </h2>
      <p className="lede" data-reveal>
        Each person here made kliz better for everyone who installs it. This is what they carried.
      </p>

      <ul className="roster" id="roster" data-stagger>
        {PEOPLE.map((person) => (
          <li key={person.login}>
            <a className="who" href={`https://github.com/${person.login}`}>
              <img className="face" src={face(person.login)} alt="" width={72} height={72} loading="lazy" />
              <span>{person.login}</span>
            </a>
            <p>{person.did}</p>
          </li>
        ))}
        {fresh.map((person) => (
          <li key={person.login}>
            <a className="who" href={person.html_url}>
              <img className="face" src={`${person.avatar_url}&s=160`} alt="" width={72} height={72} loading="lazy" />
              <span>{person.login}</span>
            </a>
            <p>New since this page was written. Thank you.</p>
          </li>
        ))}
        <li className="you">
          <a className="who" href={GOOD_FIRST}>
            <span className="face face-empty" aria-hidden="true">
              <Icon name="heart" />
            </span>
            <span>Your name here</span>
          </a>
          <p>This place is open. Pick a good first issue and it is yours.</p>
        </li>
      </ul>
    </section>
  );
}
