import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import { BookOpen } from "lucide-react-native";
import { router, usePathname } from "expo-router";
import { useAuth } from "../../context/auth";

export default function Header() {
  const { isAuthenticated, logout } = useAuth();
  const pathname = usePathname();

  return (
    <View style={styles.header}>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.logoContainer}
          disabled={pathname === "/roadmap" || pathname === "/"}
          onPress={() => {
            if (isAuthenticated) {
              router.push("/roadmap");
            } else {
              router.push("/");
            }
          }}
        >
          <BookOpen size={26} color="#3D84F6" />

          <Text style={styles.logo}>StudyPath</Text>
        </TouchableOpacity>

        {pathname !== "/auth" ? (
          !isAuthenticated ? (
            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => router.push("/auth")}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.loginButton}
              onPress={async () => {
                await logout();
                router.push("/");
              }}
            >
              <Text style={styles.loginButtonText}>Logout</Text>
            </TouchableOpacity>
          )
        ) : (
          <TouchableOpacity
            style={{ alignSelf: "center", marginRight: 14 }}
            onPress={() => {
              router.push("/");
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: 600 }}>← Voltar</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 65,
    width: "100%",
    backgroundColor: "white",
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    paddingVertical: 14,
    alignItems: "center",
    paddingHorizontal: 40,
    justifyContent: "center",
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 1350,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  loginButton: {
    borderRadius: 8,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    boxShadow: "0px 0px 2px rgba(0, 0, 0, 0.4)",
  },
  loginButtonText: {
    color: "black",
    fontWeight: 600,
    fontSize: 14,
  },
});
