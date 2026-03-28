import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Explorer() {
    return (
        <SafeAreaView>
            <Text>Explorer</Text>
            <TouchableOpacity
                onPress={() => {
                    console.log("Explorer the crypto coin is Pressed");
                }}
                style={{
                    marginTop: 20,
                    padding: 10,
                    backgroundColor: "#db14f1",
                    borderRadius: 8,
                    alignItems: "center",
                }}
            >
                <Text>Explorer the crypto coin</Text>
            </TouchableOpacity>
            <Pressable
                onPress={() => {
                    console.log("Pressable is Pressed");
                }}
                style={{
                    marginTop: 20,
                    padding: 10,
                    backgroundColor: "#14f170",
                    borderRadius: 8,
                    alignItems: "center",
                }}
            >
                <Text>Pressable</Text>
            </Pressable>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})