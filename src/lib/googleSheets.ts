import { google } from "googleapis";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  imageUrl: string;
  inStock: boolean;
  [key: string]: string | boolean;
}

export async function getProductsFromSheet(): Promise<Product[]> {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: `${process.env.GOOGLE_SHEET_NAME}!A:Z`,
    });

    const rows = response.data.values;

    if (!rows || rows.length === 0) {
      console.log("No data found in the sheet.");
      return [];
    }

    // First row is headers
    const headers = rows[0].map((header: string) =>
      header.toLowerCase().replace(/\s+/g, "")
    );

    // Map remaining rows to products
    const products: Product[] = rows.slice(1).map((row, index) => {
      const product: Partial<Product> = {
        id: String(index + 1),
      };

      headers.forEach((header: string, colIndex: number) => {
        const value = row[colIndex] || "";

        // Map common header names to our Product interface
        switch (header) {
          case "name":
          case "productname":
          case "title":
            product.name = value;
            break;
          case "description":
          case "desc":
            product.description = value;
            break;
          case "price":
          case "cost":
            product.price = value;
            break;
          case "category":
          case "type":
            product.category = value;
            break;
          case "image":
          case "imageurl":
          case "img":
          case "photo":
            product.imageUrl = value;
            break;
          case "instock":
          case "available":
          case "stock":
            product.inStock =
              value.toLowerCase() === "true" ||
              value.toLowerCase() === "yes" ||
              value === "1";
            break;
          default:
            product[header] = value;
        }
      });

      // Set defaults for missing fields
      return {
        id: product.id || String(index + 1),
        name: product.name || "Unnamed Product",
        description: product.description || "",
        price: product.price || "0",
        category: product.category || "Uncategorized",
        imageUrl: product.imageUrl || "",
        inStock: product.inStock ?? true,
        ...product,
      } as Product;
    });

    return products;
  } catch (error) {
    console.error("Error fetching data from Google Sheets:", error);
    throw error;
  }
}
