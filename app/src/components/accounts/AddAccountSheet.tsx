import { KeyboardAvoidingView, Modal, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AddAccountForm } from "@/components/accounts/AddAccountForm";
import { FormScrollView } from "@/components/ui/FormScrollView";
import type { BankAccount } from "@/types/domain";
import type { Currency } from "@/types/exchange";

interface AddAccountSheetProps {
  visible: boolean;
  onClose: () => void;
  currency?: Currency;
  onSaved: (account: BankAccount) => void;
}

export function AddAccountSheet({
  visible,
  onClose,
  currency,
  onSaved,
}: AddAccountSheetProps) {
  const { bottom } = useSafeAreaInsets();

  return (
    // Sin statusBarTranslucent: con él Android no redimensiona la Modal y el
    // teclado tapa los campos.
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      {/* Una Modal no se redimensiona con el teclado en Android, por eso aquí
          sí hace falta KeyboardAvoidingView además del scroll. */}
      <KeyboardAvoidingView className="flex-1" behavior="padding">
        <Pressable className="flex-1 justify-end bg-black/40" onPress={onClose}>
          <Pressable
            onPress={() => {}}
            className="max-h-[92%] rounded-t-card bg-white"
          >
            <FormScrollView
              contentContainerClassName="px-gutter pt-gutter"
              contentContainerStyle={{ paddingBottom: bottom + 24 }}
              // La hoja ya tiene su propio KeyboardAvoidingView arriba.
              avoidKeyboard={false}
            >
              <AddAccountForm currency={currency} onSaved={onSaved} />
            </FormScrollView>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}
