import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Page } from '@/widgets/Page';
import { getRouteAbout, getRouteCowerLetter } from '@/shared/const/router';

const MainPage = () => {
    const { t } = useTranslation();

    return (
        <Page data-testid="MainPage">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <h1>{t('Главная страница')}</h1>
                <p>{t('Описание сайта')}</p>
                <p>
                    {t('Войдите, чтобы увидеть закрытые страницы')}{' '}
                    <span style={{ fontWeight: 'bold' }}>
                        {t('Тестовый логин и пароль')}
                    </span>
                </p>
                <p>{t('Описание базы данных')}</p>
                <p>{t('Описание оптимизации')}</p>
                <p>
                    {t('Моё резюме — на странице')}{' '}
                    <Link to={getRouteAbout()}>{t('О мне')}</Link>
                </p>
                <p>
                    {t('Сопроводительное письмо — на странице')}{' '}
                    <Link to={getRouteCowerLetter()}>
                        {t('Сопроводительное письмо')}
                    </Link>
                </p>
            </div>
        </Page>
    );
};

export default MainPage;
