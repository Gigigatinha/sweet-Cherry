import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    scrollContainer: {
        flex: 1,
        backgroundColor: colors.colorBurgundy,
    },
    containerLoginScreen: {
        flexGrow: 1,
        backgroundColor: colors.colorBurgundy,
        paddingBottom: 40,
    },
    bannerImage: {
        width: "100%",
        height: 365,
        resizeMode: "cover",
    },
    glowDivider: {
        width: "100%",
        height: 22,
        resizeMode: "stretch",
        marginTop: 22,
    },
    formContainer: {
        paddingHorizontal: 49,
        paddingTop: 24,
        alignItems: "center",
    },
    title: {
        fontFamily: fonts.fontTitleBold,
        fontSize: 32,
        color: colors.colorBeige,
        marginBottom: 28,
    },
    input: {
        width: "100%",
        height: 48,
        borderWidth: 1,
        borderColor: colors.colorCream,
        borderRadius: 15,
        paddingHorizontal: 14,
        fontFamily: fonts.fontTitle,
        fontSize: 16,
        color: colors.colorBeige,
    },
    passwordInput: {
        marginTop: 25,
    },
    forgotWrapper: {
        alignSelf: "flex-start",
        marginTop: 10,
        marginBottom: 25,
    },
    forgotText: {
        fontFamily: fonts.fontTitle,
        fontSize: 15,
        color: colors.colorBeige,
        textDecorationLine: "underline",
    },
    btnLogin: {
        width: "100%",
        height: 48,
        backgroundColor: colors.colorSand,
        opacity: 0.9,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: colors.colorBlack,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 2,
        elevation: 4,
    },
    txtBtnLogin: {
        fontFamily: fonts.fontTitleBold,
        fontSize: 20,
        color: colors.colorDarkWine,
    },
    dividerRow: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        marginTop: 20,
        marginBottom: 20,
        gap: 10,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: colors.colorBeige,
    },
    dividerText: {
        fontFamily: fonts.fontTitle,
        fontSize: 16,
        color: colors.colorBeige,
    },
    socialRow: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 30,
        width: "100%",
    },
    socialBtn: {
        width: 128,
        height: 48,
        borderWidth: 1,
        borderColor: colors.colorDustySand,
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    googleIcon: {
        width: 22,
        height: 22,
        resizeMode: "contain",
    },
    appleIcon: {
        width: 24,
        height: 24,
        resizeMode: "contain",
    },
    socialText: {
        fontFamily: fonts.fontInter,
        fontWeight: "600",
        fontSize: 16,
        color: colors.colorDustySand,
    },
})
