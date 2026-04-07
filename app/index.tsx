import { useEffect, useState } from 'react';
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
  const [activePage, setActivePage] = useState<'home' | 'time' | 'weather'>(
    'home'
  );
  const [currentTime, setCurrentTime] = useState(() =>
    new Date().toLocaleTimeString()
  );
  const [weatherSummary, setWeatherSummary] = useState('Loading weather...');
  const [weatherError, setWeatherError] = useState('');

  useEffect(() => {
    if (!isLoggedIn || activePage !== 'time') {
      return;
    }

    const intervalId = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(intervalId);
  }, [activePage, isLoggedIn]);

  useEffect(() => {
    if (!isLoggedIn || activePage !== 'weather') {
      return;
    }

    let isCancelled = false;

    const loadWeather = async () => {
      try {
        setWeatherError('');
        setWeatherSummary('Loading weather...');

        const weatherResponse = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=36.6002&longitude=-6.2330&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto'
        );

        if (!weatherResponse.ok) {
          throw new Error('Weather request failed.');
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        if (!current || isCancelled) {
          return;
        }

        const weatherLabel = getWeatherLabel(current.weather_code);
        setWeatherSummary(
          `${weatherLabel}. ${current.temperature_2m}°C, feels like ${current.apparent_temperature}°C, wind ${current.wind_speed_10m} km/h.`
        );
      } catch {
        if (!isCancelled) {
          setWeatherError(
            'Weather could not be loaded right now. Please try again in a moment.'
          );
        }
      }
    };

    loadWeather();

    return () => {
      isCancelled = true;
    };
  }, [activePage, isLoggedIn]);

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
    setActivePage('home');
  };

  const handleLogout = () => {
    setUsername('');
    setPassword('');
    setErrorMessage('');
    setIsLoggedIn(false);
    setActivePage('home');
  };

  const refreshWeather = () => {
    setActivePage('home');
    setTimeout(() => setActivePage('weather'), 0);
  };

  if (isLoggedIn) {
    if (activePage === 'time') {
      return (
        <ScreenContainer>
          <View className="gap-6">
            <View className="items-center gap-3 rounded-[28px] bg-white px-6 py-8">
              <AppText variant="hero">Current time</AppText>
              <AppText variant="body" color={tokens.color.text.secondary}>
                This page updates every second with the device local time.
              </AppText>
            </View>

            <SectionCard title="Clock">
              <View className="items-center gap-3">
                <AppText variant="hero">{currentTime}</AppText>
                <AppText variant="body" color={tokens.color.text.secondary}>
                  Local device time
                </AppText>
              </View>
            </SectionCard>

            <View className="flex-row gap-3">
              <AppButton
                label="Back home"
                variant="secondary"
                onPress={() => setActivePage('home')}
              />
              <AppButton label="Log out" onPress={handleLogout} />
            </View>
          </View>
        </ScreenContainer>
      );
    }

    if (activePage === 'weather') {
      return (
        <ScreenContainer>
          <View className="gap-6">
            <View className="items-center gap-3 rounded-[28px] bg-white px-6 py-8">
              <AppText variant="hero">Weather in El Puerto</AppText>
              <AppText variant="body" color={tokens.color.text.secondary}>
                Current weather for El Puerto de Santa Maria, Cadiz.
              </AppText>
            </View>

            <SectionCard title="Current conditions">
              <View className="gap-3">
                <AppText variant="bodyStrong">El Puerto de Santa Maria</AppText>
                <AppText variant="body" color={tokens.color.text.secondary}>
                  {weatherError || weatherSummary}
                </AppText>
              </View>
            </SectionCard>

            <View className="flex-row gap-3">
              <AppButton
                label="Refresh"
                variant="secondary"
                onPress={refreshWeather}
              />
              <AppButton
                label="Back home"
                variant="secondary"
                onPress={() => setActivePage('home')}
              />
            </View>

            <AppButton label="Log out" onPress={handleLogout} />
          </View>
        </ScreenContainer>
      );
    }

    return (
      <ScreenContainer>
        <View className="gap-6">
          <View className="items-center gap-3 rounded-[28px] bg-white px-6 py-8">
            <AppText variant="hero">{'Hi admin \u{1F44B}'}</AppText>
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

          <View className="flex-row gap-3">
            <AppButton
              label="Open time page"
              onPress={() => setActivePage('time')}
            />
            <AppButton
              label="Open weather"
              variant="secondary"
              onPress={() => setActivePage('weather')}
            />
          </View>

          <View className="flex-row gap-3">
            <AppButton
              label="Log out"
              variant="secondary"
              onPress={handleLogout}
            />
          </View>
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

function getWeatherLabel(weatherCode: number) {
  const weatherMap: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    80: 'Rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    95: 'Thunderstorm',
  };

  return weatherMap[weatherCode] ?? 'Unknown weather';
}
