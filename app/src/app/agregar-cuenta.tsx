import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { AddAccountForm } from "@/components/accounts/AddAccountForm";
import { FormScrollView } from "@/components/ui/FormScrollView";
import { ScreenHeader } from "@/components/ui/ScreenHeader";

/**
 * Alta de cuenta desde el tab "Cuentas". Dentro del flujo de operación el
 * mismo formulario se muestra como hoja (AddAccountSheet), según el Figma.
 */
export default function AddAccountScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Agregar cuenta" />

      <FormScrollView contentContainerClassName="px-gutter pb-gutter pt-[8px]">
        <AddAccountForm onSaved={() => router.back()} />
      </FormScrollView>
    </SafeAreaView>
  );
}
