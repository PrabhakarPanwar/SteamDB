import { useInfiniteQuery } from '@tanstack/react-query';
import { ActivityIndicator, FlatList, Text } from 'react-native';
import { fetchDeals, PAGE_SIZE } from '../api/cheapshark';
import GameCard from './GameCard';

function Browse() {
    const title = 'batman';

    const {
        data,
        isPending,
        isError,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isRefetching,
        refetch,
    } = useInfiniteQuery({
        queryKey: ['deals', title],
        queryFn: ({ pageParam }) => fetchDeals({ title, pageNumber: pageParam }),
        initialPageParam: 0, // CheapShark pages are 0-indexed
        getNextPageParam: (lastPage, allPages) =>
            lastPage.length < PAGE_SIZE ? undefined : allPages.length,
    });

    const deals = data?.pages.flat() ?? [];

    if (isPending) {
        return <ActivityIndicator size="large" />;
    }

    if (isError && deals.length === 0) {
        return <Text >Error: {error.message}</Text>;
    }

    return (
        <FlatList
            data={deals}
            keyExtractor={(item) => item.dealID}
            renderItem={({ item }) => <GameCard deal={item} />}

            onEndReached={() => {
                if (hasNextPage && !isFetchingNextPage) fetchNextPage();
            }}
            onEndReachedThreshold={0.5}
            refreshing={isRefetching && !isFetchingNextPage}
            onRefresh={refetch}
            ListFooterComponent={
                isFetchingNextPage ? (
                    <ActivityIndicator style={{ margin: 16 }} />
                ) : isError ? (
                    <Text >Couldn't load more: {error.message}</Text>
                ) : null
            }
        />
    );
}

export default Browse