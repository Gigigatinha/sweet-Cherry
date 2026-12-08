import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import startGlow from "../../assets/images/start-glow.png"
import startCake from "../../assets/images/start-cake.png"
import startSpoon from "../../assets/images/start-spoon.png"
import crumb1 from "../../assets/images/crumb-1.png"
import crumb2 from "../../assets/images/crumb-2.png"
import crumb3 from "../../assets/images/crumb-3.png"
import crumb4 from "../../assets/images/crumb-4.png"
import crumb5 from "../../assets/images/crumb-5.png"
import crumb6 from "../../assets/images/crumb-6.png"
import logoCherries from "../../assets/images/logo-cherries.png"
import { styles } from "./style"

export const StartScreen = () => {
    const navigation = useNavigation()

    return (
        <Pressable
            style={styles.containerStartScreen}
            onPress={() => navigation.navigate("login")}
        >
            <Image source={startGlow} style={styles.glowBackground} />

            <View style={styles.logoGroup}>
                <Text style={styles.brandTitle}>{"Sw    t Cherry"}</Text>
                <Image source={logoCherries} style={styles.logoCherries} />
            </View>

            <View style={styles.artworkStage}>
                <Image source={startSpoon} style={styles.spoonImage} />
                <Image source={crumb1} style={styles.crumb1} />
                <Image source={crumb2} style={styles.crumb2} />
                <Image source={crumb3} style={styles.crumb3} />
                <Image source={crumb4} style={styles.crumb4} />
                <Image source={crumb5} style={styles.crumb5} />
                <Image source={crumb6} style={styles.crumb6} />
                <Image source={startCake} style={styles.cakeImage} />
            </View>
        </Pressable>
    )
}
