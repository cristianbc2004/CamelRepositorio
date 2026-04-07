import { Text, type TextProps } from 'react-native';

import { tokens } from '../../theme/tokens';

type AppTextProps = TextProps & {
  color?: string;
  variant?: 'hero' | 'title' | 'body' | 'bodyStrong' | 'button' | 'caption' | 'eyebrow';
};

const variantClassName: Record<NonNullable<AppTextProps['variant']>, string> = {
  hero: 'text-4xl font-black leading-[44px] text-ink',
  title: 'text-3xl font-bold leading-9 text-ink',
  body: 'text-base leading-6 text-ink',
  bodyStrong: 'text-base font-semibold leading-6 text-ink',
  button: 'text-base font-semibold leading-6',
  caption: 'text-sm font-medium uppercase tracking-[1px] text-[#5c6158]',
  eyebrow: 'text-sm font-semibold uppercase tracking-[2px] text-brand-600',
};

export function AppText({
  children,
  color = tokens.color.text.primary,
  style,
  variant = 'body',
  ...textProps
}: AppTextProps) {
  return (
    <Text
      className={variantClassName[variant]}
      style={[{ color }, style]}
      {...textProps}
    >
      {children}
    </Text>
  );
}
