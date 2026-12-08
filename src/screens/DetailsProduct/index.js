import { useState } from "react"
import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import detailsRedCherry from "../../assets/images/details-red-cherry.png"
import btnBackCircle from "../../assets/images/btn-back-circle.png"
import iconHeart from "../../assets/images/icon-heart.png"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { styles } from "./style"

export const DetailsProduct = ({ route }) => {
    const navigation = useNavigation()
    const [favorited, setFavorited] = useState(false)

    const product = route?.params?.product || {}
    const title = product.title || "Red cherry"
    const description =
        product.fullDescription ||
        product.description ||
        "Duas camadas macias de massa amanteigada de baunilha, recheadas e cobertas com creme artesanal aerado, calda brilhante de cerejas escuras no topo e cerejas frescas inteiras selecionadas."
    const weight = product.weight || "1,2 kg"
    const price = product.price || "R$ 80,00"
    const heroImage = product.heroImage || product.image || detailsRedCherry

    return (
        <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.containerDetailsProduct}
            bounces={false}
        >
            <View style={styles.heroWrapper}>
                <Image source={heroImage} style={styles.heroImage} />

                <Pressable
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    hitSlop={10}
                >
                    <Image source={btnBackCircle} style={styles.backIcon} />
                </Pressable>

                <View style={styles.dotsContainer}>
                    <View style={[styles.dot, styles.dotActive]} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                </View>
            </View>

            <View style={styles.detailsSheet}>
                <View style={styles.contentBlock}>
                    <View style={styles.titleRow}>
                        <Text style={styles.textTitle}>{title}</Text>
                        <Pressable
                            style={[styles.heartCircle, favorited && styles.heartCircleActive]}
                            onPress={() => setFavorited((prev) => !prev)}
                            hitSlop={8}
                        >
                            <Image source={iconHeart} style={styles.heartIcon} />
                        </Pressable>
                    </View>

                    <Text style={styles.textDescription}>{description}</Text>

                    <Text style={styles.textWeight}>Peso: {weight}</Text>

                    <Text style={styles.textPrice}>{price}</Text>
                </View>

                <ButtonPrimary
                    title="Comprar"
                    onPress={() => navigation.navigate("bag")}
                />
            </View>
        </ScrollView>
    )
}
