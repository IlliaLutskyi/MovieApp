import api from "@/lib/api";
import { Movie } from "@/types/movie";
import { useQuery } from "@tanstack/react-query";
import { ActivityIndicator, ScrollView, View } from "react-native";
import TopMovieCard from "./TopMovieCard";
async function fetchTop10(): Promise<Movie[]> {
  const res = await api.get("/movies/top10");
  return res.data.movies;
}
const Top10 = () => {
  const { data, isLoading } = useQuery<Movie[]>({
    queryKey: ["top10"],
    queryFn: fetchTop10,
  });
  if (isLoading) return <ActivityIndicator className="text-highlight" />;
  return (
    <View style={{ height: 250 }}>
      <ScrollView horizontal={true} className="px-6 h-full">
        {data?.map((movie, index) => {
          return <TopMovieCard movie={movie} index={index} key={movie.id} />;
        })}
      </ScrollView>
    </View>
  );
};

export default Top10;
