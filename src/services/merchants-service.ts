import { getDemoState, updateDemoState } from "./demo-repository";

export const merchantsService = {
  getMerchants() {
    return getDemoState().merchants;
  },

  getMerchantBySlug(slug: string) {
    return getDemoState().merchants.find((merchant) => merchant.slug === slug);
  },

  getProducts(merchantId: string) {
    return getDemoState().merchants.find((merchant) => merchant.id === merchantId)?.products ?? [];
  },

  updateProductAvailability(productId: string, isAvailable: boolean) {
    return updateDemoState((state) => ({
      ...state,
      merchants: state.merchants.map((merchant) => ({
        ...merchant,
        products: merchant.products.map((product) => (product.id === productId ? { ...product, available: isAvailable } : product))
      }))
    }));
  },

  updateMerchantAvailability(merchantId: string, isOpen: boolean) {
    return updateDemoState((state) => ({
      ...state,
      merchants: state.merchants.map((merchant) => (merchant.id === merchantId ? { ...merchant, open: isOpen } : merchant))
    }));
  }
};
