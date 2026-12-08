/* eslint-disable i18next/no-literal-string */
import { Page } from '@/widgets/Page';
import '../styles/CowerLetter.scss';

const CoverLetter = () => {
    return (
        <div className="cover-letter">
            <header className="cover-letter-header">
                <h1>Serhii Malakhov</h1>
                <div className="contact-info">
                    <a href="tel:+48795547225">+48 795 547 225</a>
                    <span className="separator">|</span>
                    <a href="mailto:serzhmalakhov02@gmail.com">
                        serzhmalakhov02@gmail.com
                    </a>
                </div>
            </header>

            <main className="cover-letter-body">
                <p>
                    I am writing to express my strong interest in a Frontend
                    Developer position at your company. With 4+ years of
                    experience building production React, React Native, and
                    TypeScript applications across fintech, gaming, and
                    automation projects, I bring a proven track record of
                    owning projects end-to-end — from architecture through
                    testing and deployment.
                </p>
                <p>
                    At Superfund Technologies, I single-handedly architected
                    and built the admin website for a cryptocurrency trading
                    platform from scratch, implementing real-time market
                    data visualization and robust user management while
                    maintaining 90%+ test coverage with Cypress and
                    Playwright. I also contributed to the companion React
                    Native mobile app, adding real-time price alerts,
                    portfolio management, and biometric authentication. More
                    recently, at BGaming I owned the full lifecycle of
                    frontend development for live casino games, and at
                    PowerIt I combined frontend development with N8N
                    automation workflows that streamlined the team&apos;s
                    lead generation process.
                </p>
                <p>
                    Across freelance and agency projects, I have also
                    delivered client-facing websites end-to-end — scoping
                    requirements directly with clients and shipping polished,
                    production-ready sites with React, WordPress, and modern
                    tooling. This range gives me the flexibility to adapt
                    quickly to a team&apos;s stack while consistently
                    delivering clean, well-tested, and maintainable code.
                </p>
                <p>
                    I am eager to discuss how my skills can benefit your
                    team. Thank you for your consideration.
                </p>
            </main>

            <footer className="cover-letter-footer">
                <p>Sincerely,</p>
                <p className="signature">Serhii Malakhov</p>
            </footer>
        </div>
    );
};

const CowerLetterPage = () => {
    return (
        <Page data-testid="CowerLetterPage">
            <div className="app-container">
                <CoverLetter />
            </div>
        </Page>
    );
};

export default CowerLetterPage;
