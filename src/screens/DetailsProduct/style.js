import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    scroll: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    containerDetailsProduct: {
        flexGrow: 1,
        backgroundColor: colors.colorCream,
    },
    heroWrapper: {
        width: "100%",
        height: 530,
        position: "relative",
    },
    heroImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    backButton: {
        position: "absolute",
        top: 45,
        left: 20,
        zIndex: 2,
    },
    backIcon: {
        width: 62,
        height: 62,
        resizeMode: "contain",
    },
    dotsContainer: {
        position: "absolute",
        bottom: 65,
        alignSelf: "center",
        flexDirection: "row",
        gap: 10,
    },
    dot: {
        width: 17,
        height: 17,
        borderRadius: 8.5,
        backgroundColor: "rgba(255, 255, 255, 0.45)",
    },
    dotActive: {
        backgroundColor: colors.colorCherryRed,
    },
    detailsSheet: {
        flex: 1,
        marginTop: -49,
        backgroundColor: colors.colorCream,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        paddingHorizontal: 20,
        paddingTop: 26,
        paddingBottom: 25,
        justifyContent: "space-between",
        gap: 24,
    },
    contentBlock: {
        gap: 14,
    },
    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    textTitle: {
        fontFamily: fonts.fontTitleBold,
        fontSize: 40,
        color: colors.colorCherryRed,
        flex: 1,
    },
    heartCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: colors.colorCherryRed,
        alignItems: "center",
        justifyContent: "center",
    },
    heartCircleActive: {
        backgroundColor: colors.colorDarkWine,
    },
    heartIcon: {
        width: 30,
        height: 26,
        resizeMode: "contain",
    },
    textDescription: {
        fontFamily: fonts.fontBody,
        fontSize: 18,
        lineHeight: 23,
        color: colors.colorCherryRed,
    },
    textWeight: {
        fontFamily: fonts.fontBody,
        fontWeight: "600",
        fontSize: 18,
        color: colors.colorCherryRed,
    },
    textPrice: {
        fontFamily: fonts.fontBody,
        fontWeight: "600",
        fontSize: 32,
        color: colors.colorCherryRed,
    },
})
