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
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    const isValidUser =
      username.trim() === mockCredentials.username &&
      password.trim() === mockCredentials.password;

    if (!isValidUser) {
      setErrorMessage('Invalid credentials. Try admin / admin.');
      setSuccessMessage('');
      setIsLoggedIn(false);
      return;
    }

    setErrorMessage('');
    setSuccessMessage('');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUsername('');
    setPassword('');
    setErrorMessage('');
    setSuccessMessage('');
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return (
      <ScreenContainer>
        <View className="gap-6">
          <View className="items-center gap-3 rounded-[28px] bg-white px-6 py-8">
            <AppText variant="hero">Hi admin 👋</AppText>
            <AppText variant="body" color={tokens.color.text.secondary}>
              Welcome to your mock home screen.
            </AppText>
          </View>

          <SectionCard title="Home">
            <View className="gap-3">
              <AppText variant="bodyStrong">You are logged in correctly.</AppText>
              <AppText variant="body" color={tokens.color.text.secondary}>
                This is a basic home view shown after signing in with the mock
                credentials.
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
