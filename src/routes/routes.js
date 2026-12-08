import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { StartScreen } from "../screens/StartScreen"
import { LoginScreen } from "../screens/LoginScreen"
import { HomeScreen } from "../screens/HomeScreen"
import { ProductsScreen } from "../screens/ProductsScreen"
import { DetailsProduct } from "../screens/DetailsProduct"
import { BagScreen } from "../screens/BagScreen"

export const AppRouter = () => {

    const Stack = createNativeStackNavigator()

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="start" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="start" component={StartScreen} />
                <Stack.Screen name="login" component={LoginScreen} />
                <Stack.Screen name="home" component={HomeScreen} />
                <Stack.Screen name="products" component={ProductsScreen} />
                <Stack.Screen name="details" component={DetailsProduct} />
                <Stack.Screen name="bag" component={BagScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}
