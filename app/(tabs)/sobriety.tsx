import { ScrollView, View } from 'react-native';

import { Link, Redirect } from 'expo-router';

import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';

import { Achievements } from '@/src/components/counter/Achievements';
import { SobrietyCounter } from '@/src/components/counter/SobrietyCounter';
import { Button } from '@/src/components/ui/button';
import { Separator } from '@/src/components/ui/separator';
import { Text } from '@/src/components/ui/text';
import { useSobrietyModule } from '@/src/hooks/useSobrietyModule';
import { useTrackerStore } from '@/src/stores/useTrackerStore';

export default function SobrietyScreen() {
  const { t } = useTranslation();
  const moduleOn = useSobrietyModule();
  const trackers = useTrackerStore(useShallow((s) => s.trackers.filter((t) => !t.isArchived)));
  const primaryId = useTrackerStore((s) => s.primaryTrackerId);

  const primaryTracker = trackers.find((t) => t.id === primaryId);
  const otherTrackers = trackers.filter((t) => t.id !== primaryId);

  // The route still answers its URL while the tab is hidden.
  if (moduleOn === undefined) return null;
  if (!moduleOn) return <Redirect href="/" />;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="p-6 pb-12">
      <Text className="text-[28px] font-bold leading-[34px] mb-6">{t('home.title')}</Text>

      {primaryTracker ? (
        <SobrietyCounter tracker={primaryTracker} isPrimary />
      ) : (
        <View className="rounded-2xl border border-dashed border-border items-center p-8 mb-6">
          <Text className="text-lg font-semibold text-center">{t('home.noTrackers')}</Text>
          <Text className="text-base text-muted-foreground text-center mt-2">
            {t('home.noTrackersSubtitle')}
          </Text>
        </View>
      )}

      {otherTrackers.map((tracker) => (
        <SobrietyCounter key={tracker.id} tracker={tracker} isPrimary={false} />
      ))}

      <Link href="/counter/setup" asChild>
        <Button className="mt-4">
          <Text>+ {t('home.addTracker')}</Text>
        </Button>
      </Link>

      <Separator className="my-8" />
      <Achievements />
    </ScrollView>
  );
}
