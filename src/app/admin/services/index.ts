import { combineReducers } from "@reduxjs/toolkit";
import { authAdminReducer } from "./admin-auth.service";
import { adminDashboardReducer } from "./admin-dashborad.service";
import { adminCategoryReducer } from "./admin-category.service";
import { adminAttributeReducer } from "./admin-attribute.service";
import { adminCollectionReducer } from "./admin-collection.service";
import { adminProductReducer } from "./admin-product.service";
import { adminPaymentSettingReducer } from "./admin-payment-setting.service";
import { adminShippingSettingReducer } from "./admin-shipping-setting.service";
import { adminStoreSettingReducer } from "./admin-store-setting.service";
import { adminOrderReducer } from "./admin-order.service";
import { adminCouponsReducer } from "./admin-coupons.service";
import { adminTaxSettingReducer } from "./admin-tax-setting.service";
import { adminCmsReducer } from "./admin-cms.service";
import { adminCustomerReducer } from "./admin-customer.service";
import { adminProductVariantReducer } from "./admin-product-variant.service";
import { adminWidgetReducer } from "./admin-widgets.service";
import { adminSearchReducer } from "./admin-search.service";
import { adminThemeReducer } from "./admin-theme.service";

const adminReducers = combineReducers({
   auth: authAdminReducer,
   dashboard: adminDashboardReducer,
   category: adminCategoryReducer,
   attribute: adminAttributeReducer,
   collection: adminCollectionReducer,
   product: adminProductReducer,
   paymentSetting: adminPaymentSettingReducer,
   adminShippingSetting: adminShippingSettingReducer,
   adminStoreSetting: adminStoreSettingReducer,
   adminOrder: adminOrderReducer,
   coupons: adminCouponsReducer,
   adminTaxSetting: adminTaxSettingReducer,
   adminCms: adminCmsReducer,
   adminCustomer: adminCustomerReducer,
   adminProductVariant: adminProductVariantReducer,
   widgets: adminWidgetReducer,
   search: adminSearchReducer,
   themes: adminThemeReducer,
});
export default adminReducers;
