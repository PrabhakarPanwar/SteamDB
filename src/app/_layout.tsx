import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { DarkTheme, ThemeProvider } from "expo-router/react-navigation";
import { useState } from "react";

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#1b2838", // screen background
  },
};

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={theme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ title: "Home" }} />
          <Stack.Screen name="deal/[id]" options={{ title: "Deal" }} />
        </Stack>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
