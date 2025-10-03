import { useEffect } from "react";
import { Text, TouchableOpacity } from "react-native";
import { ZohoDeskPortalSDK } from '@zohocorp/zohodesk-portal-apikit';
import { ZohoDeskPortalChatKit } from '@zohocorp/zohodesk-portal-chatkit';
import { ZohoDeskPortalConfiguration } from '@zohocorp/zohodesk-portal-configuration';

export default function App() {
  useEffect(() => {
    ZohoDeskPortalSDK.initialise(
      '60042514852',  //org ID 
      'edbsn71e9a285b95d3001d7689f38649e25a31ef8d9dc10859568a5293ab558607a97',  //app id 
      'IN',
    );
  })
  const openGCbot = () => {
    ZohoDeskPortalConfiguration.setTheme(1); 
    ZohoDeskPortalChatKit.showGC(); 
  }
  return (
    <TouchableOpacity onPress={() => openGCbot()} style={{flex:1, justifyContent:'center', alignItems:'center'}}>
      <Text>Open Chat</Text>
    </TouchableOpacity>
  );
}