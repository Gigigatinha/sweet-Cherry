import { useState } from "react"
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import loginBanner from "../../assets/images/login-banner.png"
import loginLine from "../../assets/images/login-line.png"
import iconGoogle from "../../assets/images/icon-google.png"
import iconApple from "../../assets/images/icon-apple.png"
import { colors } from "../../themes/colors"
import { styles } from "./style"

export const LoginScreen = () => {
    const navigation = useNavigation()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    return (
        <ScrollView
            style={styles.scrollContainer}
            contentContainerStyle={styles.containerLoginScreen}
            bounces={false}
        >
            <Image source={loginBanner} style={styles.bannerImage} />
            <Image source={loginLine} style={styles.glowDivider} />

            <View style={styles.formContainer}>
                <Text style={styles.title}>Log in</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Seu E-mail"
                    placeholderTextColor={colors.colorBeige}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />

                <TextInput
                    style={[styles.input, styles.passwordInput]}
                    placeholder="Sua senha"
                    placeholderTextColor={colors.colorBeige}
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <Pressable style={styles.forgotWrapper}>
                    <Text style={styles.forgotText}>Esqueceu a senha?</Text>
                </Pressable>

                <Pressable
                    style={styles.btnLogin}
                    onPress={() => navigation.navigate("home")}
                >
                    <Text style={styles.txtBtnLogin}>Entrar</Text>
                </Pressable>

                <View style={styles.dividerRow}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>ou continue com</Text>
                    <View style={styles.dividerLine} />
                </View>

                <View style={styles.socialRow}>
                    <Pressable
                        style={styles.socialBtn}
                        onPress={() => navigation.navigate("home")}
                    >
                        <Image source={iconGoogle} style={styles.googleIcon} />
                        <Text style={styles.socialText}>Google</Text>
                    </Pressable>

                    <Pressable
                        style={styles.socialBtn}
                        onPress={() => navigation.navigate("home")}
                    >
                        <Image source={iconApple} style={styles.appleIcon} />
                        <Text style={styles.socialText}>Apple</Text>
                    </Pressable>
                </View>
            </View>
        </ScrollView>
    )
}
