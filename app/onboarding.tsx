import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';

import { AppButton } from '../src/components/ui/app-button';
import { ScreenContainer } from '../src/components/ui/screen-container';
import { AppText } from '../src/components/ui/app-text';
import { tokens } from '../src/theme/tokens';

type OnboardingData = {
  firstName: string;
  goal: string;
  schedule: string;
};

const onboardingSteps = [
  {
    title: 'Your profile',
    description: 'Pick the name that will be used across the app.',
    key: 'firstName',
    options: ['Cristian', 'Camel Student', 'Expo Explorer'],
  },
  {
    title: 'Main goal',
    description: 'Choose the first feature direction for the project.',
    key: 'goal',
    options: ['Track habits', 'Save study notes', 'Plan workouts'],
  },
  {
    title: 'Weekly rhythm',
    description: 'Decide how often this app should help the user.',
    key: 'schedule',
    options: ['Every day', 'Three times a week', 'Only weekends'],
  },
] as const;

export default function OnboardingScreen() {
  const [stepIndex, setStepIndex] = useState(0);
  const [formData, setFormData] = useState<OnboardingData>({
    firstName: 'Cristian',
    goal: 'Track habits',
    schedule: 'Every day',
  });

  const activeStep = onboardingSteps[stepIndex];
  const isLastStep = stepIndex === onboardingSteps.length - 1;

  const summary = useMemo(
    () =>
      `${formData.firstName} wants to ${formData.goal.toLowerCase()} and plans to use the app ${formData.schedule.toLowerCase()}.`,
    [formData]
  );

  const updateValue = (value: string) => {
    setFormData((currentData) => ({
      ...currentData,
      [activeStep.key]: value,
    }));
  };

  return (
    <ScreenContainer>
      <View className="gap-6">
        <View className="gap-3">
          <AppText variant="eyebrow">
            Step {stepIndex + 1} of {onboardingSteps.length}
          </AppText>
          <AppText variant="title">{activeStep.title}</AppText>
          <AppText variant="body" color={tokens.color.text.secondary}>
            {activeStep.description}
          </AppText>
        </View>

        <Animated.View
          key={activeStep.key}
          entering={FadeInDown.duration(300)}
          exiting={FadeOutUp.duration(200)}
          className="gap-3"
        >
          {activeStep.options.map((option) => {
            const isSelected = formData[activeStep.key] === option;

            return (
              <Pressable
                key={option}
                onPress={() => updateValue(option)}
                className={`rounded-3xl border px-5 py-4 ${
                  isSelected
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-[#d8d4c8] bg-white'
                }`}
              >
                <AppText
                  variant="bodyStrong"
                  color={
                    isSelected
                      ? tokens.color.brand.primary
                      : tokens.color.text.primary
                  }
                >
                  {option}
                </AppText>
              </Pressable>
            );
          })}
        </Animated.View>

        <View className="rounded-3xl bg-[#efe7d6] px-5 py-4">
          <AppText variant="caption">Live summary</AppText>
          <AppText variant="body">{summary}</AppText>
        </View>

        <View className="flex-row gap-3">
          <AppButton
            label="Back"
            variant="secondary"
            disabled={stepIndex === 0}
            onPress={() => setStepIndex((currentStep) => currentStep - 1)}
          />
          <AppButton
            label={isLastStep ? 'Finish' : 'Continue'}
            onPress={() =>
              setStepIndex((currentStep) =>
                isLastStep ? currentStep : currentStep + 1
              )
            }
          />
        </View>
      </View>
    </ScreenContainer>
  );
}
