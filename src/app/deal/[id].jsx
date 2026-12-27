import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import {
    ActivityIndicator,
    Image,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { fetchDeal, fetchStores, redirectUrl } from '../../api/cheapshark';

const STORE_BASE = 'https://www.cheapshark.com';

const date = (unix) => (unix ? new Date(unix * 1000).toLocaleDateString() : '—');
const open = (dealID) => Linking.openURL(redirectUrl(dealID));

function StoreRow({ dealID, store, salePrice, retailPrice, highlight }) {
    const sale = parseFloat(salePrice);
    const retail = parseFloat(retailPrice);
    const off = retail > 0 ? Math.round((1 - sale / retail) * 100) : 0;

    return (
        <Pressable
            style={[styles.storeRow, highlight && styles.storeRowBest]}
            onPress={() => open(dealID)}
        >
            {store?.images?.icon ? (
                <Image source={{ uri: STORE_BASE + store.images.icon }} style={styles.storeIcon} />
            ) : (
                <View style={styles.storeIcon} />
            )}
            <Text style={styles.storeName} numberOfLines={1}>
                {store?.storeName ?? 'Store'}
            </Text>
            {off > 0 && <Text style={styles.badge}>-{off}%</Text>}
            <Text style={styles.storePrice}>${salePrice}</Text>
        </Pressable>
    );
}

export default function DealDetail() {
    const { id } = useLocalSearchParams();

    const deal = useQuery({
        queryKey: ['deal', id],
        queryFn: () => fetchDeal(id),
    });

    // Store names basically never change, so cache them for a day.
    const stores = useQuery({
        queryKey: ['stores'],
        queryFn: fetchStores,
        staleTime: 24 * 60 * 60 * 1000,
    });

    if (deal.isPending) return <ActivityIndicator size="large" style={styles.center} />;
    if (deal.isError) return <Text style={styles.error}>Error: {deal.error.message}</Text>;

    const { gameInfo, cheaperStores = [], cheapestPrice } = deal.data;
    const storeMap = stores.data ?? {};

    const image = gameInfo.steamAppID
        ? `https://cdn.cloudflare.steamstatic.com/steam/apps/${gameInfo.steamAppID}/header.jpg`
        : gameInfo.thumb;

    const sale = parseFloat(gameInfo.salePrice);
    const retail = parseFloat(gameInfo.retailPrice);
    const discount = retail > 0 ? Math.round((1 - sale / retail) * 100) : 0;
    const hasMetacritic = gameInfo.metacriticScore && gameInfo.metacriticScore !== '0';

    // Cheapest first
    const sortedCheaper = [...cheaperStores].sort(
        (a, b) => parseFloat(a.salePrice) - parseFloat(b.salePrice)
    );

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Image source={{ uri: image }} style={styles.image} />

            <Text style={styles.title}>{gameInfo.name}</Text>
            <Text style={styles.sub}>Released {date(gameInfo.releaseDate)}</Text>

            {/* Price */}
            <View style={styles.priceRow}>
                {discount > 0 && <Text style={styles.badge}>-{discount}%</Text>}
                {discount > 0 && <Text style={styles.normal}>${gameInfo.retailPrice}</Text>}
                <Text style={styles.price}>
                    {sale === 0 ? 'Free' : `$${gameInfo.salePrice}`}
                </Text>
            </View>

            <Pressable style={styles.buyBtn} onPress={() => open(id)}>
                <Text style={styles.buyText}>
                    Buy on {storeMap[gameInfo.storeID]?.storeName ?? 'store'}
                </Text>
            </Pressable>

            {/* Ratings */}
            <View style={styles.statsRow}>
                {gameInfo.steamRatingText && (
                    <View style={styles.stat}>
                        <Text style={styles.statValue}>{gameInfo.steamRatingPercent}%</Text>
                        <Text style={styles.statLabel}>{gameInfo.steamRatingText}</Text>
                        <Text style={styles.statSmall}>
                            {Number(gameInfo.steamRatingCount).toLocaleString()} reviews
                        </Text>
                    </View>
                )}
                {hasMetacritic && (
                    <View style={styles.stat}>
                        <Text style={styles.statValue}>{gameInfo.metacriticScore}</Text>
                        <Text style={styles.statLabel}>Metacritic</Text>
                    </View>
                )}
                {cheapestPrice && (
                    <View style={styles.stat}>
                        <Text style={[styles.statValue, { color: '#a4d007' }]}>
                            ${cheapestPrice.price}
                        </Text>
                        <Text style={styles.statLabel}>Lowest ever</Text>
                        <Text style={styles.statSmall}>{date(cheapestPrice.date)}</Text>
                    </View>
                )}
            </View>

            {/* Cheaper elsewhere */}
            {sortedCheaper.length > 0 && (
                <>
                    <Text style={styles.section}>Cheaper elsewhere</Text>
                    {sortedCheaper.map((s, i) => (
                        <StoreRow
                            key={s.dealID}
                            dealID={s.dealID}
                            store={storeMap[s.storeID]}
                            salePrice={s.salePrice}
                            retailPrice={s.retailPrice}
                            highlight={i === 0}
                        />
                    ))}
                </>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#0e1620' },
    content: { padding: 16, paddingBottom: 40 },
    center: { flex: 1, justifyContent: 'center' },
    error: { padding: 16, color: 'red' },

    image: { width: '100%', aspectRatio: 460 / 215, borderRadius: 12, backgroundColor: '#1b2838' },
    title: { color: '#fff', fontSize: 24, fontWeight: '700', marginTop: 14 },
    sub: { color: '#8f98a0', fontSize: 13, marginTop: 4 },

    priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 16 },
    price: { color: '#fff', fontSize: 26, fontWeight: '700' },
    normal: { color: '#8f98a0', textDecorationLine: 'line-through', fontSize: 14 },
    badge: {
        backgroundColor: '#4c6b22',
        color: '#a4d007',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        fontWeight: '700',
        overflow: 'hidden',
    },

    buyBtn: {
        backgroundColor: '#5c9a1f',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 14,
    },
    buyText: { color: '#fff', fontSize: 16, fontWeight: '700' },

    statsRow: { flexDirection: 'row', gap: 10, marginTop: 20 },
    stat: {
        flex: 1,
        backgroundColor: '#1b2838',
        borderRadius: 10,
        padding: 12,
        alignItems: 'center',
    },
    statValue: { color: '#66c0f4', fontSize: 20, fontWeight: '700' },
    statLabel: { color: '#c7d5e0', fontSize: 12, marginTop: 2, textAlign: 'center' },
    statSmall: { color: '#8f98a0', fontSize: 11, marginTop: 2, textAlign: 'center' },

    section: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 24, marginBottom: 10 },
    storeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: '#1b2838',
        borderRadius: 10,
        padding: 12,
        marginBottom: 8,
    },
    storeRowBest: { borderWidth: 1, borderColor: '#a4d007' },
    storeIcon: { width: 20, height: 20, borderRadius: 4 },
    storeName: { flex: 1, color: '#c7d5e0', fontSize: 15 },
    storePrice: { color: '#fff', fontSize: 16, fontWeight: '700' },
});