import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { AppRouter } from './routes/routes';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    MonteCarlo: require('./assets/fonts/MonteCarlo-Regular.ttf'),
    Judson: require('./assets/fonts/Judson-Regular.ttf'),
    'Judson-Bold': require('./assets/fonts/Judson-Bold.ttf'),
    Neuton: require('./assets/fonts/Neuton-Light.ttf'),
    InstrumentSans: require('./assets/fonts/InstrumentSans.ttf'),
    Inter: require('./assets/fonts/Inter.ttf'),
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <StatusBar style="auto" />
      <AppRouter />
    </>
  );
}
