import { Image, TextInput, View } from "react-native"
import iconSearch from "../../assets/images/icon-search.png"
import { colors } from "../../themes/colors"
import { styles } from "./style"

export const SearchBar = ({ value, onChangeText, onSubmitEditing }) => {
    return (
        <View style={styles.containerSearch}>
            <Image source={iconSearch} style={styles.iconSearch} />
            <TextInput
                style={styles.input}
                placeholder="Buscar produto...."
                placeholderTextColor={colors.colorPlaceholder}
                value={value}
                onChangeText={onChangeText}
                onSubmitEditing={onSubmitEditing}
                returnKeyType="search"
            />
        </View>
    )
}
