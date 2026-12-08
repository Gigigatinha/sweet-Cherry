import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import bannerNatal from "../../assets/images/banner-natal.png"
import bannerGlow from "../../assets/images/banner-glow.png"
import { styles } from "./style"

export const PromoBanner = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.containerBanner}>
            <Image source={bannerNatal} style={styles.bannerImage} />
            <Image source={bannerGlow} style={styles.bannerGlow} />

            <View style={styles.contentLeft}>
                <Text style={styles.titleBanner}>
                    O encanto do Natal está nos detalhes.
                </Text>
                <Text style={styles.subtitleBanner}>
                    Celebre momentos especiais com Sweet Cherry.
                </Text>

                <Pressable
                    style={styles.btnBanner}
                    onPress={() => navigation.navigate("products", { category: "Natal" })}
                >
                    <Text style={styles.txtBtnBanner}>Conheça a edição</Text>
                </Pressable>
            </View>

            <View style={styles.dotsContainer}>
                <View style={[styles.dot, styles.dotActive]} />
                <View style={styles.dot} />
                <View style={styles.dot} />
                <View style={styles.dot} />
            </View>
        </View>
    )
}
