import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerMenu: {
        gap: 10,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: 20,
        paddingRight: 12,
        gap: 10,
    },
    sectionTitle: {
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
    categoriesRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 29,
    },
    categoryItem: {
        alignItems: "center",
        gap: 4,
    },
    circle: {
        width: 55,
        height: 55,
        borderRadius: 27.5,
        backgroundColor: colors.colorCherryRed,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
    },
    iconBolos: {
        width: 41,
        height: 41,
        resizeMode: "contain",
    },
    iconBebidas: {
        width: 26,
        height: 52,
        resizeMode: "contain",
    },
    iconCupcake: {
        width: 31,
        height: 44,
        resizeMode: "contain",
    },
    iconNatal: {
        width: 34,
        height: 41,
        resizeMode: "contain",
    },
    iconOutros: {
        width: 40,
        height: 40,
        resizeMode: "contain",
    },
    categoryLabel: {
        fontFamily: fonts.fontTitle,
        fontSize: 16,
        color: colors.colorCherryRed,
    },
})
