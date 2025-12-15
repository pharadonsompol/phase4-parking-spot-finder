import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    FlatList,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';

export default function App() {
    const [screen, setScreen] = useState('home');
    const [note, setNote] = useState('');
    const [spots, setSpots] = useState([]);

    function saveSpot() {
        if (note.trim() === '') return;
        setSpots([...spots, { id: Date.now().toString(), note }]);
        setNote('');
        setScreen('history');
    }

    function renderHome() {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Parking Spot Finder</Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => setScreen('save')}
                >
                    <Text style={styles.buttonText}>Save Parking Spot</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => setScreen('history')}
                >
                    <Text style={styles.buttonText}>View Saved Spots</Text>
                </TouchableOpacity>
            </View>
        );
    }

    function renderSave() {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Save Parking Spot</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter parking note (e.g. Level 2 near elevator)"
                    value={note}
                    onChangeText={setNote}
                />

                <Button title="Save" onPress={saveSpot} />
                <Button title="Back" onPress={() => setScreen('home')} />
            </View>
        );
    }

    function renderHistory() {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Saved Parking Spots</Text>

                <FlatList
                    data={spots}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <Text style={styles.item}>• {item.note}</Text>
                    )}
                    ListEmptyComponent={
                        <Text style={styles.empty}>No parking spots saved.</Text>
                    }
                />

                <Button title="Back" onPress={() => setScreen('home')} />
            </View>
        );
    }

    if (screen === 'home') return renderHome();
    if (screen === 'save') return renderSave();
    if (screen === 'history') return renderHistory();
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontSize: 26,
        textAlign: 'center',
        marginBottom: 20,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        marginVertical: 10,
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
    item: {
        fontSize: 16,
        marginVertical: 5,
    },
    empty: {
        textAlign: 'center',
        marginVertical: 10,
        color: '#888',
    },
});