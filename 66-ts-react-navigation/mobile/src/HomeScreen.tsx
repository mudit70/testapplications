import React, { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { createOrder, listOrders } from './api';

export default function HomeScreen({ navigation }: any) {
  const nav = useNavigation<any>();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    listOrders().then((d) => setOrders(d.orders));
  }, []);

  const handleOpen = (id: number) => {
    navigation.navigate('Order', { id });
  };

  const handleNew = async () => {
    const order = await createOrder('widget');
    navigation.push('Order', { id: order.id });
  };

  return (
    <View>
      <FlatList
        data={orders}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleOpen(item.id)}>
            <Text>{item.item}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity onPress={handleNew}>
        <Text>New order</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => nav.navigate('Account', { screen: 'Settings' })}>
        <Text>Settings</Text>
      </TouchableOpacity>
      {/* No navigator registers 'Help'. */}
      <TouchableOpacity onPress={() => navigation.navigate('Help')}>
        <Text>Help</Text>
      </TouchableOpacity>
    </View>
  );
}
