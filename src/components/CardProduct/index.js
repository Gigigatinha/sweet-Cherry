import { useState } from "react"
import { Image, Pressable, Text, View } from "react-native"
import iconHeart from "../../assets/images/icon-heart.png"
import iconBagCard from "../../assets/images/icon-bag-card.png"
import { styles } from "./style"

export const CardProduct = ({ image, title, description, price, onPress, onBagPress }) => {
    const [favorited, setFavorited] = useState(false)

    return (
        <Pressable style={styles.cardContainer} onPress={onPress}>
            <View style={styles.imageWrapper}>
                <Image source={image} style={styles.imgProduct} />

                <Pressable
                    style={[styles.circleBtn, styles.heartBtn, favorited && styles.heartBtnActive]}
                    onPress={() => setFavorited((prev) => !prev)}
                    hitSlop={8}
                >
                    <Image source={iconHeart} style={styles.iconHeart} />
                </Pressable>
            </View>

            <View style={styles.cardBody}>
                <View style={styles.textGroup}>
                    <Text style={styles.titleProduct} numberOfLines={1}>{title}</Text>
                    <Text style={styles.descriptionProduct} numberOfLines={3}>{description}</Text>
                </View>

                <View style={styles.footerRow}>
                    <Text style={styles.priceProduct}>{price}</Text>
                    <Pressable style={styles.circleBtn} onPress={onBagPress || onPress} hitSlop={8}>
                        <Image source={iconBagCard} style={styles.iconBag} />
                    </Pressable>
                </View>
            </View>
        </Pressable>
    )
}
