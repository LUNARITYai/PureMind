import React from 'react';

import { Pressable, View } from 'react-native';

import { Text } from '@/src/components/ui/text';
import { cn } from '@/src/lib/utils';

interface OptionRowProps<T extends string | number> {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export function OptionRow<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: OptionRowProps<T>) {
  return (
    <View className="flex-row gap-2" role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          role="radio"
          aria-checked={value === option.value}
          className={cn(
            'flex-1 items-center rounded-xl border py-4',
            value === option.value ? 'bg-primary border-primary' : 'bg-card border-border',
          )}
          onPress={() => onChange(option.value)}
        >
          <Text
            className={cn(
              value === option.value ? 'text-primary-foreground font-semibold' : 'text-foreground',
            )}
          >
            {option.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
