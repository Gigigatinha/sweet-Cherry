import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import catBolos from "../../assets/images/cat-bolos.png"
import catBebidas from "../../assets/images/cat-bebidas.png"
import catCupcake from "../../assets/images/cat-cupcake.png"
import catNatal from "../../assets/images/cat-natal.png"
import catOutros from "../../assets/images/cat-outros.png"
import { styles } from "./style"

const categories = [
    { id: "bolos", label: "Bolos", image: catBolos, iconStyle: styles.iconBolos },
    { id: "bebidas", label: "Bebidas", image: catBebidas, iconStyle: styles.iconBebidas },
    { id: "cupcake", label: "Cupcake", image: catCupcake, iconStyle: styles.iconCupcake },
    { id: "natal", label: "Natal", image: catNatal, iconStyle: styles.iconNatal },
    { id: "outros", label: "Outros", image: catOutros, iconStyle: styles.iconOutros },
]

export const MenuCategories = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.containerMenu}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>Menu</Text>
                <View style={styles.dividerLine} />
            </View>

            <View style={styles.categoriesRow}>
                {categories.map((cat) => (
                    <Pressable
                        key={cat.id}
                        style={styles.categoryItem}
                        onPress={() => navigation.navigate("products", { category: cat.label })}
                    >
                        <View style={styles.circle}>
                            <Image source={cat.image} style={cat.iconStyle} />
                        </View>
                        <Text style={styles.categoryLabel}>{cat.label}</Text>
                    </Pressable>
                ))}
            </View>
        </View>
    )
}
