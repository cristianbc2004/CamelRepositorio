import { useEffect, useState } from 'react';
import { Alert, Linking, Platform, Pressable, TextInput, View } from 'react-native';
import { Asset } from 'expo-asset';
import Constants from 'expo-constants';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';

import { AppButton } from '../src/components/ui/app-button';
import { SectionCard } from '../src/components/ui/section-card';
import { ScreenContainer } from '../src/components/ui/screen-container';
import { AppText } from '../src/components/ui/app-text';
import { tokens } from '../src/theme/tokens';

const mockCredentials = {
  username: 'admin',
  password: 'admin',
};

const laLigaTeams = [
  'Atletico de Madrid',
  'Athletic Club',
  'Barcelona',
  'Real Betis',
  'Real Madrid',
  'Real Sociedad',
  'Sevilla',
  'Valencia',
] as const;

const teamCalendars: Record<(typeof laLigaTeams)[number], string[]> = {
  'Atletico de Madrid': [
    'Matchday 1: Atletico de Madrid vs Valencia',
    'Matchday 2: Villarreal vs Atletico de Madrid',
    'Matchday 3: Atletico de Madrid vs Sevilla',
  ],
  'Athletic Club': [
    'Matchday 1: Athletic Club vs Getafe',
    'Matchday 2: Real Sociedad vs Athletic Club',
    'Matchday 3: Athletic Club vs Girona',
  ],
  Barcelona: [
    'Matchday 1: Barcelona vs Mallorca',
    'Matchday 2: Celta vs Barcelona',
    'Matchday 3: Barcelona vs Athletic Club',
  ],
  'Real Betis': [
    'Matchday 1: Real Betis vs Osasuna',
    'Matchday 2: Las Palmas vs Real Betis',
    'Matchday 3: Real Betis vs Real Sociedad',
  ],
  'Real Madrid': [
    'Matchday 1: Real Madrid vs Alaves',
    'Matchday 2: Espanyol vs Real Madrid',
    'Matchday 3: Real Madrid vs Villarreal',
  ],
  'Real Sociedad': [
    'Matchday 1: Real Sociedad vs Rayo Vallecano',
    'Matchday 2: Athletic Club vs Real Sociedad',
    'Matchday 3: Real Betis vs Real Sociedad',
  ],
  Sevilla: [
    'Matchday 1: Sevilla vs Leganes',
    'Matchday 2: Atletico de Madrid vs Sevilla',
    'Matchday 3: Sevilla vs Celta',
  ],
  Valencia: [
    'Matchday 1: Atletico de Madrid vs Valencia',
    'Matchday 2: Valencia vs Osasuna',
    'Matchday 3: Girona vs Valencia',
  ],
};

const downloadSources = [
  {
    title: 'Photo 1',
    description: 'Local image stored in assets/downloads/photo-1.jpg.',
    link: 'https://unsplash.com',
    assetModule: require('../assets/downloads/photo-1.jpg'),
    fileName: 'photo-1.jpg',
  },
  {
    title: 'Photo 2',
    description: 'Local image stored in assets/downloads/photo-2.jpg.',
    link: 'https://www.pexels.com',
    assetModule: require('../assets/downloads/photo-2.jpg'),
    fileName: 'photo-2.jpg',
  },
  {
    title: 'Photo 3',
    description: 'Local image stored in assets/downloads/photo-3.jpg.',
    link: 'https://www.lummi.ai',
    assetModule: require('../assets/downloads/photo-3.jpg'),
    fileName: 'photo-3.jpg',
  },
] as const;

export default function IndexScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState<
    'home' | 'time' | 'weather' | 'calendar' | 'downloads'
  >('home');
  const [currentTime, setCurrentTime] = useState(() =>
    new Date().toLocaleTimeString()
  );
  const [weatherSummary, setWeatherSummary] = useState('Loading weather...');
  const [weatherError, setWeatherError] = useState('');
  const [downloadMessage, setDownloadMessage] = useState('');
  const [downloadingFileName, setDownloadingFileName] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTeamMenuOpen, setIsTeamMenuOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] =
    useState<(typeof laLigaTeams)[number]>('Barcelona');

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
    setIsMenuOpen(false);
    setIsTeamMenuOpen(false);
  };

  const handleLogout = () => {
    setUsername('');
    setPassword('');
    setErrorMessage('');
    setIsLoggedIn(false);
    setActivePage('home');
    setIsMenuOpen(false);
    setIsTeamMenuOpen(false);
  };

  const refreshWeather = () => {
    setActivePage('home');
    setTimeout(() => setActivePage('weather'), 0);
  };

  const openPage = (
    page: 'time' | 'weather' | 'calendar' | 'downloads'
  ) => {
    setActivePage(page);
    setIsMenuOpen(false);
    setIsTeamMenuOpen(false);
  };

  const openExternalLink = async (url: string) => {
    await Linking.openURL(url);
  };

  const downloadImage = async (assetModule: number, fileName: string) => {
    try {
      setDownloadingFileName(fileName);
      setDownloadMessage('Downloading image...');

      if (Platform.OS === 'web') {
        throw new Error('Gallery downloads are only available on Android or iPhone.');
      }

      const asset = Asset.fromModule(assetModule);
      await asset.downloadAsync();

      if (!asset.localUri) {
        throw new Error('Asset local URI is not available.');
      }

      if (Constants.appOwnership === 'expo') {
        const isSharingAvailable = await Sharing.isAvailableAsync();

        if (!isSharingAvailable) {
          throw new Error('Sharing is not available on this device.');
        }

        await Sharing.shareAsync(asset.localUri, {
          dialogTitle: `Share ${fileName}`,
          mimeType: 'image/jpeg',
        });
        setDownloadMessage(
          `Expo Go shared ${fileName}. Gallery saving needs a development build.`
        );
        Alert.alert(
          'Image shared',
          'Expo Go cannot save directly to the gallery here, so the image was opened in the share sheet instead.'
        );
        return;
      }

      const permission = await MediaLibrary.requestPermissionsAsync(false, [
        'photo',
      ]);

      if (!permission.granted) {
        throw new Error('Gallery permission was denied.');
      }

      await MediaLibrary.saveToLibraryAsync(asset.localUri);

      setDownloadMessage(`Image saved to your phone gallery as ${fileName}.`);
      Alert.alert('Download complete', `${fileName} was saved to your gallery.`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown download error';
      setDownloadMessage(`Image download failed: ${message}`);
      Alert.alert('Download failed', message);
    } finally {
      setDownloadingFileName('');
    }
  };

  if (isLoggedIn) {
    if (activePage === 'time') {
      return (
        <ScreenContainer>
          <View className="gap-6">
            <View className="items-center gap-3 rounded-[28px] border border-[#f2b489] bg-[#fff4e8] px-6 py-8">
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
            <View className="items-center gap-3 rounded-[28px] border border-[#f2b489] bg-[#fff4e8] px-6 py-8">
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

    if (activePage === 'calendar') {
      return (
        <ScreenContainer>
          <View className="gap-6">
            <View className="items-center gap-3 rounded-[28px] border border-[#f2b489] bg-[#fff4e8] px-6 py-8">
              <AppText variant="hero">La Liga calendar</AppText>
              <AppText variant="body" color={tokens.color.text.secondary}>
                Choose a team from the first Spanish league and review its next
                fixtures.
              </AppText>
            </View>

            <SectionCard title="Choose a team">
              <View className="gap-3">
                <Pressable
                  className="rounded-3xl border border-[#dfc9b5] bg-[#fffaf4] px-4 py-4"
                  onPress={() =>
                    setIsTeamMenuOpen((currentValue) => !currentValue)
                  }
                >
                  <View className="flex-row items-center justify-between">
                    <View className="gap-1">
                      <AppText variant="caption">Selected club</AppText>
                      <AppText variant="bodyStrong">{selectedTeam}</AppText>
                    </View>
                    <AppText variant="bodyStrong">
                      {isTeamMenuOpen ? '^' : 'v'}
                    </AppText>
                  </View>
                </Pressable>

                {isTeamMenuOpen ? (
                  <View className="gap-3 rounded-[28px] border border-[#e5c8b0] bg-[#fff4e8] p-4">
                    {laLigaTeams.map((team) => {
                      const isSelected = selectedTeam === team;

                      return (
                        <Pressable
                          key={team}
                          className={`rounded-3xl border px-4 py-4 ${
                            isSelected
                              ? 'border-[#d96b2b] bg-[#fff0e2]'
                              : 'border-[#dfc9b5] bg-[#fffaf4]'
                          }`}
                          onPress={() => {
                            setSelectedTeam(team);
                            setIsTeamMenuOpen(false);
                          }}
                        >
                          <AppText
                            variant="bodyStrong"
                            color={
                              isSelected
                                ? tokens.color.brand.primary
                                : tokens.color.text.primary
                            }
                          >
                            {team}
                          </AppText>
                        </Pressable>
                      );
                    })}
                  </View>
                ) : null}
              </View>
            </SectionCard>

            <SectionCard title={`${selectedTeam} fixtures`}>
              <View className="gap-3">
                {teamCalendars[selectedTeam].map((fixture) => (
                  <View
                    key={fixture}
                    className="rounded-3xl bg-[#fffaf4] px-4 py-4"
                  >
                    <AppText variant="body">{fixture}</AppText>
                  </View>
                ))}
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

    if (activePage === 'downloads') {
      return (
        <ScreenContainer>
          <View className="gap-6">
            <View className="items-center gap-3 rounded-[28px] border border-[#f2b489] bg-[#fff4e8] px-6 py-8">
              <AppText variant="hero">Download images</AppText>
              <AppText variant="body" color={tokens.color.text.secondary}>
                Open these websites or save one sample image directly into your
                phone gallery.
              </AppText>
            </View>

            <SectionCard title="Download folder">
              <View className="gap-3">
                {downloadSources.map((source) => (
                  <View
                    key={source.title}
                    className="rounded-3xl border border-[#dfc9b5] bg-[#fffaf4] px-4 py-4"
                  >
                    <View className="gap-3">
                      <View className="gap-1">
                        <AppText variant="bodyStrong">{source.title}</AppText>
                        <AppText
                          variant="body"
                          color={tokens.color.text.secondary}
                        >
                          {source.description}
                        </AppText>
                      </View>

                      <View className="flex-row gap-3">
                        <AppButton
                          label="Open site"
                          variant="secondary"
                          onPress={() => openExternalLink(source.link)}
                        />
                        <AppButton
                          label={
                            downloadingFileName === source.fileName
                              ? 'Downloading...'
                              : 'Download image'
                          }
                          disabled={downloadingFileName === source.fileName}
                          onPress={() =>
                            downloadImage(source.assetModule, source.fileName)
                          }
                        />
                      </View>
                    </View>
                  </View>
                ))}

                {downloadMessage ? (
                  <View className="rounded-3xl bg-[#efe7d6] px-4 py-4">
                    <AppText variant="body" color={tokens.color.text.secondary}>
                      {downloadMessage}
                    </AppText>
                  </View>
                ) : null}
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

    return (
      <ScreenContainer>
        <View className="gap-6">
          <View className="items-end">
            <Pressable
              className="min-h-14 w-[170px]"
              onPress={() => setIsMenuOpen((currentValue) => !currentValue)}
            >
              {({ pressed }) => (
                <View
                  className="min-h-14 overflow-hidden rounded-md bg-[#040f16]"
                  style={{
                    shadowColor: '#2e2e2e',
                    shadowOpacity: pressed ? 0.22 : 0.12,
                    shadowRadius: pressed ? 16 : 10,
                    shadowOffset: { width: 0, height: 6 },
                    elevation: pressed ? 8 : 3,
                  }}
                >
                  <View
                    className="absolute bottom-0 left-0 top-0 items-center justify-center bg-[#0f2532]"
                    style={{
                      width: pressed ? '100%' : 70,
                      transform: [{ scale: pressed ? 0.96 : 1 }],
                    }}
                  >
                    <AppText
                      variant="button"
                      color={tokens.color.surface.primary}
                      style={{ fontSize: 18 }}
                    >
                      {pressed ? '...' : '='}
                    </AppText>
                  </View>

                  <View className="min-h-14 items-center justify-center px-5">
                    <AppText
                      variant="button"
                      color={tokens.color.surface.primary}
                      style={{
                        opacity: pressed ? 0 : 1,
                        transform: [{ translateX: 28 }],
                        fontSize: 15,
                        textTransform: 'uppercase',
                        fontWeight: '600',
                      }}
                    >
                      {isMenuOpen ? 'Close' : 'Open'}
                    </AppText>
                  </View>
                </View>
              )}
            </Pressable>
          </View>

          {isMenuOpen ? (
            <View className="rounded-[28px] border border-[#e5c8b0] bg-[#fff4e8] p-4">
              <View className="gap-3">
                <Pressable
                  className="rounded-3xl bg-[#fffaf4] px-4 py-4"
                  onPress={() => openPage('time')}
                >
                  <AppText variant="bodyStrong">Time page</AppText>
                  <AppText variant="body" color={tokens.color.text.secondary}>
                    See the current local device time.
                  </AppText>
                </Pressable>

                <Pressable
                  className="rounded-3xl bg-[#fffaf4] px-4 py-4"
                  onPress={() => openPage('weather')}
                >
                  <AppText variant="bodyStrong">Weather now</AppText>
                  <AppText variant="body" color={tokens.color.text.secondary}>
                    Check current weather in El Puerto de Santa Maria.
                  </AppText>
                </Pressable>

                <Pressable
                  className="rounded-3xl bg-[#fffaf4] px-4 py-4"
                  onPress={() => openPage('calendar')}
                >
                  <AppText variant="bodyStrong">La Liga calendar</AppText>
                  <AppText variant="body" color={tokens.color.text.secondary}>
                    Choose a first-division team and see its fixtures.
                  </AppText>
                </Pressable>

                <Pressable
                  className="rounded-3xl bg-[#fffaf4] px-4 py-4"
                  onPress={() => openPage('downloads')}
                >
                  <AppText variant="bodyStrong">Download images</AppText>
                  <AppText variant="body" color={tokens.color.text.secondary}>
                    Open three image websites and download sample photos.
                  </AppText>
                </Pressable>
              </View>
            </View>
          ) : null}

          <View className="items-center gap-3 rounded-[28px] border border-[#f2b489] bg-[#fff4e8] px-6 py-8">
            <AppText variant="hero">{'Hi admin \u{1F44B}'}</AppText>
            <AppText variant="body" color={tokens.color.text.secondary}>
              Welcome to your mock home screen.
            </AppText>
          </View>

          <SectionCard title="Home">
            <View className="gap-3">
              <AppText variant="bodyStrong">You are logged in correctly.</AppText>
              <AppText variant="body" color={tokens.color.text.secondary}>
                Choose one of the quick actions below to explore the app.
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

          <AppButton
            label="Open La Liga calendar"
            onPress={() => setActivePage('calendar')}
          />

          <AppButton
            label="Open downloads"
            variant="secondary"
            onPress={() => setActivePage('downloads')}
          />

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
