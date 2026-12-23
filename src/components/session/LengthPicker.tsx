import React from 'react';

import { useTranslation } from 'react-i18next';

import { OptionRow } from '@/src/components/session/OptionRow';

interface LengthPickerProps {
  options: readonly number[];
  value: number;
  onChange: (minutes: number) => void;
}

export function LengthPicker({ options, value, onChange }: LengthPickerProps) {
  const { t } = useTranslation();

  return (
    <OptionRow
      label={t('session.length')}
      options={options.map((minutes) => ({
        value: minutes,
        label: t('session.minutes', { minutes }),
      }))}
      value={value}
      onChange={onChange}
    />
  );
}
