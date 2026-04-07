import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { AppButton } from '../src/components/ui/app-button';
import { SectionCard } from '../src/components/ui/section-card';
import { ScreenContainer } from '../src/components/ui/screen-container';
import { AppText } from '../src/components/ui/app-text';
import { tokens } from '../src/theme/tokens';

const mockCredentials = {
  username: 'admin',
  password: 'admin',
};

export default function IndexScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    const isValidUser =
      username.trim() === mockCredentials.username &&
      password.trim() === mockCredentials.password;

    if (!isValidUser) {
      setErrorMessage('Invalid credentials. Try admin / admin.');
      setIsLoggedIn(false);
      return;
    }

    setErrorMessage('');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setErrorMessage('');
  };

  if (isLoggedIn) {
    return (
      <ScreenContainer>
        <View className="gap-6">
          <View className="gap-3">
            <AppText variant="eyebrow">Nexum Mock Access</AppText>
            <AppText variant="hero">Welcome, admin</AppText>
            <AppText variant="body" color={tokens.color.text.secondary}>
              This is a basic mocked session so you can keep building the real
              auth flow later.
            </AppText>
          </View>

          <SectionCard title="Session summary">
            <View className="gap-3">
              <AppText variant="bodyStrong">Role: Administrator</AppText>
              <AppText variant="body">
                Status: Authenticated with local mock credentials.
              </AppText>
              <AppText variant="body">
                Next step: replace this with your real backend or onboarding
                flow.
              </AppText>
            </View>
          </SectionCard>

          <AppButton label="Log out" variant="secondary" onPress={handleLogout} />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View className="gap-6">
        <View className="gap-3">
          <AppText variant="eyebrow">Nexum Login</AppText>
          <AppText variant="hero">Sign in to continue</AppText>
          <AppText variant="body" color={tokens.color.text.secondary}>
            Use the mock credentials below while we build the real experience.
          </AppText>
        </View>

        <SectionCard title="Access">
          <View className="gap-4">
            <View className="gap-2">
              <AppText variant="caption">Username</AppText>
              <TextInput
                autoCapitalize="none"
                className="rounded-3xl border border-[#d8d4c8] bg-white px-5 py-4 text-base text-ink"
                onChangeText={setUsername}
                placeholder="admin"
                placeholderTextColor={tokens.color.text.secondary}
                value={username}
              />
            </View>

            <View className="gap-2">
              <AppText variant="caption">Password</AppText>
              <TextInput
                autoCapitalize="none"
                className="rounded-3xl border border-[#d8d4c8] bg-white px-5 py-4 text-base text-ink"
                onChangeText={setPassword}
                placeholder="admin"
                placeholderTextColor={tokens.color.text.secondary}
                secureTextEntry
                value={password}
              />
            </View>

            <View className="rounded-3xl bg-[#efe7d6] px-5 py-4">
              <AppText variant="caption">Mock credentials</AppText>
              <AppText variant="body">Username: admin</AppText>
              <AppText variant="body">Password: admin</AppText>
            </View>

            {errorMessage ? (
              <View className="rounded-3xl bg-[#fbe4e1] px-5 py-4">
                <AppText variant="body" color="#a33b2f">
                  {errorMessage}
                </AppText>
              </View>
            ) : null}

            <AppButton label="Login" onPress={handleLogin} />
          </View>
        </SectionCard>
      </View>
    </ScreenContainer>
  );
}
