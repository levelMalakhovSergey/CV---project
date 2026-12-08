import { useTranslation } from 'react-i18next';
import React, { memo, useCallback } from 'react';

import { Button } from '@/shared/ui/redesigned/Button';
import { SUPPORTED_LANGUAGES } from '@/shared/config/i18n/i18n';

interface LangSwitcherProps {
    className?: string;
    short?: boolean;
}

type Language = typeof SUPPORTED_LANGUAGES[number];

export const LangSwitcher = memo(({ className, short }: LangSwitcherProps) => {
    const { t, i18n } = useTranslation();

    // Cycles through the supported languages: en -> ru -> pl -> en
    const toggle = useCallback(() => {
        const current = SUPPORTED_LANGUAGES.indexOf(
            (i18n.resolvedLanguage ?? i18n.language) as Language,
        );
        const next =
            SUPPORTED_LANGUAGES[(current + 1) % SUPPORTED_LANGUAGES.length];
        i18n.changeLanguage(next);
    }, [i18n]);

    return (
        <Button
            className={className}
            onClick={toggle}
            variant="clear"
            title={t('Переключить язык')}
        >
            {t(short ? 'Короткий язык' : 'Язык')}
        </Button>
    );
});
