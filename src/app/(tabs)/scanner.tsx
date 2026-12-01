import { useRef, useState } from 'react';
import { Button, View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { CameraView, useCameraPermissions, CameraType } from 'expo-camera';
import mockRecipt from '../../../mockRecipt2.json'

const USE_MOCK = true;

const clientId = process.env.EXPO_PUBLIC_VERYFI_CLIENT_ID;
const username = process.env.EXPO_PUBLIC_VERYFI_USERNAME;
const apiKey = process.env.EXPO_PUBLIC_VERYFI_API_KEY;

console.log('Keys loaded:', {
  hasClientId: !!clientId,
  hasUsername: !!username,
  hasApiKey: !!apiKey,
});

interface Item {
  name: string;
  quantity: number;
  category: string | null;
}

interface ScannedReceipt {
  items: Item[];
}


export default function Scanner() {
  // camera variables
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const ref = useRef<CameraView>(null);
  const [uri, setUri] = useState<string | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null); 
  
  //recipt variables
  const [items, setItems] = useState<string[]>([]);
  const [receipt, setReceipt] = useState<ScannedReceipt | null>(null);

  // API stuff
  const url = 'https://api.veryfi.com/api/v8/partner/documents'; //api url

  const payload = JSON.stringify({ //this is the image file being sent
    // file_url: 'https://samples.veryfi.com/receipt.jpg', 
    file_name: 'recipt.jpg',
    file_data: photoBase64,
  });

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'CLIENT-ID': process.env.EXPO_PUBLIC_VERYFI_CLIENT_ID ?? '',
    'AUTHORIZATION': `apikey ${process.env.EXPO_PUBLIC_VERYFI_USERNAME}:${process.env.EXPO_PUBLIC_VERYFI_API_KEY}`,
  };

  // sends a post request to the veryfi API and gets response back into items
  async function scanReceipt() {
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: payload,
    });

    const text = await response.text();
    console.log(text);
      //  extract just the item names from the response
    const data = JSON.parse(text);
    const itemNames: string[] = (data.line_items ?? []).map(
      (item: any) => item.description || item.text
    );
    setItems(itemNames);
  }

  // will parse items into whatever and put it into scannedreceipt
  function prarseReceipt(data: any): ScannedReceipt {
    return {
      items: (data.line_items ?? [])
      //.filter((item:any) => item.type === 'food' || item.type === 'product')
      .map((item: any) => ({
        name: item.description,
        quantity: item.quantity,
        // category: item.product_info?.category?.[0] ?? item.category ?? null
        category: item.type
      }))
    }
  }

  // WILL DELETE LATER
  function reload() {
    if (USE_MOCK) {
        const parsed = prarseReceipt(mockRecipt);
        setReceipt(parsed);
      // setItems2(prarseReceipt(mockRecipt));
    }
    else {
        const parsed = prarseReceipt(items);
        setReceipt(parsed);
      // setItems2(prarseReceipt(items));
    }
    console.log(receipt);
  }

  // CAMERA

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }
  
// takes a picture and then scans it
const takePicture = async () => {
    const photo = await ref.current?.takePictureAsync({base64: true});
    console.log(photo)
    if (photo?.base64) {
      setPhotoBase64(photo.base64);
      scanReceipt()
    }
    if (photo?.uri) setUri(photo.uri);
    console.log(uri)
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={ref} facing={facing} />
      <View>
        <Button title='Take Picture' onPress={takePicture}/>
        <Button title='flip' onPress={toggleCameraFacing}/>
      </View>
    </View>
  );
  


  return (
    <View style={styles.container}>
      {/* <Button title='test' onPress={testSampleReceipt}/> */}
      <Button title='reload' onPress={reload}/>

      {items.map((name, index,) => (
      <Text key={index} style={{ fontSize: 16, paddingVertical: 4 }}>
        {name}
      </Text>
    ))}


      {receipt?.items.map((item, index) => (
        <View
          key={index}
        >
          <Text>
            {item.name} {item.quantity ? `(x${item.quantity})` : ''}
            {item.category}
          </Text>

          {item.category && (
            <Text>
              Category: {item.category}
            </Text>
          )}
        </View>
      ))}


    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1}
});
