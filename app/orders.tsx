import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'

export default function Orders() {
    const router = useRouter();
    return (
        <SafeAreaView>
            <Text>orders</Text>
            <TouchableOpacity
                style={{
                    marginTop: 20,
                    padding: 10,
                    backgroundColor: "#f1af14",
                    borderRadius: 8,
                    alignItems: "center",
                }}
                onPress={() => router.back()}
            >
                <Text>Go Back</Text>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})