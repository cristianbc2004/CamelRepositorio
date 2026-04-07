import { Pressable, type PressableProps } from 'react-native';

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
      className={`min-h-14 flex-1 items-center justify-center rounded-3xl px-5 ${
        isSecondary ? 'border border-[#d8d4c8] bg-white' : 'bg-brand-500'
      } ${disabled ? 'opacity-40' : 'opacity-100'}`}
      disabled={disabled}
      {...pressableProps}
    >
      <AppText
        variant="button"
        color={
          isSecondary ? tokens.color.text.primary : tokens.color.surface.primary
        }
      >
        {label}
      </AppText>
    </Pressable>
  );
}
