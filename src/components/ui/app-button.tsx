import { Pressable, View, type PressableProps } from 'react-native';

import { AppText } from './app-text';
import { tokens } from '../../theme/tokens';

type AppButtonProps = PressableProps & {
  label: string;
  variant?: 'primary' | 'secondary';
};

export function AppButton({
  label,
  variant = 'primary',
  disabled,
  ...pressableProps
}: AppButtonProps) {
  const isSecondary = variant === 'secondary';

  return (
    <Pressable
      className={`min-h-14 flex-1 py-1 ${disabled ? 'opacity-40' : 'opacity-100'}`}
      disabled={disabled}
      {...pressableProps}
    >
      {({ pressed }) => (
        <View
          className={`min-h-14 items-center justify-center rounded-3xl px-5 ${
            isSecondary
              ? 'border border-[#dfc9b5] bg-[#fff4e8]'
              : 'bg-[#d96b2b]'
          }`}
          style={{
            marginHorizontal: 8,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          }}
        >
          <AppText
            variant="button"
            color={
              isSecondary
                ? tokens.color.text.primary
                : tokens.color.surface.primary
            }
          >
            {label}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}
