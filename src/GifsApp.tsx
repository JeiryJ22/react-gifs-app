import { GifsList } from "./gifs/components/GifsList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";
import { useGifs } from "./gifs/hooks/useGifs";

export const GifsApp = () => {
  //My custom hook
  const { gifs, previousTerms, handleTermClicked, handleSearch } = useGifs();

  return (
    <>
      {/* header */}
      <CustomHeader
        title="Buscador de Gifs"
        description="Descubre tus gifs"
      ></CustomHeader>

      {/* search */}
      <SearchBar
        placeholder="Buscar Gifs"
        onSearchClicked={handleSearch}
      ></SearchBar>

      {/* search history */}
      <PreviousSearches
        previousSearches={previousTerms}
        onLabelClicked={handleTermClicked}
      ></PreviousSearches>

      {/* show gifs */}
      <GifsList gifs={gifs}></GifsList>
    </>
  );
};
