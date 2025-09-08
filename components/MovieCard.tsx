import { Movie } from "@/types/movie";
import { Image, View } from "react-native";

type Props = {
  movie: Movie;
};
const MovieCard = ({ movie }: Props) => {
  return (
    <View>
      <Image
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        className="flex justify-end items-start rounded-3xl"
        width={100}
        height={150}
        loadingIndicatorSource={{
          uri: `https://image.tmdb.org/t/p/w200${movie.poster_path}`,
        }}
      />
    </View>
  );
};

export default MovieCard;
