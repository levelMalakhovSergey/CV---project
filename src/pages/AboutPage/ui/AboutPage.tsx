/* eslint-disable i18next/no-literal-string */
import { useTranslation } from 'react-i18next';
import { Page } from '@/widgets/Page';
import '../styles/AboutPage.scss';
import photo from '../images/photo_me.jpg';
import oldPaper from '../images/oldPaper3.jpg';
import StampImage from './StampImage';

interface NamedEntry {
    name: string;
    details: string;
}

interface SkillGroup {
    category: string;
    items: string;
}

interface JobEntry {
    title: string;
    summary?: string;
    bullets: string[];
}

const AboutPage = () => {
    const { t } = useTranslation('cv');

    // Lists live in public/locales/{lng}/cv.json; until the namespace is
    // loaded t() returns the key itself, so fall back to an empty list
    const list = <T,>(key: string): T[] => {
        const value = t(key, { returnObjects: true });
        return Array.isArray(value) ? (value as T[]) : [];
    };

    const languages = list<string>('languages');
    const education = list<NamedEntry>('education');
    const projects = list<NamedEntry>('projects');
    const skills = list<SkillGroup>('skills');
    const jobs = list<JobEntry>('jobs');

    return (
        <Page data-testid="AboutPage">
            <div className="dossier-background">
                <div
                    className="dossier-paper"
                    style={{ backgroundImage: `url(${oldPaper})` }}
                >
                    <header className="dossier-header">
                        <h1 className="classified-stamp">{t('title')}</h1>
                    </header>

                    <div className="dossier-main-content">
                        <div className="left-panel">
                            <div className="photo-container">
                                <StampImage
                                    src={photo}
                                    alt={t('photoAlt')}
                                    stampText={t('stamp')}
                                />
                            </div>
                            <section className="dossier-section">
                                <h2 className="section-title">
                                    {t('sections.contacts')}
                                </h2>
                                <p>
                                    <strong>{t('contacts.location')}</strong>{' '}
                                    {t('contacts.locationValue')}
                                </p>
                                <p>
                                    <strong>{t('contacts.phone')}</strong> +48
                                    795 547 225
                                </p>
                                <p>
                                    <strong>{t('contacts.email')}</strong>{' '}
                                    serzhmalakhov02@gmail.com
                                </p>
                                <p>
                                    <strong>{t('contacts.profile')}</strong>{' '}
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
                                    {t('sections.languages')}
                                </h2>
                                {languages.map((language) => (
                                    <p key={language}>{language}</p>
                                ))}
                            </section>

                            <section className="dossier-section">
                                <h2 className="section-title">
                                    {t('sections.education')}
                                </h2>
                                {education.map((item) => (
                                    <p key={item.name}>
                                        <strong>{item.name}</strong>{' '}
                                        {item.details}
                                    </p>
                                ))}
                            </section>

                            <section className="dossier-section">
                                <h2 className="section-title">
                                    {t('sections.projects')}
                                </h2>
                                {projects.map((item) => (
                                    <p key={item.name}>
                                        <strong>{item.name}</strong>{' '}
                                        {item.details}
                                    </p>
                                ))}
                            </section>
                        </div>

                        <div className="right-panel">
                            <section className="dossier-section subject-info">
                                <h2 className="section-title">
                                    {t('sections.subject')}
                                </h2>
                                <p>
                                    <strong>{t('subject.nameLabel')}</strong>{' '}
                                    {t('subject.name')}
                                </p>
                                <p>
                                    <strong>{t('subject.roleLabel')}</strong>{' '}
                                    {t('subject.role')}
                                </p>
                                <p>
                                    <strong>
                                        {t('subject.experienceLabel')}
                                    </strong>{' '}
                                    {t('subject.experience')}
                                </p>
                            </section>

                            <section className="dossier-section">
                                <h2 className="section-title">
                                    {t('sections.skills')}
                                </h2>
                                {skills.map((group) => (
                                    <p key={group.category}>
                                        <strong>{group.category}</strong>{' '}
                                        {group.items}
                                    </p>
                                ))}
                            </section>
                            <div className="job-history-section">
                                <section className="dossier-section">
                                    <h2 className="section-title">
                                        {t('sections.experience')}
                                    </h2>
                                    {jobs.map((job) => (
                                        <div
                                            className="job-entry"
                                            key={job.title}
                                        >
                                            <h3>{job.title}</h3>
                                            {job.summary && (
                                                <p>{job.summary}</p>
                                            )}
                                            <ul>
                                                {job.bullets.map((bullet) => (
                                                    <li key={bullet}>
                                                        {bullet}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </section>
                            </div>
                        </div>
                    </div>

                    <footer className="dossier-footer">
                        <p>{t('consent')}</p>
                    </footer>
                </div>
            </div>
        </Page>
    );
};

export default AboutPage;
