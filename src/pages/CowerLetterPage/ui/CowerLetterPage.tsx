/* eslint-disable i18next/no-literal-string */
import { useTranslation } from 'react-i18next';
import { Page } from '@/widgets/Page';
import '../styles/CowerLetter.scss';

const CoverLetter = () => {
    const { t } = useTranslation('cover-letter');

    // Paragraphs live in public/locales/{lng}/cover-letter.json
    const paragraphsValue = t('paragraphs', { returnObjects: true });
    const paragraphs = Array.isArray(paragraphsValue)
        ? (paragraphsValue as string[])
        : [];

    return (
        <div className="cover-letter">
            <header className="cover-letter-header">
                <h1>{t('name')}</h1>
                <div className="contact-info">
                    <a href="tel:+48795547225">+48 795 547 225</a>
                    <span className="separator">|</span>
                    <a href="mailto:serzhmalakhov02@gmail.com">
                        serzhmalakhov02@gmail.com
                    </a>
                </div>
            </header>

            <main className="cover-letter-body">
                {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </main>

            <footer className="cover-letter-footer">
                <p>{t('closing')}</p>
                <p className="signature">{t('signature')}</p>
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
