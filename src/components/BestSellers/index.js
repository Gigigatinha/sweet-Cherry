import { useState } from "react"
import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import productDarkCherry from "../../assets/images/product-dark-cherry.png"
import productSweetChristmas from "../../assets/images/product-sweet-christmas.png"
import productRedCherry from "../../assets/images/product-red-cherry.png"
import iconHeart from "../../assets/images/icon-heart.png"
import arrowRight from "../../assets/images/arrow-right.png"
import { styles } from "./style"

const bestSellers = [
    {
        id: "dark-cherry",
        title: "Dark cherry",
        price: "R$ 95,00",
        weight: "1,2 kg",
        description: "Massa de chocolate intenso, recheio cremoso de chocolate e cobertura de ganache brilhante.",
        image: productDarkCherry,
    },
    {
        id: "sweet-christmas",
        title: "Sweet christmas",
        price: "R$ 120,00",
        weight: "800 g",
        description: "Caixa natalina especial Sweet Cherry com biscoitos amanteigados e doces artesanais.",
        image: productSweetChristmas,
    },
    {
        id: "red-cherry",
        title: "Red cherry",
        price: "R$ 80,00",
        weight: "1,2 kg",
        description: "Duas camadas macias de massa amanteigada de baunilha, recheadas e cobertas com creme artesanal aerado, calda brilhante de cerejas escuras no topo e cerejas frescas inteiras selecionadas.",
        image: productRedCherry,
    },
]

export const BestSellers = () => {
    const navigation = useNavigation()
    const [favorites, setFavorites] = useState({})

    const toggleFavorite = (id) => {
        setFavorites((prev) => ({ ...prev, [id]: !prev[id] }))
    }

    return (
        <View style={styles.containerBestSellers}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>Mais  vendidos</Text>
                <View style={styles.dividerLine} />
            </View>

            <View style={styles.carouselWrapper}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {bestSellers.map((item) => (
                        <Pressable
                            key={item.id}
                            style={styles.card}
                            onPress={() => navigation.navigate("details", { product: item })}
                        >
                            <Image source={item.image} style={styles.cardImage} />

                            <Pressable
                                style={[styles.heartBadge, favorites[item.id] && styles.heartBadgeActive]}
                                onPress={() => toggleFavorite(item.id)}
                                hitSlop={8}
                            >
                                <Image source={iconHeart} style={styles.heartIcon} />
                            </Pressable>

                            <View style={styles.cardFooter}>
                                <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
                                <Pressable
                                    style={styles.btnDetails}
                                    onPress={() => navigation.navigate("details", { product: item })}
                                >
                                    <Text style={styles.txtBtnDetails}>Ver detalhes</Text>
                                </Pressable>
                            </View>
                        </Pressable>
                    ))}
                </ScrollView>

                <Pressable
                    style={styles.arrowButton}
                    onPress={() => navigation.navigate("products")}
                    hitSlop={10}
                >
                    <Image source={arrowRight} style={styles.arrowIcon} />
                </Pressable>
            </View>
        </View>
    )
}
