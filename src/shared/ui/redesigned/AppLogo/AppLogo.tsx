import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import cls from './AppLogo.module.scss';
import { HStack } from '../Stack';
import AppLogoGif from '@/shared/assets/icons/app-gif.gif';
import { classNames } from '@/shared/lib/classNames/classNames';

interface AppLogoProps {
    className?: string;
    size?: number;
}

export const AppLogo = memo(({ className, size = 100 }: AppLogoProps) => {
    const { t } = useTranslation();

    return (
        <HStack
            max
            justify="center"
            className={classNames(cls.appLogoWrapper, {}, [className])}
        >
            <img
                src={AppLogoGif}
                alt={t('App Logo')}
                width={size}
                height={size}
                className={cls.appLogo}
            />
            <div className={cls.gradientBig} />
            <div className={cls.gradientSmall} />
        </HStack>
    );
});
