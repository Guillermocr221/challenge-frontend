import { View } from "react-native";


import { useState } from "react";
 
export default function Index() {

  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [sourceFund, setSourceFund] = useState('ahorros');
  return (
    <View className="flex-1 justify-center px-6 gap-4 bg-white">
      
    </View>
    
  );
}
