// src/hooks/useProductById.ts
import { useMemo } from "react";
import { useParams } from "react-router-dom";
import type { Product } from "../types/Product";

// IMPORT each category data file you have
import envelopes from "../data/envelopes";
import stickers from "../data/stickers";
import tags from "../data/tags";
import cards from "../data/cards";
import caketoppers from "../data/caketoppers";
import cardstocks from "../data/cardstocks";
import decor from "../data/decor";
import giftCorner from "../data/giftCorner";
import notebooks from "../data/notebooks";
import paperPattern from "../data/paperPattern";
import posters from "../data/posters";
import wax from "../data/wax";

// Merge all collections into one array
const allProducts: Product[] = [
  ...envelopes,
  ...stickers,
  ...tags,
  ...cards,
  ...caketoppers,
  ...cardstocks,
  ...decor,
  ...giftCorner,
  ...notebooks,
  ...paperPattern,
  ...posters,
  ...wax,
];

export const useProductById = (): {
  product: Product | undefined;
  related: Product[];
} => {
  const { id } = useParams<{ id: string }>();

  const result = useMemo(() => {
    const product = allProducts.find((p) => p._id === id);

    // related: same category, exclude current product, take up to 4
    const related = product
      ? allProducts.filter((p) => p.category === product.category && p._id !== product._id).slice(0, 4)
      : [];

    return { product, related };
  }, [id]);

  return result;
};
