import { type PropsWithChildren } from 'react';
import { View } from 'react-native';

import { AppText } from './app-text';

type SectionCardProps = PropsWithChildren<{
  title: string;
}>;

export function SectionCard({ children, title }: SectionCardProps) {
  return (
    <View className="rounded-[28px] border border-[#e2dccd] bg-[#fbf8f1] p-5">
      <View className="mb-4 gap-1">
        <AppText variant="caption">Module</AppText>
        <AppText variant="title">{title}</AppText>
      </View>
      {children}
    </View>
  );
}
