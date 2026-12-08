import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerSearch: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.colorSand,
        borderWidth: 1,
        borderColor: colors.colorBorderLight,
        borderRadius: 20,
        height: 40,
        marginHorizontal: 20,
        paddingHorizontal: 15,
        gap: 12,
    },
    iconSearch: {
        width: 21,
        height: 21,
        resizeMode: "contain",
    },
    input: {
        flex: 1,
        fontFamily: fonts.fontInter,
        fontSize: 14,
        color: colors.colorDarkWine,
        paddingVertical: 0,
    },
})
