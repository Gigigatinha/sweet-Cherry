import { useState } from "react"
import { ScrollView, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { Header } from "../../components/Header"
import { SearchBar } from "../../components/SearchBar"
import { CardProduct } from "../../components/CardProduct"
import productDarkCherry from "../../assets/images/product-dark-cherry.png"
import productRedCherry from "../../assets/images/product-red-cherry.png"
import productVelvetLatte from "../../assets/images/product-velvet-latte.png"
import productCherryDream from "../../assets/images/product-cherry-dream.png"
import detailsRedCherry from "../../assets/images/details-red-cherry.png"
import { styles } from "./style"

const productsList = [
    {
        id: "1",
        title: "Dark cherry",
        description: "Massa de chocolate, recheio de chocolate e cobertura de ganache.",
        price: "R$ 95,00",
        weight: "1,2 kg",
        image: productDarkCherry,
    },
    {
        id: "2",
        title: "Red cherry",
        description: "Bolo de massa branca , com camadas de creme branco e cerejas com chantilly.",
        price: "R$ 80,00",
        weight: "1,2 kg",
        image: productRedCherry,
        heroImage: detailsRedCherry,
        fullDescription: "Duas camadas macias de massa amanteigada de baunilha, recheadas e cobertas com creme artesanal aerado, calda brilhante de cerejas escuras no topo e cerejas frescas inteiras selecionadas.",
    },
    {
        id: "3",
        title: "Velvet latte",
        description: "Café espresso, combinado com leite e um toque de chocolate meio amargo.",
        price: "R$ 10,00",
        weight: "300 ml",
        image: productVelvetLatte,
    },
    {
        id: "4",
        title: "Cherry dream",
        description: "Sorvete de baunilha batido com calda artesanal de cereja com uma camada de chantilly.",
        price: "R$ 14,90",
        weight: "369 ml",
        image: productCherryDream,
    },
    {
        id: "5",
        title: "Dark cherry",
        description: "Massa de chocolate, recheio de chocolate e cobertura de ganache.",
        price: "R$ 95,00",
        weight: "1,2 kg",
        image: productVelvetLatte,
    },
    {
        id: "6",
        title: "Cherry dream",
        description: "Massa de chocolate, recheio de chocolate e cobertura de ganache.",
        price: "R$ 95,00",
        weight: "369 ml",
        image: productCherryDream,
    },
]

export const ProductsScreen = ({ route }) => {
    const navigation = useNavigation()
    const [search, setSearch] = useState(route?.params?.search || "")

    const filteredProducts = productsList.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.containerProductsScreen}
                showsVerticalScrollIndicator={false}
            >
                <Header />

                <SearchBar value={search} onChangeText={setSearch} />

                <View style={styles.headerRow}>
                    <Text style={styles.titleSection}>Nossa vitrine</Text>
                    <View style={styles.dividerLine} />
                </View>

                <View style={styles.containerProducts}>
                    {filteredProducts.map((item) => (
                        <CardProduct
                            key={item.id}
                            image={item.image}
                            title={item.title}
                            description={item.description}
                            price={item.price}
                            onPress={() => navigation.navigate("details", { product: item })}
                            onBagPress={() => navigation.navigate("bag")}
                        />
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
