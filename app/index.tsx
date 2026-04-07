import { Link } from 'expo-router';
import { View } from 'react-native';

import { AppButton } from '../src/components/ui/app-button';
import { SectionCard } from '../src/components/ui/section-card';
import { ScreenContainer } from '../src/components/ui/screen-container';
import { AppText } from '../src/components/ui/app-text';
import { tokens } from '../src/theme/tokens';

const highlights = [
  'Expo + React Native',
  'Expo Router navigation',
  'NativeWind utility styling',
  'Reanimated-ready transitions',
];

export default function IndexScreen() {
  return (
    <ScreenContainer>
      <View className="gap-6">
        <View className="gap-3">
          <AppText variant="eyebrow">CamelRepositorio</AppText>
          <AppText variant="hero">Starter app for your class project</AppText>
          <AppText variant="body" color={tokens.color.text.secondary}>
            This base follows kebab-case files, camelCase components, and a
            token structure you can keep growing during the course.
          </AppText>
        </View>

        <SectionCard title="Included stack">
          <View className="gap-3">
            {highlights.map((highlight) => (
              <View
                key={highlight}
                className="flex-row items-center gap-3 rounded-2xl bg-white/70 px-4 py-3"
              >
                <View className="h-2.5 w-2.5 rounded-full bg-brand-500" />
                <AppText variant="bodyStrong">{highlight}</AppText>
              </View>
            ))}
          </View>
        </SectionCard>

        <Link href="/onboarding" asChild>
          <AppButton label="Open onboarding demo" />
        </Link>
      </View>
    </ScreenContainer>
  );
}
