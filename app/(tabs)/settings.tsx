import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function Settings() {

    const router = useRouter();

    return (
        <SafeAreaView>
            <Text>Settings</Text>
            <TouchableOpacity
                onPress={() => {
                    console.log("My Order is Pressed");
                }}
                style={{
                    marginTop: 20,
                    padding: 10,
                    backgroundColor: "#f1af14",
                    borderRadius: 8,
                    alignItems: "center",
                }}
                onPress={() => router.push("/orders")}
            >
                <Text>My Order</Text>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})