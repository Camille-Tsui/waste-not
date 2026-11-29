import { useRef, useState } from 'react';
import { Button, View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

const clientId = process.env.EXPO_PUBLIC_VERYFI_CLIENT_ID;
const username = process.env.EXPO_PUBLIC_VERYFI_USERNAME;
const apiKey = process.env.EXPO_PUBLIC_VERYFI_API_KEY;

console.log('Keys loaded:', {
  hasClientId: !!clientId,
  hasUsername: !!username,
  hasApiKey: !!apiKey,
});

export default function App() {
  const [items, setItems] = useState<string[]>([]);

  const url = 'https://api.veryfi.com/api/v8/partner/documents'; //api url

  const payload = JSON.stringify({
    file_url: 'https://samples.veryfi.com/receipt.jpg', //this is the image file being sent
  });

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'CLIENT-ID': process.env.EXPO_PUBLIC_VERYFI_CLIENT_ID ?? '',
    'AUTHORIZATION': `apikey ${process.env.EXPO_PUBLIC_VERYFI_USERNAME}:${process.env.EXPO_PUBLIC_VERYFI_API_KEY}`,
  };

  async function testSampleReceipt() {
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: payload,
    });

    const text = await response.text();
    console.log(text);
      // 1. Extract just the item names from the response
    const data = JSON.parse(text);
    const itemNames: string[] = (data.line_items ?? []).map(
      (item: any) => item.description || item.text
    );
    setItems(itemNames);
  }

  return (
    <View style={styles.container}>
      <Button title='test' onPress={testSampleReceipt}/>

      {items.map((name, index,) => (
      <Text key={index} style={{ fontSize: 16, paddingVertical: 4 }}>
        {name}
      </Text>
    ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
