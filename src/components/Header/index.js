import { Image, Pressable, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import iconMenu from "../../assets/images/icon-menu.png"
import logoSc from "../../assets/images/logo-sc.png"
import iconBag from "../../assets/images/icon-bag-header.png"
import { styles } from "./style"

export const Header = ({ onMenuPress }) => {
    const navigation = useNavigation()

    return (
        <View style={styles.containerHeader}>
            <Pressable onPress={onMenuPress || (() => navigation.navigate("products"))} hitSlop={10}>
                <Image source={iconMenu} style={styles.iconMenu} />
            </Pressable>

            <Pressable onPress={() => navigation.navigate("home")}>
                <Image source={logoSc} style={styles.logo} />
            </Pressable>

            <Pressable onPress={() => navigation.navigate("bag")} hitSlop={10}>
                <Image source={iconBag} style={styles.iconBag} />
            </Pressable>
        </View>
    )
}
