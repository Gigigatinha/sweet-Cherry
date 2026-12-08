import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    scroll: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    containerProductsScreen: {
        backgroundColor: colors.colorCream,
        gap: 20,
        paddingBottom: 32,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: 25,
        paddingRight: 12,
        gap: 10,
    },
    titleSection: {
        fontFamily: fonts.fontScript,
        fontSize: 48,
        color: colors.colorMocha,
        lineHeight: 58,
    },
    dividerLine: {
        flex: 1,
        height: 1.5,
        backgroundColor: colors.colorMocha,
        marginTop: 14,
    },
    containerProducts: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        paddingHorizontal: 23,
        rowGap: 36,
    },
})
