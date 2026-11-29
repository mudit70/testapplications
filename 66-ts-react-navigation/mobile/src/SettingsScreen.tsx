import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { getSettings } from './api';

export function SettingsScreen() {
  const [settings, setSettings] = useState<any>({});

  useEffect(() => {
    getSettings().then(setSettings);
  }, []);

  return (
    <View>
      <Text>{JSON.stringify(settings)}</Text>
    </View>
  );
}
