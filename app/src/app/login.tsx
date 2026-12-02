import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { ErrorSheet } from "@/components/ui/ErrorSheet";
import { FormScrollView } from "@/components/ui/FormScrollView";
import { Input } from "@/components/ui/Input";
import { Logo } from "@/components/ui/Logo";
import { Text } from "@/components/ui/Text";
import { useSessionStore } from "@/store/session";
import { HOME_ROUTE } from "@/utils/routes";
import { loginSchema, type LoginForm } from "@/utils/validation";

export default function LoginScreen() {
  const [rememberMe, setRememberMe] = useState(false);
  const signIn = useSessionStore((state) => state.signIn);
  const status = useSessionStore((state) => state.status);
  const error = useSessionStore((state) => state.error);
  const clearError = useSessionStore((state) => state.clearError);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginForm>({
    resolver: yupResolver(loginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginForm) {
    const success = await signIn(values);
    if (success) router.replace(HOME_ROUTE);
  }

  const isLoading = status === "loading";

  return (
    <SafeAreaView className="flex-1 bg-white">
      <FormScrollView contentContainerClassName="flex-grow px-gutter pb-gutter">
        <View className="items-center pt-[48px]">
          <Logo />
        </View>

        <Text
          variant="b1-app/semibold"
          className="mt-[24px] text-center text-secondary"
        >
          Inicia sesión
        </Text>

        <View className="mt-[32px] gap-[16px]">
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Correo electrónico"
                placeholder="Escribe tu correo"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.email?.message}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Contraseña"
                placeholder="Escribe tu contraseña"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.password?.message}
                autoCapitalize="none"
                autoComplete="password"
                isPassword
              />
            )}
          />
        </View>

        <View className="mt-[16px] flex-row items-center justify-between">
          <Checkbox
            checked={rememberMe}
            onChange={setRememberMe}
            label="Recordarme"
          />

          <Pressable hitSlop={8}>
            <Text variant="b3-app/medium" className="text-gray-60 underline">
              ¿Olvidaste tu contraseña?
            </Text>
          </Pressable>
        </View>

        <View className="mt-auto gap-[16px] pt-[32px] mb-[32px]">
          <Button
            title={isLoading ? "INGRESANDO..." : "INICIA SESIÓN"}
            disabled={!isValid || isLoading}
            onPress={() => handleSubmit(onSubmit)()}
          />

          <Pressable
            onPress={() => router.push("/completa-tus-datos")}
            hitSlop={8}
          >
            <Text
              variant="b2-app/regular"
              className="text-center text-secondary"
            >
              ¿No tienes cuenta?{" "}
              <Text variant="b2-app/medium" className="text-secondary underline">
                Regístrate aquí
              </Text>
            </Text>
          </Pressable>
        </View>
      </FormScrollView>

      <ErrorSheet
        visible={Boolean(error)}
        title={error?.data.title}
        message={error?.data.message}
        onClose={clearError}
      />
    </SafeAreaView>
  );
}
