import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, ScrollView, Text, TextInput } from 'react-native';
import { fetchGame } from '../api/cheapshark';
import GameCard from './GameCard';

function GameSearch() {
    const [gameName, setGameName] = useState("");
    const timerRef = useRef(null);

    const debounce = (value) => {
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setGameName(value), 500);
    };

    useEffect(() => () => clearTimeout(timerRef.current), []);

    const { data, isPending, isError, error } = useQuery({
        queryKey: ["games", gameName],
        queryFn: () => fetchGame({ gameName }),
    });

    return (
        <ScrollView style={{ padding: "10px" }}>
            <TextInput style={{ backgroundColor: "white", padding: "10px", width: "50vw", margin: "auto", borderRadius: 16 }} onChangeText={debounce} placeholder="Idhar Maro Game name Search" />

            {isPending ? (
                <ActivityIndicator size="large" />
            ) : isError ? (
                <Text>{error.message}{"\n"}Contact Prabhakar if you are seeing this error LOL</Text>
            ) : (
                <FlatList
                    style={{ margin: "10px" }}
                    data={data}
                    keyExtractor={(item) => item.gameID}
                    renderItem={({ item }) => <GameCard deal={item} />}
                />
            )}
        </ScrollView>
    );
}

export default GameSearch;