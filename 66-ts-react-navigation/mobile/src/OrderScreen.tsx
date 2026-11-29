import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { getOrder } from './api';

export default function OrderScreen({ route, navigation }: any) {
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    getOrder(route.params.id).then(setOrder);
  }, [route.params.id]);

  return (
    <View>
      <Text>{order?.item}</Text>
      {/* Back through history: nothing new loads. */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text>Back</Text>
      </TouchableOpacity>
    </View>
  );
}
