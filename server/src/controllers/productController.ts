import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { tokenize } from "../lib/search/tokenize";

type ProductWithScore = {
  productId: string;
  name: string;
  price: number;
  rating: number;
  stockQuantity: number;
  score: number;
};

export const getProducts = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    console.log("RAW req.query.search =", req.query.search);
    console.log("RAW req.originalUrl =", req.originalUrl);

    const search = req.query.search?.toString() ?? "";
    console.log("STRING search =", JSON.stringify(search));

    const tokens = tokenize(search);
    const phrase = tokens.join(" ");

    console.log({ search, tokens, phrase });

    if (!phrase) {
      const products = await prisma.products.findMany();
      res.json(products);
      return;
    }

    const SIM_THRESHOLD = 0.22;

    const products = await prisma.$queryRaw<ProductWithScore[]>`
    SELECT
      p.*,
      similarity(p."name", ${phrase}) AS score
    FROM "Products" p
    WHERE
      (
        similarity(p."name", ${phrase}) > ${SIM_THRESHOLD}
        OR p."name" ILIKE ${"%" + phrase + "%"}
      )
      AND NOT EXISTS (
        SELECT 1
        FROM unnest(${tokens}::text[]) t
        WHERE length(t) >= 4
          AND lower(p."name") NOT LIKE '%' || t || '%'
      )
      ORDER BY
        (p."name" ILIKE ${"%" + phrase + "%"}) DESC,
        score DESC,
        p."productId" ASC
    LIMIT 50;
  `;

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving products" });
  }
};

export const createProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { productId, name, price, rating, stockQuantity } = req.body;
    const product = await prisma.products.create({
      data: {
        productId,
        name,
        price,
        rating,
        stockQuantity,
      },
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Error creating product" });
  }
};