import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { STATUS } from "../utils/status";

const initialState = {
  products: [],
  productsStatus: STATUS.IDLE,
  productDetail: [],
  productDetailStatus: STATUS.IDLE,
};

export const getProducts = createAsyncThunk("getproducts", async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  return data;
});

export const getCtegoryProduct = createAsyncThunk("get", async (category) => {
  const response = await fetch(
    `https://fakestoreapi.com/products/category/${category}`,
  );
  const data = await response.json();
  return data;
});

export const getDetailProduct = createAsyncThunk("getproduct", async (id) => {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  const data = await response.json();
  return data;
});

export const getSearchProduct = createAsyncThunk(
  "searchproducts",
  async (keyword) => {
    const response = await fetch(`https://fakestoreapi.com`);
    const data = await response.json();
    return data.filter((product) =>
      product.title.toLowerCase().includes(keyword.toLowerCase()),
    );
  },
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state, action) => {
        state.productsStatus = STATUS.LOADİNG;
      })

      .addCase(getProducts.fulfilled, (state, action) => {
        state.productsStatus = STATUS.SUCCESS;
        state.products = action.payload;
      })

      .addCase(getProducts.rejected, (state, action) => {
        state.productsStatus = STATUS.FAIL;
      })

      //detay sayfası için

      .addCase(getDetailProduct.pending, (state, action) => {
        state.productDetailStatus = STATUS.LOADİNG;
      })

      .addCase(getDetailProduct.fulfilled, (state, action) => {
        state.productDetailStatus = STATUS.SUCCESS;
        state.productDetail = action.payload;
      })

      .addCase(getDetailProduct.rejected, (state, action) => {
        state.productDetailStatus = STATUS.FAIL;
      })

      //KATEGORİ

      .addCase(getCtegoryProduct.pending, (state, action) => {
        state.productsStatus = STATUS.LOADİNG;
      })

      .addCase(getCtegoryProduct.fulfilled, (state, action) => {
        state.productsStatus = STATUS.SUCCESS;
        state.products = action.payload;
      })

      .addCase(getCtegoryProduct.rejected, (state, action) => {
        state.productsStatus = STATUS.FAIL;
      });
  },
});

export default productSlice.reducer;
