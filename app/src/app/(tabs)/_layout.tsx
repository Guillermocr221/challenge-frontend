import { Tabs } from "expo-router";

import {
  CuentasIcon,
  HistorialIcon,
  HomeIcon,
  KoinksIcon,
  PerfilIcon,
  type IconProps,
} from "@/components/ui/icons";
import { Text } from "@/components/ui/Text";

const ACTIVE_COLOR = "#060F26"; // secondary
const INACTIVE_COLOR = "#686868"; // gray-60

const TABS: { name: string; title: string; Icon: (props: IconProps) => React.ReactElement }[] = [
  { name: "index", title: "Inicio", Icon: HomeIcon },
  { name: "historial", title: "Historial", Icon: HistorialIcon },
  { name: "cuentas", title: "Cuentas", Icon: CuentasIcon },
  { name: "koinks", title: "Koinks", Icon: KoinksIcon },
  { name: "perfil", title: "Perfil", Icon: PerfilIcon },
];

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: ACTIVE_COLOR,
        tabBarInactiveTintColor: INACTIVE_COLOR,
        tabBarStyle: { height: 68, paddingTop: 8, backgroundColor: "#FFFFFF" },
        tabBarItemStyle: { gap: 4 },
      }}
    >
      {TABS.map(({ name, title, Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color }) => <Icon size={24} color={color} />,
            tabBarLabel: ({ color }) => (
              <Text variant="body3/medium" style={{ color }}>
                {title}
              </Text>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
