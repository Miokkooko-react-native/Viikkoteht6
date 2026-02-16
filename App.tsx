import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CameraView, CameraType, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { useState } from 'react';

export default function App() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [barcodeResult, setBarcodeResult] = useState<string | null>(null)

  if(!permission) {
    return <View />
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  if(barcodeResult !== null)
  {
    return(
    <View style={styles.container}>
      <Text style={styles.scanMessage}>Barcode result: </Text>
      <Text style={styles.scanMessage}>{barcodeResult}</Text>
         <TouchableOpacity style={styles.scanButton} onPress={()=> setBarcodeResult(null)}>
          <Text style={styles.scanText}>Scan again</Text>
        </TouchableOpacity>
    </View>
    )
  }

   function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  return (
    <View style={styles.container}>
      <CameraView 
      style={styles.camera} facing={facing} 
      barcodeScannerSettings={{
        barcodeTypes: ["ean13", "ean8"]
      }}
      onBarcodeScanned={(scanningResult: BarcodeScanningResult): void => setBarcodeResult(scanningResult.data)}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.text}>Flip Camera</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  scanButton: {
    backgroundColor: 'rgba(133, 168, 244, 1)',
    minWidth:200,
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignSelf: 'center',
    elevation: 5,
  },
  scanText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    alignItems: 'center'
  },
  scanMessage: {
    textAlign: 'center',
    paddingBottom: 10,
    fontSize: 24
  }
});