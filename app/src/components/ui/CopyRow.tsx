import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";

interface CopyRowProps {
  label: string;
  value: string;
  /** Algunos datos del diseño (titular, tipo de cuenta) no se copian. */
  copyable?: boolean;
}

const COLOR_GRAY_60 = "#686868";
const COLOR_SUCCESS = "#05BE50";
const FEEDBACK_MS = 1500;

export function CopyRow({ label, value, copyable = true }: CopyRowProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await Clipboard.setStringAsync(value);
    setCopied(true);
    setTimeout(() => setCopied(false), FEEDBACK_MS);
  }

  return (
    <View>
      <Text variant="b3-app/bold" className="text-gray-60">
        {label}
      </Text>

      <View className="flex-row items-center gap-[8px]">
        <Text variant="b2-app/bold" className="text-secondary pl-2">
          {value}
        </Text>

        {copyable && (
          <Pressable
            onPress={handleCopy}
            hitSlop={8}
            accessibilityLabel={`Copiar ${label}`}
          >
            <Ionicons
              name={copied ? "checkmark" : "copy-outline"}
              size={16}
              color={copied ? COLOR_SUCCESS : COLOR_GRAY_60}
              style={copied ? { } : {transform: [{ rotateY: "180deg" }] }}
            />
          </Pressable>
        )}
      </View>
    </View>
  );
}
