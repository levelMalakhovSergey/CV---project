/* eslint-disable i18next/no-literal-string */
import { Page } from '@/widgets/Page';
import '../styles/AboutPage.scss';
import photo from '../images/photo_me.jpg';
import oldPaper from '../images/oldPaper3.jpg';
import StampImage from './StampImage';

const AboutPage = () => {
    return (
        <Page data-testid="AboutPage">
            <div className="dossier-background">
                <div
                    className="dossier-paper"
                    style={{ backgroundImage: `url(${oldPaper})` }}
                >
                    <header className="dossier-header">
                        <h1 className="classified-stamp">MOST WANTED</h1>
                    </header>

                    <div className="dossier-main-content">
                        <div className="left-panel">
                            <div className="photo-container">
                                <StampImage
                                    src={photo}
                                    alt="Serhii Malakhov"
                                />
                            </div>
                            <section className="dossier-section">
                                <h2 className="section-title">
                                    [ CONTACTS ]
                                </h2>
                                <p>
                                    <strong>Location:</strong> Krakow, Poland
                                    (CET/CEST)
                                </p>
                                <p>
                                    <strong>Phone:</strong> +48 795 547 225
                                </p>
                                <p>
                                    <strong>Email:</strong>{' '}
                                    serzhmalakhov02@gmail.com
                                </p>
                                <p>
                                    <strong>Profile:</strong>{' '}
                                    <a
                                        href="https://www.linkedin.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Linkedin
                                    </a>
                                </p>
                            </section>

                            <section className="dossier-section">
                                <h2 className="section-title">
                                    [ LANGUAGES ]
                                </h2>
                                <p>English - B2</p>
                                <p>Polish - B2</p>
                                <p>Ukrainian - Native</p>
                                <p>Russian - Fluent</p>
                            </section>

                            <section className="dossier-section">
                                <h2 className="section-title">
                                    [ EDUCATION ]
                                </h2>
                                <p>
                                    <strong>Advanced Frontend Course</strong>{' '}
                                    (08/2025 - 12/2025), Poland — Studied
                                    Redux, unit/integration/e2e/screenshot
                                    testing, i18n for multi-language support,
                                    and JSON Server; built the CV Project as
                                    the final work.
                                </p>
                                <p>
                                    <strong>
                                        Kharkiv Polytechnic Institute
                                    </strong>{' '}
                                    — Bachelor&apos;s Degree, Software
                                    Development (2017 - 2021), Kharkiv —
                                    Coursework: C++, C#, MySQL, JavaScript,
                                    TypeScript, PostgreSQL, Figma, OOP.
                                </p>
                                <p>
                                    <strong>A-Level Frontend Course</strong>{' '}
                                    (09/2020 - 02/2021), Kharkiv — Coursework:
                                    React, OOP, ASP.NET, Databases,
                                    JavaScript.
                                </p>
                            </section>

                            <section className="dossier-section">
                                <h2 className="section-title">
                                    [ PROJECTS ]
                                </h2>
                                <p>
                                    <strong>ingame.com.ua</strong> — large
                                    quest-room booking website (React,
                                    PostgreSQL, WordPress).
                                </p>
                                <p>
                                    <strong>nosaldesign.com</strong> —
                                    home-design ordering service (HTML, JS,
                                    CSS, WordPress).
                                </p>
                                <p>
                                    <strong>nika-patent.com.ua</strong> —
                                    patent-law firm site integrated with
                                    Ukraine&apos;s national patent database.
                                </p>
                                <p>
                                    <strong>jobadvice.agency</strong> — agency
                                    website (HTML, JS, CSS, WordPress).
                                </p>
                                <p>
                                    <strong>EL-Lugo</strong> — online store
                                    integrated with a worldwide
                                    shipping/delivery service.
                                </p>
                            </section>
                        </div>

                        <div className="right-panel">
                            <section className="dossier-section subject-info">
                                <h2 className="section-title">
                                    [ SUBJECT FILE: MALAKHOV, SERHII ]
                                </h2>
                                <p>
                                    <strong>Name:</strong> Serhii Malakhov
                                </p>
                                <p>
                                    <strong>Role:</strong> Frontend Developer
                                    — React / React Native / TypeScript
                                </p>
                                <p>
                                    <strong>Experience:</strong> 4+ years
                                    building production React, React Native,
                                    and TypeScript applications across
                                    fintech, gaming, and automation projects.
                                    Single-handedly architected and shipped a
                                    cryptocurrency trading platform&apos;s
                                    admin system from the ground up, and
                                    delivered live casino games and internal
                                    automation tooling. Comfortable owning a
                                    project end-to-end — architecture,
                                    testing (Cypress, Playwright), and
                                    deployment — within Agile,
                                    cross-functional teams. Available for
                                    remote or hybrid roles across European
                                    time zones.
                                </p>
                            </section>

                            <section className="dossier-section">
                                <h2 className="section-title">
                                    [ OVERVIEW &amp; CORE COMPETENCIES ]
                                </h2>
                                <ul>
                                    <li>
                                        Building production applications with
                                        React, React Native, Vue, and Next.js
                                        using TypeScript and JavaScript.
                                    </li>
                                    <li>
                                        Working with REST &amp; GraphQL APIs,
                                        Node.js, PostgreSQL, and backend
                                        languages (C#, C++, Java, Spring).
                                    </li>
                                    <li>
                                        Building N8N automation workflows for
                                        research, lead generation, and
                                        internal tooling.
                                    </li>
                                    <li>
                                        Maintaining code quality through
                                        automated testing with Cypress and
                                        Playwright (unit, integration, e2e).
                                    </li>
                                    <li>
                                        Owning projects end-to-end:
                                        architecture, technology stack, and
                                        deployment decisions.
                                    </li>
                                    <li>
                                        Working in Agile/Scrum environments
                                        and effective cross-functional
                                        collaboration.
                                    </li>
                                </ul>
                            </section>

                            <section className="dossier-section">
                                <h2 className="section-title">[ SKILLS ]</h2>
                                <p>
                                    React, React Native, Vue, Next.js,
                                    TypeScript, JavaScript, HTML5, CSS,
                                    Tailwind CSS, Redux / Redux Saga / Jotai,
                                    React Query, Node.js, PostgreSQL, C#, C++,
                                    Java, Spring, Git, Docker, Webpack, Vite,
                                    Figma, Jira, Confluence, Cypress,
                                    Playwright.
                                </p>
                            </section>
                            <div className="job-history-section">
                                <section className="dossier-section">
                                    <h2 className="section-title">
                                        [ WORK EXPERIENCE ]
                                    </h2>
                                    <div className="job-entry">
                                        <h3>
                                            Frontend Game Developer - BGaming,
                                            Remote (03/2026 - 06/2026)
                                        </h3>
                                        <ul>
                                            <li>
                                                Owned full-lifecycle frontend
                                                development for casino games,
                                                from pre-launch build through
                                                post-launch support, within
                                                Agile sprints.
                                            </li>
                                            <li>
                                                Monitored live games for
                                                stability issues and shipped
                                                fixes and feature updates for
                                                derivative products with
                                                minimal downtime.
                                            </li>
                                            <li>
                                                Coordinated with QA and game
                                                designers to resolve reported
                                                bugs and balance issues after
                                                release.
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="job-entry">
                                        <h3>
                                            Frontend / AI Developer, Manager
                                            Assistant - PowerIt, Krakow
                                            (08/2025 - 03/2026)
                                        </h3>
                                        <ul>
                                            <li>
                                                Built N8N automation workflows
                                                that automated client research
                                                and lead generation, cutting
                                                down manual prospecting work
                                                for the team.
                                            </li>
                                            <li>
                                                Developed and maintained
                                                client-facing websites using
                                                HTML, JavaScript/TypeScript,
                                                CSS, React, and WordPress.
                                            </li>
                                            <li>
                                                Queried and analyzed business
                                                data in Metabase and SQL to
                                                support reporting and
                                                decision-making.
                                            </li>
                                            <li>
                                                Contributed frontend work to
                                                the company&apos;s Vue-based
                                                web application.
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="job-entry">
                                        <h3>
                                            Frontend Developer - Freelance,
                                            Remote (03/2025 - 08/2025)
                                        </h3>
                                        <ul>
                                            <li>
                                                Designed and built client
                                                websites end-to-end using
                                                React, HTML, CSS, SASS, and
                                                WordPress, from requirements
                                                through launch.
                                            </li>
                                            <li>
                                                Worked directly with clients
                                                to scope requirements, then
                                                delivered and handed off
                                                finished sites.
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="job-entry">
                                        <h3>
                                            Frontend developer - Superfund
                                            Technologies, Krakow (04/2022 -
                                            02/2025)
                                        </h3>
                                        <p>
                                            Single-handedly architected and
                                            built a cryptocurrency trading
                                            platform&apos;s admin website from
                                            scratch, owning system design,
                                            technology stack, and deployment
                                            decisions end-to-end.
                                        </p>
                                        <ul>
                                            <li>
                                                Built the admin system&apos;s
                                                real-time market data
                                                visualization, trade
                                                monitoring, and user
                                                management tools, serving as
                                                the operational hub for
                                                monitoring trading activity,
                                                managing accounts, and
                                                overseeing platform security.
                                            </li>
                                            <li>
                                                Implemented Jotai for state
                                                management and maintained code
                                                quality with Cypress and
                                                Playwright, reaching 90%+ test
                                                coverage on critical
                                                components.
                                            </li>
                                            <li>
                                                Worked within an Agile team —
                                                daily stand-ups, sprint
                                                planning, retrospectives —
                                                managing feature branches and
                                                pull requests through Git.
                                            </li>
                                            <li>
                                                Contributed to the companion
                                                React Native mobile app,
                                                including real-time price
                                                alerts, portfolio management,
                                                secure authentication with
                                                biometric verification, and
                                                live order-book
                                                visualization.
                                            </li>
                                        </ul>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>

                    <footer className="dossier-footer">
                        <p>
                            I consent to the processing of my personal data
                            for recruitment purposes, as well as for future
                            recruitment, in accordance with Article 6(1)(a)
                            of the Regulation (EU) 2016/679 of the European
                            Parliament and of the Council of April 27, 2016 on
                            the protection of individuals with regard to the
                            processing of personal data and on the free
                            movement of such data and repealing Directive
                            95/46/EC (General Data Protection Regulation).
                        </p>
                    </footer>
                </div>
            </div>
        </Page>
    );
};

export default AboutPage;
