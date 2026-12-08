import { useState } from "react"
import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import bagRedCherry from "../../assets/images/bag-red-cherry.png"
import bagCherryDream from "../../assets/images/bag-cherry-dream.png"
import arrowBack from "../../assets/images/arrow-back.png"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { styles } from "./style"

const initialItems = [
    {
        id: "red-cherry",
        category: "Bolo",
        title: "Red cherry",
        measure: "1,2 kg",
        price: 80.0,
        quantity: 1,
        image: bagRedCherry,
    },
    {
        id: "cherry-dream",
        category: "Milk-shake",
        title: "Cherry dream",
        measure: "369 ml",
        price: 14.9,
        quantity: 1,
        image: bagCherryDream,
    },
]

const formatPrice = (value) => {
    return `R$ ${value.toFixed(2).replace(".", ",")}`
}

export const BagScreen = () => {
    const navigation = useNavigation()
    const [items, setItems] = useState(initialItems)

    const updateQuantity = (id, delta) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        )
    }

    const removeItem = (id) => {
        setItems((prev) => prev.filter((item) => item.id !== id))
    }

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const shipping = items.length > 0 ? 10.0 : 0
    const total = subtotal + shipping

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <View style={styles.containerBagScreen}>
                <View style={styles.headerRow}>
                    <Pressable
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                        hitSlop={10}
                    >
                        <Image source={arrowBack} style={styles.arrowIcon} />
                    </Pressable>
                    <Text style={styles.headerTitle}>Minha sacola</Text>
                </View>

                <ScrollView
                    style={styles.itemsScroll}
                    contentContainerStyle={styles.itemsList}
                    showsVerticalScrollIndicator={false}
                >
                    {items.map((item) => (
                        <View key={item.id} style={styles.cardItem}>
                            <View style={styles.thumbWrapper}>
                                <Image source={item.image} style={styles.thumbImage} />
                            </View>

                            <View style={styles.itemInfo}>
                                <View style={styles.itemTopRow}>
                                    <Text style={styles.itemCategory}>{item.category}</Text>
                                    <Pressable onPress={() => removeItem(item.id)} hitSlop={8}>
                                        <Text style={styles.removeBtn}>x</Text>
                                    </Pressable>
                                </View>

                                <View>
                                    <Text style={styles.itemTitle}>{item.title}</Text>
                                    <Text style={styles.itemMeasure}>{item.measure}</Text>
                                </View>

                                <View style={styles.itemBottomRow}>
                                    <Text style={styles.itemPrice}>
                                        {formatPrice(item.price)}
                                    </Text>

                                    <View style={styles.stepper}>
                                        <Pressable
                                            style={styles.stepperBtn}
                                            onPress={() => updateQuantity(item.id, -1)}
                                            hitSlop={6}
                                        >
                                            <Text style={styles.stepperText}>-</Text>
                                        </Pressable>
                                        <Text style={styles.stepperQty}>{item.quantity}</Text>
                                        <Pressable
                                            style={styles.stepperBtn}
                                            onPress={() => updateQuantity(item.id, 1)}
                                            hitSlop={6}
                                        >
                                            <Text style={styles.stepperText}>+</Text>
                                        </Pressable>
                                    </View>
                                </View>
                            </View>
                        </View>
                    ))}
                </ScrollView>

                <View style={styles.summaryContainer}>
                    <View style={styles.dividerLine} />

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Subtotal</Text>
                        <Text style={styles.summaryValue}>{formatPrice(subtotal)}</Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Frete</Text>
                        <Text style={styles.summaryValue}>{formatPrice(shipping)}</Text>
                    </View>

                    <View style={styles.dividerLine} />

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>{formatPrice(total)}</Text>
                    </View>

                    <ButtonPrimary
                        title="Finalizar compra"
                        onPress={() => navigation.navigate("home")}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}
