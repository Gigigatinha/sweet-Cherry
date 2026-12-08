import { useState } from "react"
import { ScrollView } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { Header } from "../../components/Header"
import { SearchBar } from "../../components/SearchBar"
import { PromoBanner } from "../../components/PromoBanner"
import { MenuCategories } from "../../components/MenuCategories"
import { BestSellers } from "../../components/BestSellers"
import { styles } from "./style"

export const HomeScreen = () => {
    const navigation = useNavigation()
    const [search, setSearch] = useState("")

    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.containerHomeScreen}
                showsVerticalScrollIndicator={false}
            >
                <Header />

                <SearchBar
                    value={search}
                    onChangeText={setSearch}
                    onSubmitEditing={() => navigation.navigate("products", { search })}
                />

                <PromoBanner />

                <MenuCategories />

                <BestSellers />
            </ScrollView>
        </SafeAreaView>
    )
}
