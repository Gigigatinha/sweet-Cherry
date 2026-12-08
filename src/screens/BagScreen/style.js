import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    containerBagScreen: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 30,
        paddingTop: 18,
        paddingBottom: 24,
        position: "relative",
    },
    backButton: {
        position: "absolute",
        left: 35,
    },
    arrowIcon: {
        width: 28,
        height: 22,
        resizeMode: "contain",
    },
    headerTitle: {
        fontFamily: fonts.fontTitleBold,
        fontSize: 40,
        color: colors.colorCherryRed,
    },
    itemsScroll: {
        flex: 1,
    },
    itemsList: {
        paddingHorizontal: 20,
        gap: 15,
        paddingBottom: 16,
    },
    cardItem: {
        height: 184,
        borderWidth: 1,
        borderColor: colors.colorBorderLight,
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical: 20,
        flexDirection: "row",
        alignItems: "center",
        gap: 17,
    },
    thumbWrapper: {
        width: 126,
        height: 128,
        borderRadius: 20,
        backgroundColor: colors.colorEspresso,
        overflow: "hidden",
    },
    thumbImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    itemInfo: {
        flex: 1,
        height: 136,
        justifyContent: "space-between",
    },
    itemTopRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    itemCategory: {
        fontFamily: fonts.fontBody,
        fontWeight: "500",
        fontSize: 16,
        color: colors.colorCherryRed,
    },
    removeBtn: {
        fontFamily: fonts.fontBody,
        fontSize: 22,
        color: colors.colorGray,
        lineHeight: 24,
    },
    itemTitle: {
        fontFamily: fonts.fontBody,
        fontWeight: "500",
        fontSize: 20,
        lineHeight: 27,
        color: colors.colorBlack,
    },
    itemMeasure: {
        fontFamily: fonts.fontBody,
        fontWeight: "500",
        fontSize: 20,
        lineHeight: 27,
        color: colors.colorMuted,
    },
    itemBottomRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    itemPrice: {
        fontFamily: fonts.fontBody,
        fontWeight: "600",
        fontSize: 18,
        color: colors.colorBlack,
    },
    stepper: {
        width: 100,
        height: 30,
        borderWidth: 1,
        borderColor: colors.colorBorderLight,
        borderRadius: 20,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
    },
    stepperBtn: {
        paddingHorizontal: 8,
    },
    stepperText: {
        fontFamily: fonts.fontBody,
        fontWeight: "600",
        fontSize: 18,
        color: colors.colorBlack,
    },
    stepperQty: {
        fontFamily: fonts.fontBody,
        fontWeight: "600",
        fontSize: 16,
        color: colors.colorBlack,
    },
    summaryContainer: {
        backgroundColor: colors.colorCream,
        paddingHorizontal: 30,
        paddingTop: 12,
        paddingBottom: 25,
        gap: 14,
    },
    dividerLine: {
        height: 1,
        backgroundColor: colors.colorBorderLight,
    },
    summaryRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 10,
    },
    summaryLabel: {
        fontFamily: fonts.fontBody,
        fontWeight: "500",
        fontSize: 20,
        color: colors.colorCherryRed,
    },
    summaryValue: {
        fontFamily: fonts.fontBody,
        fontWeight: "600",
        fontSize: 16,
        color: colors.colorBlack,
    },
    totalRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 6,
        marginBottom: 10,
    },
    totalLabel: {
        fontFamily: fonts.fontBody,
        fontWeight: "600",
        fontSize: 32,
        color: colors.colorCherryRed,
    },
    totalValue: {
        fontFamily: fonts.fontBody,
        fontWeight: "600",
        fontSize: 24,
        color: colors.colorBlack,
    },
})
