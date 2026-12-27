import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useState } from "react";

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen
          options={{ headerShown: false, title: "Home" }}
          name="(tabs)"
        />
        <Stack.Screen
          options={{ headerShown: false, title: "Deal" }}
          name="deal/[id]"
        />
      </Stack>
    </QueryClientProvider>
  );
}
