import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    cardContainer: {
        width: 180,
        height: 238,
        borderRadius: 20,
        backgroundColor: colors.colorEspresso,
        overflow: "hidden",
    },
    imageWrapper: {
        width: "100%",
        height: 146,
    },
    imgProduct: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    circleBtn: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: colors.colorOverlayCircle,
        alignItems: "center",
        justifyContent: "center",
    },
    heartBtn: {
        position: "absolute",
        top: 8,
        right: 10,
    },
    heartBtnActive: {
        backgroundColor: colors.colorCherryRed,
    },
    iconHeart: {
        width: 18,
        height: 16,
        resizeMode: "contain",
    },
    cardBody: {
        flex: 1,
        paddingHorizontal: 9,
        paddingTop: 6,
        paddingBottom: 9,
        justifyContent: "space-between",
    },
    textGroup: {
        gap: 2,
    },
    titleProduct: {
        fontSize: 18,
        fontFamily: fonts.fontTitleBold,
        color: colors.colorBeige,
    },
    descriptionProduct: {
        fontSize: 10,
        fontFamily: fonts.fontBody,
        color: colors.colorBeige,
        lineHeight: 12,
    },
    footerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    priceProduct: {
        fontSize: 12,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.colorBeige,
    },
    iconBag: {
        width: 17,
        height: 20,
        resizeMode: "contain",
    },
})
