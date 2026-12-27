// components/GameCard.jsx
import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

const headerImage = (d) =>
    d.steamAppID
        ? `https://cdn.cloudflare.steamstatic.com/steam/apps/${d.steamAppID}/header.jpg`
        : d.thumb;

function formatDate(unix) {
    if (!unix) return '';
    return new Date(unix * 1000).toLocaleDateString();
}

export default function GameCard({ deal }) {
    const discount = Math.round(parseFloat(deal.savings));
    const hasDiscount = discount > 0;
    const free = parseFloat(deal.salePrice) === 0;

    return (
        <Link
            href={{ pathname: '/deal/[id]', params: { id: deal.dealID } }}
            asChild
        >
            <Pressable style={styles.card}>
                <Image source={{ uri: headerImage(deal) }} style={styles.image} />

                <View style={styles.body}>
                    <Text style={styles.title} numberOfLines={1}>
                        {deal.title}
                    </Text>
                    <Text style={styles.sub} numberOfLines={1}>
                        {deal.releaseDate ? `Released ${formatDate(deal.releaseDate)}` : ' '}
                    </Text>

                    <View style={styles.row}>
                        <View style={styles.priceBox}>
                            {hasDiscount && (
                                <Text style={styles.discount}>-{discount}%</Text>
                            )}
                            {hasDiscount && (
                                <Text style={styles.normal}>${deal.normalPrice}</Text>
                            )}
                            <Text style={styles.price}>
                                {free ? 'Free' : `$${deal.salePrice}`}
                            </Text>
                        </View>

                        {deal.steamRatingText && (
                            <Text style={styles.review}>
                                {deal.steamRatingText} ({deal.steamRatingPercent}%)
                            </Text>
                        )}
                    </View>
                </View>
            </Pressable>
        </Link>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1b2838',
        borderRadius: 12,
        marginBottom: 14,
        overflow: 'hidden',
    },
    image: { width: '100%', aspectRatio: 460 / 215, backgroundColor: '#0e1620' },
    body: { padding: 12 },
    title: { color: '#fff', fontSize: 18, fontWeight: '700' },
    sub: { color: '#8f98a0', fontSize: 12, marginTop: 2 },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    priceBox: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    discount: {
        backgroundColor: '#4c6b22',
        color: '#a4d007',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        fontWeight: '700',
        overflow: 'hidden',
    },
    normal: { color: '#8f98a0', textDecorationLine: 'line-through', fontSize: 12 },
    price: { color: '#fff', fontSize: 16, fontWeight: '600' },
    review: { color: '#66c0f4', fontSize: 12 },
});