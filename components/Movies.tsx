import api from "@/lib/api";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button, FlatList, Text, View } from "react-native";
import MovieCard from "./MovieCard";
import { Movie } from "@/types/movie";
type Filter = "Popular" | "Top Rated" | "Upcoming" | "Now Playing";

const Movies = () => {
  const [filter, setFilter] = useState<Filter>("Popular");
  const filters: Filter[] = ["Popular", "Top Rated", "Upcoming", "Now Playing"];

  const { data, fetchNextPage, hasNextPage, isFetchingPreviousPage } =
    useInfiniteQuery<{ movies: Movie[]; total_pages: number }>({
      queryKey: ["movies", filter],
      queryFn: async ({ pageParam = 1 }) => {
        const res = await api.get(
          `/movies/${filter.toLocaleLowerCase().replace(" ", "_")}/${pageParam}`
        );
        return res.data;
      },
      getNextPageParam: (lastPage, pages) => {
        if (pages.length < lastPage.total_pages) return pages.length + 1;
        return undefined;
      },
      initialPageParam: 1,
    });

  return (
    <View className="flex-1 px-4">
      <View className="h-10 flex flex-row gap-1 items-center mb-4">
        {filters.map((f, index) => {
          return (
            <Text
              className={`font-roboto text-white mr-4 ${f === filter ? "border-secondary border-b-2" : ""} px-1 py-2`}
              key={index}
              onPress={() => setFilter(f)}
            >
              {f}
            </Text>
          );
        })}
      </View>
      <FlatList
        data={data?.pages.flatMap((page) => page.movies)}
        renderItem={({ item }) => <MovieCard movie={item} />}
        keyExtractor={(item) => item.id.toString()}
        horizontal={false}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: 10,
        }}
        numColumns={3}
        ListFooterComponent={() => (
          <Button
            title="Load more"
            onPress={() => hasNextPage && fetchNextPage()}
          />
        )}
        contentContainerStyle={{ gap: 5 }}
      />
    </View>
  );
};

export default Movies;
