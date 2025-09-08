import { Movie } from "@/types/movie";
import { Image, ImageBackground, Text, View } from "react-native";
type Props = {
  movie: Movie;
  index: number;
};
const TopMovieCard = ({ movie, index }: Props) => {
  return (
    <View className="relative mr-8">
      <Image
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        className="w-40 h-52 flex justify-end items-start rounded-3xl"
        loadingIndicatorSource={{
          uri: `https://image.tmdb.org/t/p/w200${movie.poster_path}`,
        }}
      />
      <Text
        className="absolute -bottom-8 left-0 -translate-y-1/2 -translate-x-1/2 font-roboto-bold text-primary text-8xl"
        style={{
          textShadowColor: "#0296E5",
          textShadowOffset: { width: 3, height: 3 },
          textShadowRadius: 1,
        }}
      >
        {index + 1}
      </Text>
    </View>
  );
};

export default TopMovieCard;
