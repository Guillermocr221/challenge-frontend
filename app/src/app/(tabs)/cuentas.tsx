import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FlatList, Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";
import { bankById } from "@/mocks/banks";
import { useAccountsStore } from "@/store/accounts";
import { maskAccount } from "@/utils/format";

const ACCOUNT_TYPE_LABEL = { savings: "Ahorros", checking: "Corriente" } as const;
const COLOR_SECONDARY = "#060F26";

export default function CuentasScreen() {
  const router = useRouter();
  const accounts = useAccountsStore((state) => state.accounts);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="h-[48px] items-center justify-center">
        <Text variant="b1-app/semibold" className="text-secondary">
          Mis cuentas
        </Text>
      </View>

      <FlatList
        data={accounts}
        keyExtractor={(account) => account.id}
        contentContainerClassName="gap-[12px] px-gutter pb-gutter"
        ListEmptyComponent={
          <Text variant="b2-app/regular" className="py-[24px] text-center text-gray-40">
            Aún no tienes cuentas registradas.
          </Text>
        }
        renderItem={({ item }) => (
          <Card>
            <Text variant="b1-app/semibold" className="text-secondary">
              {`${item.alias} - ${bankById(item.bankId)?.alias ?? "Banco"} - ${item.currency}`}
            </Text>
            <Text variant="b3-app/regular" className="mt-[4px] text-gray-40">
              {`${ACCOUNT_TYPE_LABEL[item.type]} · ${maskAccount(item.accountNumber)}`}
            </Text>
          </Card>
        )}
        ListFooterComponent={
          <Pressable
            onPress={() => router.push("/agregar-cuenta")}
            className="mt-[12px] flex-row items-center gap-[12px]"
          >
            <View className="h-[40px] w-[40px] items-center justify-center rounded-control border border-gray-25">
              <Ionicons name="add" size={24} color={COLOR_SECONDARY} />
            </View>
            <Text variant="b1-app/regular" className="text-secondary">
              Agregar cuenta
            </Text>
          </Pressable>
        }
      />
    </SafeAreaView>
  );
}
