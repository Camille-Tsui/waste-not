import { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions, CameraType } from 'expo-camera';
import { Screen } from '../../components/Screen';
import { AppText } from '../../components/AppText';
import { AppButton } from '../../components/AppButton';
import { EmptyState } from '../../components/EmptyState';
import { useTheme, spacing, radius, borders } from '../../theme';
import { CATEGORY_KEYWORDS } from '../../lib/foodCategory'
import { ScannedPantryItem, Category } from '../../lib/pantry';
import { ScannedItemCard } from '../../components/ScannedItemCard';
import {  useRouter } from "expo-router";
import { ItemForm } from '../../components/ItemForm';
import { createPantryItem } from '../../lib/pantry';
import { toPayload} from '../../lib/itemForm';

import mockRecipt from '../../../mockData/mockRecipt.json'
const USE_MOCK = true; //Turn on for testing without using API

interface ScannedReceipt {
  items: ScannedPantryItem[];
}


export default function Scanner() {
  const router = useRouter();
  const { colors } = useTheme();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // camera variables
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const ref = useRef<CameraView>(null);
  const [uri, setUri] = useState<string | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null); 
  
  //recipt variables
  const [items, setItems] = useState<string[]>([]);
  const [receipt, setReceipt] = useState<ScannedReceipt | null>(null);
  const [loading, setLoading] = useState(false);

  const [editingItem, setEditingItem] = useState<ScannedPantryItem | null>(null);

  // API stuff
  const url = 'https://api.veryfi.com/api/v8/partner/documents'; //api url


  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'CLIENT-ID': process.env.EXPO_PUBLIC_VERYFI_CLIENT_ID ?? '',
    'AUTHORIZATION': `apikey ${process.env.EXPO_PUBLIC_VERYFI_USERNAME}:${process.env.EXPO_PUBLIC_VERYFI_API_KEY}`,
  };

  // sends a post request to the veryfi API and gets response back into items
  async function scanReceipt(photoBase64: string) {
    setLoading(true);
    setReceipt(null);

    const payload = JSON.stringify({ //this is the image file being sent
      file_name: 'recipt.jpg',
      file_data: photoBase64,
     });

    try {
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
      const parsed = prarseReceipt(data);
      setReceipt(parsed);
    } finally {
      setLoading(false);
      // console.log(receipt);
    }
  }

// PARSING

// checks if item name matches any of the categorys and puts it into that category
function categorizeItem(description: string): Category {
  const lower = description.toLowerCase();

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return category as Category;
    }
  }
  return 'other';
}

  // will parse and filter out non food items into name, quantity, category and put it into scannedreceipt
  function prarseReceipt(data: any): ScannedReceipt {
    return {
      items: (data.line_items ?? [])
      .filter((item:any) => item.type === 'food' || item.type === 'product' || !item.type ) // will store any item that is food, produce, or other (I added other just in case if it is food for some reason)
      .map((item: any, index: number) => ({
        id: index,
        name: item.description,
        quantity: Math.round(item.quantity * 100) / 100, // Makes sure number is rounded to 2 decimal points if float
        unit: item.unit_of_measure?.toLowerCase() === 'ea' ? null : (item.unit_of_measure ?? null), // gets the units if there is, puts nothing if the unit is ea 
        category: categorizeItem(item.description ?? ''),
        datePurchased: data.date
      }))
    }
  }


  // CAMERA

  // Camera permissions are still loading.
  if (!permission) {
    return <Screen title="Receipt Scanner" scroll={false} />;
  }

  // Camera permissions are not granted yet.
  if (!permission.granted) {
    return (
      <Screen title="Receipt Scanner" centered>
        <EmptyState
          icon="camera-outline"
          title="We need your permission to show the camera"
          actionLabel="Allow camera"
          onAction={() => {
            requestPermission();
          }}
        />
      </Screen>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }
  
// takes a picture and then scans it
const takePicture = async () => {
    const photo = await ref.current?.takePictureAsync({base64: true});

    if (USE_MOCK){
        const parsed = prarseReceipt(mockRecipt);
        setReceipt(parsed);
    }
    else {
      if (photo?.base64) {
        setPhotoBase64(photo.base64);
        scanReceipt(photo.base64)
      }
    }
    console.log(receipt);
  };


//Item card funcitons
function handlePress(){ // need to remove this but will break code

}

function removeItem(index: number) {
  setReceipt((r) => (r ? { items: r.items.filter((_, i) => i !== index) } : r))
}

function saveItems() {
  if (!receipt) {
    return "Error: No items found."
  }

  const missingItems = receipt.items.filter((item) => !item.expiryDate);

  if (missingItems.length > 0) {
    const itemNames = missingItems.map((item) => item.name).join(", ");
    setErrorMessage(`Please add an expiry date for: ${itemNames}`);
    return;
  }
  else {
    setErrorMessage(null);
    // saving all items
    for (const item of receipt.items) {
      createPantryItem(
        toPayload({
          ...item,
          quantity: String(item.quantity),
          unit: item.unit ?? "",
          storageLocation: item.storageLocation ?? "",
          expiryDate: item.expiryDate!,
        })
      )
    }
    setReceipt(null)
    router.push("./pantry");
  }
}

const updateItemDate = (itemId: string, newDate: string) => {
  setReceipt((prevReceipt) => {
    if (!prevReceipt) return null;

    return {
      ...prevReceipt,
      items: prevReceipt.items.map((item) =>
        item.id === itemId ? { ...item, expiryDate: newDate } : item
      ),
    };
  });
};

  // when the API is still scanning
  if (loading) {
    return (
      <Screen title="Receipt Scanner" centered>
        <ActivityIndicator size="large" color={colors.primary} />
        <AppText style={{ textAlign: 'center' }}>Scanning receipt...</AppText>
      </Screen>
    );
  }

  // render the form if editing an item
if (editingItem) {
  return (
    <Screen>
      <ItemForm
        initialValues={{
          name: editingItem.name,
          category: editingItem.category,
          expiryDate: editingItem.expiryDate ?? "",
          quantity: String(editingItem.quantity),
          unit: editingItem.unit ?? "",
          storageLocation: editingItem.storageLocation ?? "",
        }}
        submitLabel="Done"
        onSubmit={async (values) => {
          const updatedItem : ScannedPantryItem = {
            id: editingItem.id,
            name: values.name,
            category: values.category,
            quantity: Number(values.quantity),
            unit: values.unit.trim() || null,
            storageLocation: values.storageLocation.trim() || null,
            expiryDate: values.expiryDate || null,
          }

        // replace item
          setReceipt((prevReceipt) => {
            if (!prevReceipt) return null;

            return {
              ...prevReceipt,
              items: prevReceipt.items.map((item) =>
                item.id === editingItem.id ? updatedItem : item
              ),
            };
          });

          setEditingItem(null);
        }}
        />
    </Screen>
  )
}


  // after recipt is scanned render the list
  if (receipt) {
    return (
      <Screen title="Scanned Items">
        {receipt.items.length === 0 ? (
          <AppText>No items found...</AppText>
        ) : null}

        {receipt.items.map((item, index) => (
          <ScannedItemCard
            key={index}
            item={item}
            onPress={() => handlePress}
            onEdit={() => setEditingItem(item)}
            onRemove={() => removeItem(index)}
            onSaveDate={(newDate) => updateItemDate(item.id, newDate)}
            />
        ))}

        {errorMessage && <AppText>{errorMessage}</AppText>}
        <AppButton label="Save" variant="primary" onPress={() => saveItems()} />
        <AppButton label="Rescan" variant="secondary" onPress={() => {setReceipt(null); setErrorMessage(null); }} />
      </Screen>
    );
  }

  

  //when recipt is not scanned render the camera
  return (
    <Screen title="Receipt Scanner" scroll={false}>
      <View
        style={{
          flex: 1,
          paddingHorizontal: spacing.lg,
          paddingBottom: spacing.lg,
          gap: spacing.lg,
        }}
      >
        <View
          style={{
            flex: 1,
            overflow: 'hidden',
            borderRadius: radius.lg,
            borderWidth: borders.width,
            borderColor: colors.border,
            backgroundColor: colors.foreground,
          }}
        >
          <CameraView style={StyleSheet.absoluteFill} ref={ref} facing={facing} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Flip camera"
            onPress={toggleCameraFacing}
            style={{
              position: 'absolute',
              top: spacing.sm,
              right: spacing.sm,
              width: 44,
              height: 44,
              borderRadius: radius.full,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.foreground,
            }}
          >
            <Ionicons name="camera-reverse-outline" size={24} color={colors.text} />
          </Pressable>
        </View>

        <AppButton label="Scan" accessibilityLabel="Scan receipt" onPress={takePicture} />
      </View>
    </Screen>
  );
}
